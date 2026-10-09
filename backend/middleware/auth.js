const User = require('../models/User');
const { lookup, clear } = require('../session');
// Preserve the middleware name used by existing booking and admin routes.
const verifyToken = async (req, res, next) => {
  try {
    const session = await lookup(req);
    const user = session && await User.findByPk(session.userId);
    if (!user) { clear(res); return res.status(401).json({ message: 'Please sign in again' }); }
    req.user = user;
    req.userId = user.id;
    req.userRole = user.role;
    next();
  } catch (error) {
    console.error('Session lookup failed:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};
const isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  next();
};
module.exports = { verifyToken, isAdmin };
