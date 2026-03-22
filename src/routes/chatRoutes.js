const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

router.get('/conversations', chatController.getConversations);
router.post('/conversations', chatController.createOrGetConversation);
router.get('/conversations/:conversationId/messages', chatController.getMessages);
router.post('/conversations/:conversationId/messages', chatController.sendMessage);
router.put('/conversations/:conversationId/read', chatController.markAsRead);
router.get('/unread-count', chatController.getUnreadCount);

module.exports = router;
