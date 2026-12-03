const express = require('express');
const supportController = require('../controllers/supportController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/technicians', requireAuth, supportController.listVerifiedTechnicians);
router.get('/requests', requireAuth, supportController.listSupportRequests);
router.post('/requests', requireAuth, supportController.createSupportRequest);
router.get('/notifications', requireAuth, supportController.listNotifications);
router.patch('/notifications/:id/read', requireAuth, supportController.markNotificationRead);
router.get('/audit-logs', requireAuth, supportController.listAuditLogs);

module.exports = router;
