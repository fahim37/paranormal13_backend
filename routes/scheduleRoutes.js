const express = require('express');
const scheduleController = require('../controllers/scheduleController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(restrictTo('doctor'));

router
  .route('/')
  .post(scheduleController.createSlot)
  .get(scheduleController.getMySlots);

router.route('/:id').delete(scheduleController.deleteSlot);

module.exports = router;
