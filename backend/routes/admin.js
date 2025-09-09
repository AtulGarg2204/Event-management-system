const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const Transaction=require('../models/Transaction');
const router = express.Router();

// Middleware to check if user is admin
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  next();
};

router.get('/transactions', authMiddleware, async (req, res) => {
  console.log("hello - route started");
  try {
    console.log("About to query transactions...");
    const transactions = await Transaction.find({}).sort({ createdAt: -1 });
    console.log("Query completed, found:", transactions.length, "transactions");
    res.json({ transactions });
    console.log("hello1 - response sent");
  } catch (error) {
    console.log("ERROR in transactions route:", error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});;
// Get all users
router.get('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add new user
router.post('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, email, password, membershipType, membershipDuration } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const user = new User({
      name,
      email,
      password,
      role: 'user',
      membershipType: membershipType || 'Basic',
      membershipDuration: membershipDuration || '6 months'
    });

    await user.save();
    
    const userResponse = await User.findById(user._id).select('-password');
    res.status(201).json({ message: 'User created successfully', user: userResponse });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user
router.put('/users/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, email, membershipType, membershipDuration } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { 
        name, 
        email, 
        membershipType: membershipType || 'Basic', 
        membershipDuration: membershipDuration || '6 months'
      },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all vendors
router.get('/vendors', authMiddleware, adminOnly, async (req, res) => {
  try {
    const vendors = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json({ vendors });
  } catch (error) {
    console.error('Get vendors error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add new vendor
router.post('/vendors', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, email, password, category, membershipType, membershipDuration } = req.body;

    // Validate required fields
    if (!name || !email || !password || !category) {
      return res.status(400).json({ message: 'Name, email, password, and category are required' });
    }

    // Check if vendor already exists
    const existingVendor = await User.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ message: 'Vendor already exists with this email' });
    }

    const vendor = new User({
      name,
      email,
      password,
      role: 'vendor',
      category,
      membershipType: membershipType || 'Basic',
      membershipDuration: membershipDuration || '6 months'
    });

    await vendor.save();
    
    const vendorResponse = await User.findById(vendor._id).select('-password');
    res.status(201).json({ message: 'Vendor created successfully', vendor: vendorResponse });
  } catch (error) {
    console.error('Create vendor error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update vendor
router.put('/vendors/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, email, category, membershipType, membershipDuration } = req.body;
    
    const vendor = await User.findByIdAndUpdate(
      req.params.id,
      { 
        name, 
        email, 
        category, 
        membershipType: membershipType || 'Basic', 
        membershipDuration: membershipDuration || '6 months'
      },
      { new: true }
    ).select('-password');

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json({ message: 'Vendor updated successfully', vendor });
  } catch (error) {
    console.error('Update vendor error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;