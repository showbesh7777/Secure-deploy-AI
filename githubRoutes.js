const express = require('express');
const githubController = require('../controllers/githubController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/callback', githubController.handleOAuthCallback);

router.get('/status', requireAuth, githubController.getStatus);
router.get('/oauth/url', requireAuth, githubController.getOAuthUrl);
router.post('/connect-token', requireAuth, githubController.connectWithToken);
router.post('/disconnect', requireAuth, githubController.disconnectGitHub);
router.get('/repos', requireAuth, githubController.listGitHubRepos);
router.get('/repos/:owner/:repo/branches', requireAuth, githubController.listBranches);
router.post('/repos/:owner/:repo/branches', requireAuth, githubController.createTeamBranch);
router.get('/repos/:owner/:repo/pulls', requireAuth, githubController.listPullRequests);
router.post('/import', requireAuth, githubController.importRepository);
router.post('/create-fix-pr', requireAuth, githubController.createFixPullRequest);

module.exports = router;
