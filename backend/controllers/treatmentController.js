const Treatment = require('../models/Treatment');

// @desc    Create a new treatment package for a patient
// @route   POST /api/treatments
// @access  Private
const createTreatment = async (req, res) => {
  try {
    const treatmentData = { ...req.body };
    


    const treatment = await Treatment.create(treatmentData);
    res.status(201).json(treatment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all treatments (with optional patient filter)
// @route   GET /api/treatments
// @access  Private
const getTreatments = async (req, res) => {
  try {
    const { patientId } = req.query;
    let query = {};



    if (patientId) {
      query.patient = patientId;
    }

    const treatments = await Treatment.find(query)
      .populate('patient', 'firstName lastName')
      .sort({ createdAt: -1 });
      
    res.status(200).json(treatments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Log a new session for an existing treatment
// @route   POST /api/treatments/:id/sessions
// @access  Private
const logSession = async (req, res) => {
  try {
    const treatment = await Treatment.findById(req.params.id);
    if (!treatment) {
      return res.status(404).json({ message: 'Treatment not found' });
    }

    if (treatment.completedSessions >= treatment.totalSessions) {
      return res.status(400).json({ message: 'All sessions already completed for this package' });
    }

    const newSession = {
      notes: req.body.notes,
      performedBy: req.body.performedBy || 'Dr. Smith',
      date: req.body.date || Date.now()
    };

    treatment.sessions.push(newSession);
    treatment.completedSessions += 1;
    
    if (treatment.completedSessions === treatment.totalSessions) {
      treatment.status = 'Completed';
    }

    await treatment.save();
    res.status(200).json(treatment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createTreatment,
  getTreatments,
  logSession
};
