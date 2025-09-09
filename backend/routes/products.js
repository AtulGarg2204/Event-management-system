const express = require('express');
const { 
  addProduct, 
  getVendorProducts, 
  updateProduct, 
  deleteProduct, 
  getAllProducts 
} = require('../controllers/productController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Protected routes - require authentication
router.post('/add', authMiddleware, addProduct);
router.get('/vendor', authMiddleware, getVendorProducts);
router.put('/:id', authMiddleware, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);
router.get('/all', authMiddleware, getAllProducts);

module.exports = router;