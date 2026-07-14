const express = require('express');
const router = express.Router();
const {
  registerPatient,
  getPatients,
  getPatientById,
  updatePatient
} = require('../controllers/patientController');

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect); // All routes below are protected

router.route('/')
  .post(authorize('Admin', 'Receptionist'), registerPatient)
  .get(authorize('Admin', 'Doctor', 'Receptionist'), getPatients);

router.route('/:id')
  .get(authorize('Admin', 'Doctor', 'Receptionist'), getPatientById)
  .put(authorize('Admin', 'Receptionist'), updatePatient);

module.exports = router;
