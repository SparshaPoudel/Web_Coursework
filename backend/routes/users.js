const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const { verifyToken } = require('../middleware/auth');
const { Session, clear } = require('../session');
const router = express.Router();

// Get current user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: ['id', 'name', 'email', 'role', 'createdAt']
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (newPassword && !currentPassword) return res.status(400).json({ message: 'Current password is required' });
    if (currentPassword && typeof currentPassword !== 'string') return res.status(400).json({ message: 'Invalid current password' });
    // Update name and email
    if (name) user.name = name;
    if (email) {
      // Check if email is already taken by another user
      const existingUser = await User.findOne({ 
        where: { email } 
      });
      if (existingUser && existingUser.id !== user.id) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      user.email = email;
    }

    // Update password if provided
    if (currentPassword && newPassword) {
      const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
      if (!isPasswordValid) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }
      if (typeof newPassword !== 'string' || newPassword.length < 12 || Buffer.byteLength(newPassword, 'utf8') > 72) {
        return res.status(400).json({ message: 'New password must be 12 characters or more and no more than 72 UTF-8 bytes' });
      }
      user.password = await bcrypt.hash(newPassword, 10);
    }

    await user.save();
    if (currentPassword && newPassword) {
      await Session.destroy({ where: { userId: user.id } });
      clear(res);
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user dashboard data
router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;

    // Get total bookings
    const totalBookings = await Booking.count({
      where: { userId }
    });

    // Get upcoming bookings
    const upcomingBookings = await Booking.count({
      where: { 
        userId,
        status: ['pending', 'confirmed']
      }
    });

    // Get completed bookings
    const completedBookings = await Booking.count({
      where: { 
        userId,
        status: 'completed'
      }
    });

    // Get recent bookings
    const recentBookings = await Booking.findAll({
      where: { userId },
      include: [{
        model: Service,
        as: 'service',
        attributes: ['id', 'name', 'price']
      }],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    res.json({
      stats: {
        totalBookings,
        upcomingBookings,
        completedBookings
      },
      recentBookings
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;