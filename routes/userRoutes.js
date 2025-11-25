const express = require('express');
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { uploadSingleImage } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);

router.patch('/me', uploadSingleImage('avatar'), userController.updateMe);

// Family members
router
  .route('/family-members')
  .post(userController.createFamilyMember)
  .get(userController.getMyFamilyMembers);

router
  .route('/family-members/:id')
  .delete(userController.deleteFamilyMember);

module.exports = router;
