const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// patient create appointment
router.post('/', restrictTo('patient'), appointmentController.createAppointment);

// patient appointments
router.get('/me', restrictTo('patient'), appointmentController.getMyAppointments);

// doctor appointments
router.get(
  '/doctor/me',
  restrictTo('doctor'),
  appointmentController.getDoctorAppointments
);

// update status
router.patch('/:id', appointmentController.updateAppointmentStatus);

module.exports = router;
