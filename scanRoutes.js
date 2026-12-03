const express = require('express');
const scanController = require('../controllers/scanController');
const { requireAuth } = require('../middleware/authMiddleware');
const { scanLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

router.get('/diagnostics', requireAuth, scanController.getDiagnostics);
router.get('/dashboard-summary', requireAuth, scanController.getDashboardSummary);
router.get('/compare', requireAuth, scanController.compareScans);
router.post('/start', requireAuth, scanLimiter, scanController.startScan);
router.get('/', requireAuth, scanController.listScans);
router.get('/:id', requireAuth, scanController.getScanDetail);
router.patch('/vulnerabilities/:vulnId/status', requireAuth, scanController.updateVulnerabilityStatus);

module.exports = router;
