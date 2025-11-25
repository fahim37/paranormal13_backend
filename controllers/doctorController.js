const User = require('../models/userModel');
const catchAsync = require('../utils/catchAsync');

exports.getDoctors = catchAsync(async (req, res, next) => {
  const { search, specialization } = req.query;

  const queryObj = { role: 'doctor' };
  if (specialization) {
    queryObj.specialization = new RegExp(specialization, 'i');
  }
  if (search) {
    queryObj.$or = [
      { name: new RegExp(search, 'i') },
      { specialization: new RegExp(search, 'i') }
    ];
  }

  const doctors = await User.find(queryObj).select('-password');

  res.status(200).json({
    status: 'success',
    results: doctors.length,
    data: { doctors }
  });
});

exports.getDoctor = catchAsync(async (req, res, next) => {
  const doctor = await User.findOne({ _id: req.params.id, role: 'doctor' }).select(
    '-password'
  );

  res.status(200).json({
    status: 'success',
    data: { doctor }
  });
});
