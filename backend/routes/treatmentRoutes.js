const express = require('express');
const router = express.Router();
const {
  createTreatment,
  getTreatments,
  logSession
} = require('../controllers/treatmentController');

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('Admin', 'Doctor', 'Receptionist'));

router.route('/')
  .post(createTreatment)
  .get(getTreatments);

router.route('/:id/sessions')
  .post(logSession);

module.exports = router;
