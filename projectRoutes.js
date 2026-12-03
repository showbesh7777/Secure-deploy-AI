const express = require('express');
const pt = require('../controllers/projectTeamController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAuth, pt.listProjects);
router.post('/', requireAuth, pt.createProject);
router.delete('/:id', requireAuth, pt.deleteProject);

module.exports = router;
