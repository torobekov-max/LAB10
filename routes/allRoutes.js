const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const msg = require('../controllers/messageController');
const protect = require('../middleware/authMiddleware');

router.post('/auth/send-otp', auth.sendOTP);
router.post('/auth/verify-otp', auth.verifyOTP);
router.post('/messages/send', protect, msg.sendMessage);
router.get('/messages/my-chat', protect, msg.getChat);

module.exports = router;