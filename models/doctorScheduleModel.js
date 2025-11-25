const mongoose = require('mongoose');

const doctorScheduleSchema = new mongoose.Schema(
  {
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    startTime: {
      type: String,
      required: true // '09:00'
    },
    endTime: {
      type: String,
      required: true // '12:00'
    },
    isBooked: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const DoctorSchedule = mongoose.model('DoctorSchedule', doctorScheduleSchema);
module.exports = DoctorSchedule;
