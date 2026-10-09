const crypto = require('crypto');
const { Op } = require('sequelize');
const Session = require('./models/Session');
const production = process.env.NODE_ENV === 'production';
const cookieName = production ? '__Host-psr_session' : 'psr_session';
const lifetime = 8 * 60 * 60 * 1000;
const idleTimeout = 30 * 60 * 1000;
const hash = token => crypto.createHash('sha256').update(token).digest('hex');
function readToken(req) {
  const value = (req.headers.cookie || '').split(';').map(v => v.trim()).find(v => v.startsWith(`${cookieName}=`));
  const token = value ? value.slice(cookieName.length + 1) : '';
  return /^[a-f0-9]{64}$/.test(token) ? token : null;
}
const cookieOptions = { httpOnly: true, secure: production, sameSite: 'strict', path: '/' };
async function revoke(req) {
  const token = readToken(req);
  if (token) await Session.destroy({ where: { tokenHash: hash(token) } });
}
async function issue(req, res, userId) {
  await revoke(req);
  await Session.destroy({ where: { expiresAt: { [Op.lt]: new Date() } } });
  const token = crypto.randomBytes(32).toString('hex');
  await Session.create({ tokenHash: hash(token), userId, expiresAt: new Date(Date.now() + lifetime), lastSeenAt: new Date() });
  res.cookie(cookieName, token, { ...cookieOptions, maxAge: lifetime });
  res.set('Cache-Control', 'no-store');
}
async function lookup(req) {
  const token = readToken(req);
  if (!token) return null;
  const session = await Session.findByPk(hash(token));
  if (!session) return null;
  const now = Date.now();
  if (session.expiresAt.getTime() <= now || session.lastSeenAt.getTime() + idleTimeout <= now) {
    await session.destroy();
    return null;
  }
  if (now - session.lastSeenAt.getTime() > 60000) { session.lastSeenAt = new Date(); await session.save(); }
  return session;
}
function clear(res) { res.clearCookie(cookieName, cookieOptions); }
module.exports = { issue, lookup, revoke, clear, Session };
