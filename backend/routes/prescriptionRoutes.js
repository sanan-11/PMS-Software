const express = require('express');
const router = express.Router();
const {
  createPrescription,
  getPrescriptions,
  dispenseMedicine,
  updatePrescriptionStatus
} = require('../controllers/prescriptionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createPrescription)
  .get(protect, getPrescriptions);

router.patch('/:id/dispense', protect, dispenseMedicine);
router.patch('/:id/status', protect, updatePrescriptionStatus);

module.exports = router;
