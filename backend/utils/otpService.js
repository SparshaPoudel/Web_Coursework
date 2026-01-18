// Store OTPs temporarily (in production, use Redis or database)
const otpStore = new Map();

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP (for now, just log to console - email disabled)
const sendOTPEmail = async (email, name) => {
  try {
    const otp = generateOTP();
    
    // Store OTP with expiration (5 minutes)
    otpStore.set(email, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      attempts: 0
    });

    // Log OTP to console (since email isn't working)
    console.log('\n========================================');
    console.log('🔑 OTP VERIFICATION CODE');
    console.log('========================================');
    console.log('📧 Email:', email);
    console.log('👤 Name:', name);
    console.log('🔢 OTP Code:', otp);
    console.log('⏰ Valid for: 5 minutes');
    console.log('========================================\n');

    return { success: true, otp };
  } catch (error) {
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