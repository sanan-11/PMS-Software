const mongoose = require('mongoose');

const invoiceItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  type: { type: String, enum: ['Consultation', 'Procedure', 'Product', 'Other'], default: 'Procedure' },
  quantity: { type: Number, default: 1 },
  unitPrice: { type: Number, required: true },
  total: { type: Number, required: true }
});

const invoiceSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  invoiceNumber: {
    type: String,
    required: true,
    unique: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  items: [invoiceItemSchema],
  subtotal: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true
  },
  amountPaid: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Paid', 'Pending', 'Partial'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Credit Card', 'Bank Transfer', 'Insurance', 'None'],
    default: 'None'
  },
  notes: {
    type: String
  },

}, {
  timestamps: true
});

// Pre-save to set status automatically based on amountPaid
invoiceSchema.pre('save', function(next) {
  if (this.amountPaid >= this.totalAmount) {
    this.status = 'Paid';
  } else if (this.amountPaid > 0 && this.amountPaid < this.totalAmount) {
    this.status = 'Partial';
  } else {
    this.status = 'Pending';
  }
  next();
});

module.exports = mongoose.model('Invoice', invoiceSchema);
