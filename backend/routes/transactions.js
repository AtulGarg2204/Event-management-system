const express = require('express');
const { 
  createTransaction, 
  getVendorTransactions, 
  updateTransactionStatus,
  getUserTransactions 
} = require('../controllers/transactionController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.post('/create', authMiddleware, createTransaction);
router.get('/vendor', authMiddleware, getVendorTransactions);
router.get('/user', authMiddleware, getUserTransactions);
router.put('/:id/status', authMiddleware, updateTransactionStatus);

module.exports = router;