const express = require('express');
const pt = require('../controllers/projectTeamController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAuth, pt.listTeams);
router.post('/', requireAuth, pt.createTeam);
router.post('/:teamId/invite', requireAuth, pt.inviteTeamMember);
router.patch('/:teamId/members/:memberId', requireAuth, pt.updateTeamMember);

module.exports = router;
