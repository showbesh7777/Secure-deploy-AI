const express = require('express');
const chatController = require('../controllers/chatController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/history', requireAuth, chatController.getChatHistory);
router.post('/message', requireAuth, chatController.sendChatMessage);

module.exports = router;
