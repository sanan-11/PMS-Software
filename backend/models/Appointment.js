const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Consultation', 'Procedure', 'Follow-up', 'Treatment'],
    default: 'Consultation'
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Walk-in', 'Completed', 'Cancelled', 'Rescheduled'],
    default: 'Scheduled'
  },
  notes: {
    type: String
  },
  tokenNumber: {
    type: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);
