const production = process.env.NODE_ENV === 'production';
const configured = (process.env.APP_ORIGINS || '').split(',').map(v => v.trim()).filter(Boolean);
if (production && (!configured.length || configured.some(v => !v.startsWith('https://')))) {
  throw new Error('Production requires APP_ORIGINS containing exact HTTPS website origins.');
}
const origins = new Set(configured.length ? configured : ['http://127.0.0.1:5173', 'http://localhost:5173']);
function protectRequests(req, res, next) {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Cache-Control', 'no-store');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    // A custom header forces cross-origin preflight; exact origins protect cookie-authenticated writes.
    if (!origins.has(req.get('Origin')) || req.get('X-PSR-Request') !== '1') {
      return res.status(403).json({ message: 'Request origin verification failed' });
    }
  }
  next();
}
const attempts = new Map();
setInterval(() => { for (const [key, value] of attempts) if (value.reset <= Date.now()) attempts.delete(key); }, 60000).unref();
function authLimit(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  let entry = attempts.get(key);
  if (!entry || entry.reset <= now) { entry = { count: 0, reset: now + 15 * 60000 }; attempts.set(key, entry); }
  if (++entry.count > 30) {
    res.set('Retry-After', String(Math.ceil((entry.reset - now) / 1000)));
    return res.status(429).json({ message: 'Too many authentication attempts. Please try again later.' });
  }
  next();
}
module.exports = { origins, protectRequests, authLimit };
