const express = require('express');
const { 
  createRequest, 
  getVendorRequests, 
  updateRequestStatus 
} = require('../controllers/requestController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.post('/create', authMiddleware, createRequest);
router.get('/vendor', authMiddleware, getVendorRequests);
router.put('/:id/status', authMiddleware, updateRequestStatus);

module.exports = router;