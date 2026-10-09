require('../local-env');
if (process.env.NODE_ENV === 'production') throw new Error('Run authentication checks only against local development');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const sequelize = require('../sequelize');
const User = require('../models/User');
const { Session } = require('../session');
const { authLimit } = require('../middleware/security');
const base = 'http://127.0.0.1:5173/api';
const email = `auth-check-${crypto.randomBytes(6).toString('hex')}@example.invalid`;
const password = crypto.randomBytes(20).toString('hex');
let user;
async function request(path, { cookie, origin = 'http://127.0.0.1:5173', header = true, method = 'GET', body } = {}) {
  return fetch(base + path, { method, headers: { Origin: origin,
    ...(header ? { 'X-PSR-Request': '1' } : {}), ...(cookie ? { Cookie: cookie } : {}),
    ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
}
async function login() {
  const response = await request('/auth/login', { method: 'POST', body: { email, password } });
  assert.equal(response.status, 200);
  const data = await response.json(); assert.equal(data.token, undefined);
  const setCookie = response.headers.get('set-cookie');
  assert.match(setCookie, /HttpOnly/i); assert.match(setCookie, /SameSite=Strict/i);
  const cookie = setCookie.split(';')[0];
  const hash = crypto.createHash('sha256').update(cookie.split('=')[1]).digest('hex');
  assert.ok(await Session.findByPk(hash));
  return { cookie, hash };
}
(async () => {
  try {
    user = await User.create({ name: 'Temporary authentication test', email, password: await bcrypt.hash(password, 10) });
    assert.equal((await request('/users/profile')).status, 401);
    assert.equal((await request('/users/profile', { cookie: 'psr_session=bad', })).status, 401);
    assert.equal((await request('/auth/login', { method: 'POST', body: { email, password: 'wrong' } })).status, 401);
    assert.equal((await request('/auth/login', { method: 'POST', origin: 'https://untrusted.example', body: { email, password } })).status, 403);
    assert.equal((await request('/auth/login', { method: 'POST', header: false, body: { email, password } })).status, 403);
    let session = await login();
    assert.equal((await request('/users/profile', session)).status, 200);
    assert.equal((await request('/users/dashboard', session)).status, 200);
    assert.equal((await request('/bookings/user', session)).status, 200);
    assert.equal((await request('/bookings/admin', session)).status, 403);
    // Persistence: a fresh Sequelize connection can read the same session.
    const { Sequelize } = require('sequelize');
    const connection = new Sequelize(process.env.DB_NAME || 'psr_makeovers', process.env.DB_USER || 'root', process.env.DB_PASS || '', { host: process.env.DB_HOST || 'localhost', dialect: 'mysql', logging: false });
    try { const [rows] = await connection.query('SELECT tokenHash FROM Sessions WHERE tokenHash = ?', { replacements: [session.hash] }); assert.equal(rows.length, 1); }
    finally { await connection.close(); }
    assert.equal((await request('/auth/logout', { ...session, method: 'POST' })).status, 200);
    assert.equal((await request('/users/profile', session)).status, 401);
    session = await login();
    await Session.update({ lastSeenAt: new Date(Date.now() - 31 * 60000) }, { where: { tokenHash: session.hash } });
    assert.equal((await request('/users/profile', session)).status, 401);
    session = await login();
    await Session.update({ expiresAt: new Date(Date.now() - 1000) }, { where: { tokenHash: session.hash } });
    assert.equal((await request('/users/profile', session)).status, 401);
    session = await login();
    const second = await login();
    assert.equal((await request('/users/profile', { cookie: 'psr_session=' + 'a'.repeat(64),  })).status, 401);
    assert.equal((await request('/users/profile', { ...session })).status, 200);
    assert.equal((await request('/users/profile', { ...second })).status, 200);
    assert.equal((await request('/users/profile', { ...session, method: 'PUT', body: { currentPassword: password, newPassword: password + 'x' } })).status, 200);
    assert.equal((await request('/users/profile', session)).status, 401);
    assert.equal((await request('/users/profile', second)).status, 401);
    let status;
    const response = { set() {}, status(code) { status = code; return this; }, json() {} };
    for (let i = 0; i < 31; i++) authLimit({ ip: 'auth-check-only' }, response, () => {});
    assert.equal(status, 429);
    console.log('PASS: login, cookie flags, hashed storage, CSRF, protected routes, admin denial, persistence, logout revocation, idle/absolute expiry, password revocation, rate limit');
  } finally {
    if (user) { await Session.destroy({ where: { userId: user.id } }); await user.destroy(); }
    await sequelize.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
