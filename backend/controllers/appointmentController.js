const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const { 
  sendAppointmentConfirmation, 
  sendDoctorNotification,
  sendAppointmentReminder
} = require('../services/whatsappService');
const User = require('../models/User');

// @desc    Create an appointment
// @route   POST /api/appointments
// @access  Private
const createAppointment = async (req, res) => {
  try {
    const { patient: patientId, date, doctor: providedDoctor } = req.body;

    // Fix: If doctor is empty or not an ID, find the first available doctor
    if (!providedDoctor || !mongoose.Types.ObjectId.isValid(providedDoctor)) {
      const doctor = await User.findOne({ role: 'Doctor' });
      if (!doctor) {
        return res.status(400).json({ message: 'No doctor found in system. Please create a doctor user first.' });
      }
      req.body.doctor = doctor._id;
    }
    
    // Generate Token Number
    const appointmentDate = new Date(date);
    const startOfDay = new Date(appointmentDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(appointmentDate);
    endOfDay.setHours(23, 59, 59, 999);

    const lastAppointment = await Appointment.findOne({
      date: { $gte: startOfDay, $lte: endOfDay }
    }).sort({ tokenNumber: -1 });

    const tokenNumber = (lastAppointment?.tokenNumber || 0) + 1;
    req.body.tokenNumber = tokenNumber;

    const appointment = await Appointment.create(req.body);
    
    // Update Patient Record with latest token info
    await Patient.findByIdAndUpdate(patientId, {
      tokenNumber,
      visitDate: appointmentDate,
      visitType: req.body.type
    });
    
    // Populate patient and doctor info
    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patient', 'firstName lastName phone')
      .populate('doctor', 'name phone');
    
    const patient = populatedAppointment.patient;
    const doctor = populatedAppointment.doctor;
    const dateStr = populatedAppointment.date.toISOString().split('T')[0];
    const timeStr = populatedAppointment.time;

    // 1. Send Confirmation to Patient
    if (patient && patient.phone) {
      sendAppointmentConfirmation(
        `${patient.firstName} ${patient.lastName}`,
        patient.phone,
        dateStr,
        timeStr,
        populatedAppointment.status
      ).catch(err => console.error('Patient Notification Error:', err.message));
    }

    // 2. Send Notification to Doctor
    if (doctor && doctor.phone) {
      sendDoctorNotification(
        doctor.name,
        doctor.phone,
        `${patient.firstName} ${patient.lastName}`,
        dateStr,
        timeStr,
        populatedAppointment.type
      ).catch(err => console.error('Doctor Notification Error:', err.message));
    }

    res.status(201).json(populatedAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  try {
    const { date, status } = req.query;
    let query = {};
    
    // Filter by specific date if provided
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      
      query.date = {
        $gte: startDate,
        $lte: endDate
      };
    }

    if (status) {
      query.status = status;
    }

    // Populate patient and doctor details
    const appointments = await Appointment.find(query)
      .populate('patient', 'firstName lastName phone')
      .populate('doctor', 'name phone')
      .sort({ date: 1, time: 1 });
      
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status/details
// @route   PUT /api/appointments/:id
// @access  Private
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (appointment) {
      res.status(200).json(appointment);
    } else {
      res.status(404).json({ message: 'Appointment not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Send manual WhatsApp reminder
// @route   POST /api/appointments/:id/remind
// @access  Private
const sendManualReminder = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('patient', 'firstName lastName phone');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (!appointment.patient || !appointment.patient.phone) return res.status(400).json({ message: 'Patient phone number missing' });

    await sendAppointmentReminder(
      `${appointment.patient.firstName} ${appointment.patient.lastName}`,
      appointment.patient.phone,
      appointment.date.toISOString().split('T')[0],
      appointment.time
    );

    res.status(200).json({ message: 'Reminder sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send reminder. Check Meta API credentials.' });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointment,
  sendManualReminder
};
