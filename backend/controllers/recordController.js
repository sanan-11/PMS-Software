const Record = require('../models/Record');
const Patient = require('../models/Patient');

// @desc    Create a new medical record (with prescriptions)
// @route   POST /api/records
// @access  Private
const createRecord = async (req, res) => {
  try {
    const record = await Record.create(req.body);
    
    // Optionally update patient's general medical history array as well for quick view
    if (req.body.diagnosis) {
      await Patient.findByIdAndUpdate(req.body.patient, {
        $push: {
          medicalHistory: {
            condition: req.body.diagnosis,
            notes: req.body.clinicalNotes,
            date: req.body.date || Date.now()
          }
        }
      });
    }

    res.status(201).json(record);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all records for a specific patient
// @route   GET /api/records/patient/:patientId
// @access  Private
const getPatientRecords = async (req, res) => {
  try {
    const records = await Record.find({ patient: req.params.patientId })
      .sort({ date: -1 });
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single record (for printing prescription)
// @route   GET /api/records/:id
// @access  Private
const getRecordById = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id)
      .populate('patient', 'firstName lastName dateOfBirth gender phone address');
    if (record) {
      res.status(200).json(record);
    } else {
      res.status(404).json({ message: 'Record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRecord,
  getPatientRecords,
  getRecordById
};
