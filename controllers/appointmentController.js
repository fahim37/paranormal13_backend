const Appointment = require('../models/appointmentModel');
const DoctorSchedule = require('../models/doctorScheduleModel');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Patient books appointment
exports.createAppointment = catchAsync(async (req, res, next) => {
  const { doctorId, slotId, notes } = req.body;

  const slot = await DoctorSchedule.findOne({
    _id: slotId,
    doctor: doctorId,
    isBooked: false
  });

  if (!slot) {
    return next(new AppError('This slot is not available anymore.', 400));
  }

  slot.isBooked = true;
  await slot.save();

  const appointment = await Appointment.create({
    doctor: doctorId,
    patient: req.user.id,
    scheduleSlot: slotId,
    notes
  });

  res.status(201).json({
    status: 'success',
    data: { appointment }
  });
});

// Patient appointments
exports.getMyAppointments = catchAsync(async (req, res, next) => {
  const appts = await Appointment.find({ patient: req.user.id })
    .populate('doctor', 'name specialization')
    .populate('scheduleSlot')
    .sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: appts.length,
    data: { appointments: appts }
  });
});

// Doctor appointments
exports.getDoctorAppointments = catchAsync(async (req, res, next) => {
  const appts = await Appointment.find({ doctor: req.user.id })
    .populate('patient', 'name')
    .populate('scheduleSlot')
    .sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: appts.length,
    data: { appointments: appts }
  });
});

// Update status
exports.updateAppointmentStatus = catchAsync(async (req, res, next) => {
  const appt = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { appointment: appt }
  });
});
