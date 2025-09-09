const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Hardcoded admin credentials
const ADMIN_EMAIL = 'admin@eventmanagement.com';
const ADMIN_PASSWORD = 'admin123';

// Generate JWT Token
const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

// Register User/Vendor (No admin registration)
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, category } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Prevent admin registration
    if (role === 'admin') {
      return res.status(400).json({ message: 'Admin registration is not allowed' });
    }

    // Validate vendor category
    if (role === 'vendor' && !category) {
      return res.status(400).json({ message: 'Category is required for vendors' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create new user
    const userData = {
      name,
      email,
      password,
      role
    };

    // Add category for vendors
    if (role === 'vendor') {
      userData.category = category;
    }

    const user = new User(userData);
    await user.save();

    // Generate token
    const token = generateToken(user._id, user.role);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        ...(user.category && { category: user.category })
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login User (including hardcoded admin)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for hardcoded admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Generate token for admin (use a fake ID for admin)
      const token = generateToken('admin_hardcoded', 'admin');
      
      return res.json({
        message: 'Admin login successful',
        token,
        user: {
          id: 'admin_hardcoded',
          name: 'Administrator',
          email: ADMIN_EMAIL,
          role: 'admin'
        }
      });
    }

    // Find user by email (for regular users and vendors)
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        ...(user.category && { category: user.category })
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};