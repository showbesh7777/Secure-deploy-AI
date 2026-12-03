const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

function getJwtSecret() {
  if (env.jwtSecret && !env.jwtSecret.includes('replace-with')) {
    return env.jwtSecret;
  }
  if (env.nodeEnv === 'production' && env.appMode === 'real') {
    throw new Error('JWT_SECRET must be set in production.');
  }
  return 'securedeploy-dev-jwt-secret-change-in-env';
}

function signAccessToken(user, { totpVerified = false } = {}) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role || 'developer',
      totpVerified
    },
    getJwtSecret(),
    { expiresIn: '8h', issuer: 'securedeploy-ai' }
  );
}

function signPendingTotpToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      stage: 'totp_pending'
    },
    getJwtSecret(),
    { expiresIn: '10m', issuer: 'securedeploy-ai' }
  );
}

function verifyToken(token) {
  return jwt.verify(token, getJwtSecret(), { issuer: 'securedeploy-ai' });
}

function extractBearerOrCookieToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies.sd_access_token) {
    return req.cookies.sd_access_token;
  }
  return null;
}

function requireAuth(req, res, next) {
  try {
    const token = extractBearerOrCookieToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Authentication required. Please log in.' });
    }
    const decoded = verifyToken(token);
    if (decoded.stage === 'totp_pending') {
      return res.status(403).json({
        error: '30-second TOTP verification required before accessing workspace.',
        code: 'TOTP_REQUIRED'
      });
    }
    req.user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
      totpVerified: Boolean(decoded.totpVerified)
    };
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Insufficient permissions. Required role: ${allowedRoles.join(' or ')}.`
      });
    }
    return next();
  };
}

module.exports = {
  signAccessToken,
  signPendingTotpToken,
  verifyToken,
  requireAuth,
  requireRoles
};
