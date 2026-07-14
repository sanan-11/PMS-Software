const express = require('express');
const router = express.Router();
const {
  createInvoice,
  getInvoices,
  getInvoiceById,
  recordPayment,
  getSalesReport
} = require('../controllers/invoiceController');

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

// Sales report — accessible to Admin, Doctor, Receptionist
router.get(
  '/sales-report',
  authorize('Admin', 'Doctor', 'Receptionist'),
  getSalesReport
);

// All other invoice routes — Admin & Receptionist only
router.route('/')
  .post(authorize('Admin', 'Receptionist'), createInvoice)
  .get(authorize('Admin', 'Receptionist'), getInvoices);

router.route('/:id')
  .get(authorize('Admin', 'Receptionist'), getInvoiceById);

router.route('/:id/pay')
  .put(authorize('Admin', 'Receptionist'), recordPayment);

module.exports = router;
