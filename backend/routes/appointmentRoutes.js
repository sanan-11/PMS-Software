const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateAppointment,
  sendManualReminder
} = require('../controllers/appointmentController');

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .post(authorize('Admin', 'Receptionist'), createAppointment)
  .get(authorize('Admin', 'Doctor', 'Receptionist'), getAppointments);

router.route('/:id')
  .put(authorize('Admin', 'Receptionist'), updateAppointment);

router.route('/:id/remind')
  .post(authorize('Admin', 'Receptionist'), sendManualReminder);

module.exports = router;
