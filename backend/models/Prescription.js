const mongoose = require('mongoose');

const prescriptionItemSchema = new mongoose.Schema({
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine'
  },
  name: {
    type: String,
    required: true
  },
  dosage: {
    type: String,
    required: true
  },
  frequency: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  instructions: {
    type: String
  },
  price: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Not Dispensed', 'Dispensed'],
    default: 'Not Dispensed'
  }
});

const prescriptionSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  medicines: [prescriptionItemSchema],
  orderStatus: {
    type: String,
    enum: ['Pending', 'Preparing', 'Completed'],
    default: 'Pending'
  },
  deliveryMethod: {
    type: String,
    enum: ['Pickup', 'Delivery'],
    default: 'Pickup'
  },
  deliveryStatus: {
    type: String,
    enum: ['Pending', 'Out for delivery', 'Delivered', 'N/A'],
    default: 'N/A'
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  isBilled: {
    type: Boolean,
    default: false
  },
  notes: {
    type: String
  },

}, {
  timestamps: true
});

module.exports = mongoose.model('Prescription', prescriptionSchema);
