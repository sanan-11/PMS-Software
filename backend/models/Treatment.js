const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  notes: { type: String },
  performedBy: { type: String, default: 'Dr. Smith' }
});

const treatmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  procedureName: {
    type: String,
    required: true,
    enum: ['Botox', 'PRP', 'Laser Hair Removal', 'Chemical Peel', 'Dermal Fillers', 'Other']
  },
  totalSessions: {
    type: Number,
    required: true,
    default: 1
  },
  completedSessions: {
    type: Number,
    default: 0
  },
  cost: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Ongoing', 'Completed', 'Cancelled'],
    default: 'Ongoing'
  },
  sessions: [sessionSchema],
}, {
  timestamps: true
});

treatmentSchema.index({ patient: 1 });
treatmentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Treatment', treatmentSchema);
