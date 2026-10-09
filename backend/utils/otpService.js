const crypto = require('crypto');
const nodemailer = require('nodemailer');
// Store OTPs temporarily (in production, use Redis or database)
const otpStore = new Map();

// Generate 6-digit OTP
const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// Deliver verification codes in every environment; never claim delivery after logging only.
const sendOTPEmail = async (email, name) => {
  try {
    const otp = generateOTP();
    
    // Store OTP with expiration (5 minutes)
    otpStore.set(email, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      attempts: 0
    });

      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        otpStore.delete(email);
        return { success: false, code: 'EMAIL_NOT_CONFIGURED', error: 'Email delivery is not configured' };
      }
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        ...(process.env.SMTP_HOST ? { host: process.env.SMTP_HOST, port, secure: port === 465 } : { service: 'gmail' }),
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
        connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
      });
      await transporter.sendMail({ from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: email, subject: 'PSR Makeovers verification code', text: `Your verification code is ${otp}. It expires in five minutes.` });

    return { success: true, otp };
  } catch (error) {
    otpStore.delete(email);
    console.error('❌ Error generating OTP:', error);
    return { success: false, error: error.message };
  }
};

// Verify OTP
const verifyOTP = (email, otp) => {
  const storedData = otpStore.get(email);
  
  if (!storedData) {
    return { success: false, message: 'OTP not found or expired. Please request a new one.' };
  }

  // Check if expired
  if (Date.now() > storedData.expiresAt) {
    otpStore.delete(email);
    return { success: false, message: 'OTP has expired. Please request a new one.' };
  }

  // Check attempts (max 3 attempts)
  if (storedData.attempts >= 3) {
    otpStore.delete(email);
    return { success: false, message: 'Maximum verification attempts exceeded. Please request a new OTP.' };
  }

  // Verify OTP
  if (storedData.otp === otp) {
    otpStore.delete(email);
    console.log('✅ OTP verified successfully for:', email);
    return { success: true, message: 'Email verified successfully!' };
  } else {
    storedData.attempts += 1;
    otpStore.set(email, storedData);
    console.log(`❌ Invalid OTP attempt for ${email}. Attempts remaining: ${3 - storedData.attempts}`);
    return { success: false, message: `Invalid OTP. ${3 - storedData.attempts} attempts remaining.` };
  }
};

// Clear OTP
const clearOTP = (email) => {
  otpStore.delete(email);
};

module.exports = {
  sendOTPEmail,
  verifyOTP,
  clearOTP
};
