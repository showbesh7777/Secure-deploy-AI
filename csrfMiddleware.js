const crypto = require('crypto');

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Double-submit cookie CSRF protection for cookie-authenticated state-changing requests.
 * Requests authenticating via explicit Bearer Authorization header are exempt from cookie CSRF,
 * while cookie-based sessions must present a matching X-CSRF-Token header.
 */
function issueCsrfCookie(req, res) {
  const token = crypto.randomBytes(24).toString('hex');
  res.cookie('sd_csrf_token', token, {
    httpOnly: false,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === 'true',
    path: '/'
  });
  return token;
}

function csrfProtection(req, res, next) {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return next();
  }
  const cookieToken = req.cookies && req.cookies.sd_csrf_token;
  const headerToken = req.headers['x-csrf-token'];
  if (req.cookies && req.cookies.sd_access_token) {
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      return res.status(403).json({ error: 'CSRF validation failed. Refresh and try again.' });
    }
  }
  return next();
}

module.exports = { issueCsrfCookie, csrfProtection };
