const express = require('express');
const bcrypt = require('bcryptjs');
const { issue, revoke, clear } = require('../session');
const { authLimit } = require('../middleware/security');
const User = require('../models/User');
const { sendWelcomeEmail } = require('../utils/emailService');
const { sendOTPEmail, verifyOTP } = require('../utils/otpService');
const router = express.Router();

// Step 1: Send OTP to email
router.post('/send-otp', authLimit, async (req, res) => {
  try {
    const { email, name } = req.body;

    // Validation
    if (typeof email !== 'string' || typeof name !== 'string' || !email || !name || email.length > 254 || name.length > 100) {
      return res.status(400).json({ message: 'Email and name are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Send OTP
    const result = await sendOTPEmail(email, name);
    
    if (result.success) {
      res.json({ message: 'OTP sent to your email. Please check your inbox.' });
    } else {
      console.error('Failed to send OTP:', result.error);
      res.status(503).json({ message: result.code === 'EMAIL_NOT_CONFIGURED'
        ? 'Verification email is not configured yet. Please contact the salon to enable account registration.'
        : 'Unable to deliver the verification email. Please try again shortly or contact the salon.' });
    }

  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Step 2: Verify OTP and Register
router.post('/register', authLimit, async (req, res) => {
  try {
    const { name, email, password, otp } = req.body;

    // Validation
    if (![name, email, password, otp].every(v => typeof v === 'string' && v.length > 0) || email.length > 254 || name.length > 100) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({ message: 'Password must be 12 characters or more and no more than 72 UTF-8 bytes' });
    }

    // Verify OTP
    const otpVerification = verifyOTP(email, otp);
    if (!otpVerification.success) {
      return res.status(400).json({ message: otpVerification.message });
    }

    // Check if user already exists (double check)
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Send welcome email (don't wait for it)
    sendWelcomeEmail(email, name).catch(err => 
      console.error('Failed to send welcome email:', err)
    );

    await issue(req, res, user.id);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', authLimit, async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔐 Login attempt for:', email);

    // Validation
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password || email.length > 254 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('✅ User found:', user.email);

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('❌ Invalid password for:', email);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('✅ Password valid for:', email);

    await issue(req, res, user.id);

    console.log('✅ Login successful for:', email);

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/logout', async (req, res) => {
  try { await revoke(req); clear(res); res.json({ message: 'Signed out' }); }
  catch (error) { res.status(500).json({ message: 'Sign out failed. Please try again.' }); }
});
module.exports = router;
