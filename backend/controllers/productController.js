const Product = require('../models/Product');

// Add new product
exports.addProduct = async (req, res) => {
  try {
    const { name, price, image } = req.body;
    const vendorId = req.user._id;
    const vendorName = req.user.name;
    const category = req.user.category;

    if (!name || !price || !image) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const product = new Product({
      name,
      price,
      image,
      vendorId,
      vendorName,
      category
    });

    await product.save();

    res.status(201).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    console.error('Add product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get vendor's products
exports.getVendorProducts = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const products = await Product.find({ vendorId }).sort({ createdAt: -1 });

    res.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, image, status } = req.body;
    const vendorId = req.user._id;

    const product = await Product.findOne({ _id: id, vendorId });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (name) product.name = name;
    if (price) product.price = price;
    if (image) product.image = image;
    if (status) product.status = status;

    await product.save();

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const vendorId = req.user._id;

    const product = await Product.findOneAndDelete({ _id: id, vendorId });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all products (for users to view)
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: 'active' }).sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    console.error('Get all products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};