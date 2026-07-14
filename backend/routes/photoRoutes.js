const express = require('express');
const router = express.Router();
const { upload } = require('../utils/cloudinary');
const {
  uploadBeforePhoto,
  uploadAfterPhoto,
  getPatientPhotos
} = require('../controllers/photoController');

router.route('/')
  .post(upload.single('image'), uploadBeforePhoto);

router.route('/:id/after')
  .put(upload.single('image'), uploadAfterPhoto);

router.route('/patient/:patientId')
  .get(getPatientPhotos);

module.exports = router;
