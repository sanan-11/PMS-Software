const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String },
  phone: { type: String, required: true },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  address: { type: String },
  medicalHistory: [{
    condition: String,
    notes: String,
    date: { type: Date, default: Date.now }
  }],
  allergies: [String],
  registrationDate: { type: Date, default: Date.now },
  tokenNumber: { type: Number },
  visitDate: { type: Date },
  visitType: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Patient', patientSchema);
