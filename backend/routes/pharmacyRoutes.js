const express = require('express');
const router = express.Router();
const {
  getInventory,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  getLowStock
} = require('../controllers/pharmacyController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/inventory')
  .get(protect, getInventory)
  .post(protect, authorize('Admin', 'Receptionist'), addMedicine);

router.route('/inventory/:id')
  .put(protect, authorize('Admin', 'Receptionist'), updateMedicine)
  .delete(protect, authorize('Admin', 'Receptionist'), deleteMedicine);

router.get('/low-stock', protect, getLowStock);

module.exports = router;
