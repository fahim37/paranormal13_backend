const DoctorSchedule = require('../models/doctorScheduleModel');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Doctor creates slots
exports.createSlot = catchAsync(async (req, res, next) => {
  const { date, startTime, endTime } = req.body;

  const slot = await DoctorSchedule.create({
    doctor: req.user.id,
    date,
    startTime,
    endTime
  });

  res.status(201).json({
    status: 'success',
    data: { slot }
  });
});

// Doctor gets own schedule
exports.getMySlots = catchAsync(async (req, res, next) => {
  const slots = await DoctorSchedule.find({ doctor: req.user.id }).sort('date startTime');

  res.status(200).json({
    status: 'success',
    results: slots.length,
    data: { slots }
  });
});

// Doctor delete slot
exports.deleteSlot = catchAsync(async (req, res, next) => {
  const slot = await DoctorSchedule.findOneAndDelete({
    _id: req.params.id,
    doctor: req.user.id,
    isBooked: false
  });

  if (!slot) {
    return next(
      new AppError('Slot not found or already booked, cannot delete.', 400)
    );
  }

  res.status(204).json({ status: 'success', data: null });
});

// Patient sees doctor slots for a day
exports.getSlotsForDoctor = catchAsync(async (req, res, next) => {
  const { doctorId } = req.params;
  const { date } = req.query;

  const query = { doctor: doctorId, isBooked: false };
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    query.date = { $gte: start, $lt: end };
  }

  const slots = await DoctorSchedule.find(query).sort('startTime');

  res.status(200).json({
    status: 'success',
    results: slots.length,
    data: { slots }
  });
});
