const Medicine = require('../models/Medicine');

// @desc    Get all medicines
// @route   GET /api/pharmacy/inventory
// @access  Private/Admin/Receptionist
const getInventory = async (req, res) => {
  try {
    const medicines = await Medicine.find({}).sort({ name: 1 });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new medicine
// @route   POST /api/pharmacy/inventory
// @access  Private/Admin
const addMedicine = async (req, res) => {
  try {
    const medicine = new Medicine(req.body);
    const createdMedicine = await medicine.save();
    res.status(201).json(createdMedicine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update medicine
// @route   PUT /api/pharmacy/inventory/:id
// @access  Private/Admin
const updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (medicine) {
      Object.assign(medicine, req.body);
      const updatedMedicine = await medicine.save();
      res.json(updatedMedicine);
    } else {
      res.status(404).json({ message: 'Medicine not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete medicine
// @route   DELETE /api/pharmacy/inventory/:id
// @access  Private/Admin
const deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (medicine) {
      await medicine.deleteOne();
      res.json({ message: 'Medicine removed' });
    } else {
      res.status(404).json({ message: 'Medicine not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get low stock medicines
// @route   GET /api/pharmacy/low-stock
// @access  Private/Admin/Receptionist
const getLowStock = async (req, res) => {
  try {
    const medicines = await Medicine.find({
      $expr: { $lte: ['$stock', '$minStockLevel'] }
    });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getInventory,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  getLowStock
};
