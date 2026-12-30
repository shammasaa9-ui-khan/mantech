const crypto = require('crypto');

function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Middleware to protect dashboard & admin endpoints.
 * Requires Bearer token or x-admin-secret header matching ADMIN_API_SECRET.
 */
function requireAdminAuth(req, res, next) {
  const expectedSecret = process.env.ADMIN_API_SECRET;

  if (!expectedSecret) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: ADMIN_API_SECRET is not configured on the server.'
    });
  }

  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const headerSecret = req.headers['x-admin-secret'] || '';

  const isAuthorized =
    (bearerToken && safeCompare(bearerToken, expectedSecret)) ||
    (headerSecret && safeCompare(String(headerSecret), expectedSecret));

  if (!isAuthorized) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Valid admin authentication is required.'
    });
  }

  return next();
}

module.exports = { requireAdminAuth };
