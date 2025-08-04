const express = require('express');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');
const { verifyToken, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Create new booking (authenticated users)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { serviceId, date, time } = req.body;

    // Validation
    if (!serviceId || !date || !time) {
      return res.status(400).json({ message: 'Service, date, and time are required' });
    }

    // Validate date (must be future date)
    const bookingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (bookingDate < today) {
      return res.status(400).json({ message: 'Booking date must be in the future' });
    }

    // Validate time format (HH:MM)
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) {
      return res.status(400).json({ message: 'Invalid time format. Use HH:MM' });
    }

    // Check if service exists
    const service = await Service.findByPk(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check for conflicting bookings (same date and time)
    const existingBooking = await Booking.findOne({
      where: {
        date: date,
        time: time,
        status: {
          [require('sequelize').Op.notIn]: ['cancelled']
        }
      }
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    // Create booking
    const booking = await Booking.create({
      userId: req.userId,
      serviceId,
      date,
      time,
      status: 'pending'
    });

    // Get booking with service details
    const bookingWithDetails = await Booking.findByPk(booking.id, {
      include: [
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price']
        }
      ]
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking: bookingWithDetails
    });

  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's bookings (authenticated users)
router.get('/user', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.userId },
      include: [
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price', 'image']
        }
      ],
      order: [['date', 'ASC'], ['time', 'ASC']]
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all bookings (admin only)
router.get('/admin', verifyToken, isAdmin, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price']
        }
      ],
      order: [['date', 'ASC'], ['time', 'ASC']]
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get admin bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status (admin only)
router.put('/:id/status', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Valid status required' });
    }

    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;
    await booking.save();

    res.json({
      message: 'Booking status updated successfully',
      booking
    });

  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel booking (user can cancel their own booking)
router.put('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // User can only cancel their own booking, admin can cancel any
    if (booking.userId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      message: 'Booking cancelled successfully',
      booking
    });

  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single booking (user can view their own, admin can view any)
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price', 'image']
        }
      ]
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // User can only view their own booking, admin can view any
    if (booking.userId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 