const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Hardcoded admin credentials (same as in authController)
const ADMIN_EMAIL = 'admin@eventmanagement.com';
const ADMIN_PASSWORD = 'admin123';

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided, authorization denied' });
    }

    // Extract token
    const token = authHeader.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Check if this is the hardcoded admin
      if (decoded.userId === 'admin_hardcoded' && decoded.role === 'admin') {
        // Create a fake admin user object for hardcoded admin
        req.user = {
          _id: 'admin_hardcoded',
          name: 'Administrator',
          email: ADMIN_EMAIL,
          role: 'admin'
        };
        return next();
      }
      
      // For regular users, get user from database
      const user = await User.findById(decoded.userId).select('-password');
      
      if (!user) {
        return res.status(401).json({ message: 'Token is not valid - user not found' });
      }

      // Add user to request object
      req.user = user;
      next();
      
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token expired' });
      } else if (jwtError.name === 'JsonWebTokenError') {
        return res.status(401).json({ message: 'Token is not valid' });
      } else {
        return res.status(401).json({ message: 'Token verification failed' });
      }
    }
    
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ message: 'Server error in authentication' });
  }
};

// Middleware to check if user is admin
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  next();
};

// Middleware to check if user is vendor
const vendorOnly = (req, res, next) => {
  if (req.user.role !== 'vendor') {
    return res.status(403).json({ message: 'Access denied. Vendor only.' });
  }
  next();
};

// Middleware to check if user is admin or vendor
const adminOrVendor = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'vendor') {
    return res.status(403).json({ message: 'Access denied. Admin or Vendor only.' });
  }
  next();
};

module.exports = authMiddleware;
module.exports.adminOnly = adminOnly;
module.exports.vendorOnly = vendorOnly;
module.exports.adminOrVendor = adminOrVendor;