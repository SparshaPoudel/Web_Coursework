require('./local-env');
const express = require('express');
const cors = require('cors');
const { origins, protectRequests } = require('./middleware/security');
require('./models/Session');
const path = require('path');
const multer = require('multer');
const sequelize = require('./sequelize');

// Import models
const User = require('./models/User');
const Service = require('./models/Service');
const Booking = require('./models/Booking');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const serviceRoutes = require('./routes/services');
const bookingRoutes = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: (origin, callback) => callback(null, origins.has(origin)), credentials: true }));
app.use('/api', protectRequests);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ message: 'PSR Makeovers API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large. Maximum size is 5MB.' });
    }
  }
  
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Database connection and server start
async function startServer() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync database (create tables if they don't exist)
    await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
    console.log('✅ Database synchronized successfully.');

    // Create default admin user if it doesn't exist
    const adminExists = await User.findOne({ where: { email: 'admin@psrmakeovers.com' } });
    if (!adminExists && process.env.ADMIN_INITIAL_PASSWORD) {
      if (process.env.ADMIN_INITIAL_PASSWORD.length < 12 || Buffer.byteLength(process.env.ADMIN_INITIAL_PASSWORD, 'utf8') > 72) throw new Error('ADMIN_INITIAL_PASSWORD must meet the password length requirements');
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_INITIAL_PASSWORD, 10);
      await User.create({
        name: 'Admin',
        email: 'admin@psrmakeovers.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Default admin user created.');
    }

    // Start server
    app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
      console.log(`🚀 PSR Makeovers Backend running on http://localhost:${PORT}`);
      console.log(`📁 Uploads served from: http://localhost:${PORT}/uploads`);
      console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  await sequelize.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Shutting down server...');
  await sequelize.close();
  process.exit(0);
});

startServer();
