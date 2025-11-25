const express = require('express');
const doctorController = require('../controllers/doctorController');
const scheduleController = require('../controllers/scheduleController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', doctorController.getDoctors);
router.get('/:id', doctorController.getDoctor);

// slots for a doctor (for patients)
router.get('/:doctorId/slots', scheduleController.getSlotsForDoctor);

module.exports = router;
