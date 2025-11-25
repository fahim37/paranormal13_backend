const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please tell us your name!']
    },
    email: {
      type: String,
      lowercase: true,
      unique: true,
      required: [true, 'Please provide your email'],
      validate: [validator.isEmail, 'Please provide a valid email']
    },
    phone: String,
    role: {
      type: String,
      enum: ['patient', 'doctor', 'pharmacist', 'admin'],
      default: 'patient'
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 8,
      select: false
    },
    avatarUrl: String,
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      default: 'other'
    },
    dateOfBirth: Date,
    // Common location (for patient home, doctor hospital, pharmacy location)
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [lng, lat]
        default: undefined
      },
      address: String,
      label: String
    },
    // Doctor specific
    specialization: String,
    experienceYears: Number,
    about: String,
    // Pharmacist specific
    pharmacyName: String,
    // Flags
    active: {
      type: Boolean,
      default: true,
      select: false
    },
    passwordChangedAt: Date,
    passwordResetCode: String,
    passwordResetExpires: Date
  },
  { timestamps: true }
);

userSchema.index({ location: '2dsphere' });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.pre('save', function(next) {
  if (!this.isModified('password') || this.isNew) return next();
  this.passwordChangedAt = Date.now() - 1000;
  next();
});

userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

userSchema.methods.createPasswordResetCode = function() {
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  this.passwordResetCode = crypto.createHash('sha256').update(resetCode).digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  return resetCode;
};

const User = mongoose.model('User', userSchema);
module.exports = User;
