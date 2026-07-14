const Photo = require('../models/Photo');

// @desc    Upload a new before photo
// @route   POST /api/photos
// @access  Private
const uploadBeforePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const photoRecord = await Photo.create({
      patient: req.body.patient,
      treatment: req.body.treatment,
      notes: req.body.notes,
      beforeImageUrl: req.file.path // Cloudinary URL is in req.file.path
    });

    res.status(201).json(photoRecord);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Upload an after photo to an existing record
// @route   PUT /api/photos/:id/after
// @access  Private
const uploadAfterPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const photoRecord = await Photo.findByIdAndUpdate(
      req.params.id,
      { afterImageUrl: req.file.path },
      { new: true }
    );

    if (!photoRecord) {
      return res.status(404).json({ message: 'Photo record not found' });
    }

    res.status(200).json(photoRecord);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all photos for a patient
// @route   GET /api/photos/patient/:patientId
// @access  Private
const getPatientPhotos = async (req, res) => {
  try {
    const photos = await Photo.find({ patient: req.params.patientId })
      .populate('treatment', 'procedureName')
      .sort({ date: -1 });
    res.status(200).json(photos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadBeforePhoto,
  uploadAfterPhoto,
  getPatientPhotos
};
