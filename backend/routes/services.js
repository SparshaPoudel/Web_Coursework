const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Op } = require('sequelize');
const Service = require('../models/Service');
const { verifyToken, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Configure multer for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'service-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept only image files
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Get all services (public)
router.get('/', async (req, res) => {
  try {
    const { category, popular, search } = req.query;
    let whereClause = { is_active: true };
    
    // Filter by category
    if (category) {
      whereClause.category = category;
    }
    
    // Filter by popular services
    if (popular === 'true') {
      whereClause.is_popular = true;
    }
    
    // Search functionality
    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }
    
    const services = await Service.findAll({
      where: whereClause,
      order: [
        ['is_popular', 'DESC'],
        ['createdAt', 'DESC']
      ]
    });
    
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get service categories (public)
router.get('/categories', async (req, res) => {
  try {
    const categories = [
      'Hair Services',
      'Facial & Skincare',
      'Nail Care',
      'Makeup & Styling',
      'Spa & Wellness',
      'Specialized Treatments'
    ];
    
    // Get service count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const count = await Service.count({
          where: { category, is_active: true }
        });
        return { name: category, count };
      })
    );
    
    res.json(categoriesWithCount);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get popular services (public)
router.get('/popular', async (req, res) => {
  try {
    const services = await Service.findAll({
      where: {
        is_popular: true,
        is_active: true
      },
      order: [['createdAt', 'DESC']],
      limit: 6
    });
    res.json(services);
  } catch (error) {
    console.error('Get popular services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single service (public)
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new service (admin only)
router.post('/', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, duration, is_popular } = req.body;

    // Validation
    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: 'Name, description, price, and category are required' });
    }

    // Image is optional - use default if not provided
    let imageFilename = 'default-service.png';
    if (req.file) {
      imageFilename = req.file.filename;
    }

    // Validate price
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      return res.status(400).json({ message: 'Invalid price' });
    }

    // Validate duration
    const durationNum = parseInt(duration) || 60;
    if (durationNum <= 0) {
      return res.status(400).json({ message: 'Invalid duration' });
    }

    const service = await Service.create({
      name,
      description,
      price: priceNum,
      category,
      duration: durationNum,
      is_popular: is_popular === 'true' || is_popular === true,
      image: imageFilename
    });

    res.status(201).json({
      message: 'Service created successfully',
      service
    });

  } catch (error) {
    console.error('Create service error:', error);
    // Delete uploaded file if service creation fails
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Update service (admin only)
router.put('/:id', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, duration, is_popular, is_active } = req.body;
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Update fields if provided
    if (name) service.name = name;
    if (description) service.description = description;
    if (category) service.category = category;
    if (duration) {
      const durationNum = parseInt(duration);
      if (durationNum > 0) {
        service.duration = durationNum;
      }
    }
    if (typeof is_popular !== 'undefined') {
      service.is_popular = is_popular === 'true' || is_popular === true;
    }
    if (typeof is_active !== 'undefined') {
      service.is_active = is_active === 'true' || is_active === true;
    }
    if (price) {
      const priceNum = parseFloat(price);
      if (isNaN(priceNum) || priceNum <= 0) {
        return res.status(400).json({ message: 'Invalid price' });
      }
      service.price = priceNum;
    }

    // Handle image update
    if (req.file) {
      // Delete old image if it exists
      if (service.image) {
        const oldImagePath = path.join('uploads', service.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      service.image = req.file.filename;
    }

    await service.save();

    res.json({
      message: 'Service updated successfully',
      service
    });

  } catch (error) {
    console.error('Update service error:', error);
    // Delete uploaded file if update fails
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete service (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Delete image file
    if (service.image) {
      const imagePath = path.join('uploads', service.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await service.destroy();

    res.json({ message: 'Service deleted successfully' });

  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 