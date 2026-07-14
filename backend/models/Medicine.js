const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    default: 'Generic'
  },
  category: {
    type: String,
    enum: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Cream', 'Ointment', 'Drops', 'Other'],
    default: 'Tablet'
  },
  batchNumber: {
    type: String
  },
  expiryDate: {
    type: Date,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  minStockLevel: {
    type: Number,
    default: 10 // Threshold for low stock warning
  },
  unitPrice: {
    type: Number,
    required: true,
    default: 0
  },
  supplier: {
    type: String
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Medicine', medicineSchema);
