const User = require('../models/userModel');
const FamilyMember = require('../models/familyMemberModel');
const catchAsync = require('../utils/catchAsync');

exports.updateMe = catchAsync(async (req, res, next) => {
  const allowedFields = [
    'name',
    'phone',
    'gender',
    'dateOfBirth',
    'specialization',
    'experienceYears',
    'about',
    'pharmacyName'
  ];

  const filteredBody = {};
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) filteredBody[field] = req.body[field];
  });

  if (req.body.location) {
    filteredBody.location = req.body.location;
  }

  if (req.file && req.file.path) {
    filteredBody.avatarUrl = req.file.path;
  }

  const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    status: 'success',
    data: { user: updatedUser }
  });
});

// Family members CRUD
exports.createFamilyMember = catchAsync(async (req, res, next) => {
  const member = await FamilyMember.create({
    owner: req.user.id,
    name: req.body.name,
    relationship: req.body.relationship,
    contact: req.body.contact
  });

  res.status(201).json({
    status: 'success',
    data: { member }
  });
});

exports.getMyFamilyMembers = catchAsync(async (req, res, next) => {
  const members = await FamilyMember.find({ owner: req.user.id });

  res.status(200).json({
    status: 'success',
    results: members.length,
    data: { members }
  });
});

exports.deleteFamilyMember = catchAsync(async (req, res, next) => {
  await FamilyMember.findOneAndDelete({ _id: req.params.id, owner: req.user.id });

  res.status(204).json({
    status: 'success',
    data: null
  });
});
