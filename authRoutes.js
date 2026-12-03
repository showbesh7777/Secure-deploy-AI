const express = require('express');
const authController = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

router.post('/register', authLimiter, authController.register);
router.post('/verify-email', authLimiter, authController.verifyEmail);
router.post('/resend-verification', authLimiter, authController.resendVerification);
router.post('/login', authLimiter, authController.login);
router.post('/totp/verify', authLimiter, authController.verifyTotpLoginOrChallenge);

router.get('/me', requireAuth, authController.getMe);
router.put('/profile', requireAuth, authController.updateProfile);
router.post('/logout', requireAuth, authController.logout);

router.get('/totp/status', requireAuth, authController.getTotpStatus);
router.post('/totp/setup', requireAuth, authController.setupTotp);
router.post('/totp/enable', requireAuth, authController.enableTotp);

module.exports = router;
