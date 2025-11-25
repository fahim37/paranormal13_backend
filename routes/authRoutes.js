const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

router.post('/forgotPassword', authController.forgotPassword);
router.post('/verifyResetCode', authController.verifyResetCode);
router.post('/resetPassword', authController.resetPassword);

router.use(protect);
router.get('/me', authController.getMe);
router.patch('/updateMyPassword', authController.updatePassword);

module.exports = router;
