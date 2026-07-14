const mongoose = require('mongoose');

const prescriptionItemSchema = new mongoose.Schema({
  medicine: { type: String, required: true },
  dosage: { type: String, required: true }, // e.g. "1 tablet"
  frequency: { type: String, required: true }, // e.g. "Twice a day"
  duration: { type: String, required: true }, // e.g. "5 days"
  instructions: { type: String } // e.g. "After meals"
});

const recordSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: String,
    default: 'Dr. Smith'
  },
  date: {
    type: Date,
    default: Date.now
  },
  diagnosis: {
    type: String,
    required: true
  },
  clinicalNotes: {
    type: String
  },
  prescriptions: [prescriptionItemSchema],
  attachments: [{
    type: String // URLs to any uploaded test results or documents
  }],

}, {
  timestamps: true
});

module.exports = mongoose.model('Record', recordSchema);
