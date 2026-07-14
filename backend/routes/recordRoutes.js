const express = require('express');
const router = express.Router();
const {
  createRecord,
  getPatientRecords,
  getRecordById
} = require('../controllers/recordController');

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('Admin', 'Doctor'));

router.route('/')
  .post(createRecord);

router.route('/patient/:patientId')
  .get(getPatientRecords);

router.route('/:id')
  .get(getRecordById);

module.exports = router;
