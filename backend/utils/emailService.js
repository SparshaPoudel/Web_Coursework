const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send welcome email
const sendWelcomeEmail = async (email, name) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return { success: false, skipped: true };
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to PSR Makeovers! 💄',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9fafb;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .button {
              display: inline-block;
              padding: 12px 30px;
              background: #ec4899;
              color: white;
              text-decoration: none;
              border-radius: 5px;
              margin-top: 20px;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to PSR Makeovers!</h1>
            </div>
            <div class="content">
              <h2>Hello ${name}! 👋</h2>
              <p>Thank you for joining PSR Makeovers! We're excited to have you as part of our beauty community.</p>
              
              <p>Your account has been successfully created. You can now:</p>
              <ul>
                <li>✨ Browse our professional makeup services</li>
                <li>📅 Book appointments at your convenience</li>
                <li>💄 Access exclusive beauty tips and tutorials</li>
                <li>🎁 Get special offers and promotions</li>
              </ul>
              
              <p>Ready to book your first makeover?</p>
              <a href="${process.env.FRONTEND_URL}/book-appointment" class="button">Book Now</a>
              
              <p style="margin-top: 30px;">If you have any questions, feel free to contact us anytime.</p>
              
              <p>Best regards,<br><strong>The PSR Makeovers Team</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} PSR Makeovers. All rights reserved.</p>
              <p>This email was sent to ${email}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent to:', email);
    return { success: true };
  } catch (error) {
    console.error('❌ Failed to send welcome email:', error);
    return { success: false, error: error.message };
  }
};

// Send booking confirmation email
const sendBookingConfirmationEmail = async (email, bookingDetails) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return { success: false, skipped: true };
  try {
    const { name, service, date, time, price } = bookingDetails;

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: 'Booking Confirmation - PSR Makeovers 💄',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9fafb;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .booking-details {
              background: white;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
              border-left: 4px solid #ec4899;
            }
            .detail-row {
              display: flex;
              justify-content: space-between;
              padding: 10px 0;
              border-bottom: 1px solid #e5e7eb;
            }
            .detail-row:last-child {
              border-bottom: none;
            }
            .label {
              font-weight: bold;
              color: #666;
            }
            .value {
              color: #333;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✅ Booking Confirmed!</h1>
            </div>
            <div class="content">
              <h2>Hello ${name}!</h2>
              <p>Your booking has been confirmed. We're looking forward to making you look fabulous! ✨</p>
              
              <div class="booking-details">
                <h3 style="margin-top: 0; color: #ec4899;">Booking Details</h3>
                <div class="detail-row">
                  <span class="label">Service:</span>
                  <span class="value">${service}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Date:</span>
                  <span class="value">${date}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Time:</span>
                  <span class="value">${time}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Price:</span>
                  <span class="value">Rs. ${price}</span>
                </div>
              </div>
              
              <p><strong>Important Notes:</strong></p>
              <ul>
                <li>Please arrive 10 minutes before your scheduled time</li>
                <li>Bring a valid ID for verification</li>
                <li>If you need to reschedule, please contact us at least 24 hours in advance</li>
              </ul>
              
              <p>See you soon!</p>
              
              <p>Best regards,<br><strong>The PSR Makeovers Team</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} PSR Makeovers. All rights reserved.</p>
              <p>This email was sent to ${email}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Booking confirmation email sent to:', email);
    return { success: true };
  } catch (error) {
    console.error('❌ Failed to send booking confirmation email:', error);
    return { success: false, error: error.message };
  }
};

const sendBookingConfirmation = (email, name, booking) => sendBookingConfirmationEmail(email, {
  name, service: booking.service.name, price: booking.service.price,
  date: booking.date, time: booking.time
});

const sendBookingStatusUpdate = async (email, name, booking) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return { success: false, skipped: true };
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: email,
    subject: 'Booking update - PSR Makeovers',
    text: `Hello ${name}, your booking #${booking.bookingId} for ${booking.service.name} on ${booking.date} at ${booking.time} is ${booking.status}.`
  });
  return { success: true };
};

module.exports = {
  sendBookingConfirmation,
  sendBookingStatusUpdate,
  sendWelcomeEmail,
  sendBookingConfirmationEmail
};
