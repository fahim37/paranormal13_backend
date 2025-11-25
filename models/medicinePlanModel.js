const mongoose = require('mongoose');

const medicinePlanSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    name: {
      type: String,
      required: [true, 'Medicine name is required']
    },
    dosage: {
      type: String,
      required: [true, 'Dosage is required']
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'custom'],
      default: 'daily'
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: Date,
    timesOfDay: {
      type: [String], // '08:00', '13:00'
      required: true
    },
    instructions: String,
    doctorNotes: String,
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const MedicinePlan = mongoose.model('MedicinePlan', medicinePlanSchema);
module.exports = MedicinePlan;
