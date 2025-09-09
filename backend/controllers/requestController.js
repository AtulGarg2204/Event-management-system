const ItemRequest = require('../models/ItemRequest');
const Product = require('../models/Product');

// Create item request (by user)
exports.createRequest = async (req, res) => {
  try {
    const { productId, quantity, message } = req.body;
    const userId = req.user._id;
    const userName = req.user.name;
    const userEmail = req.user.email;

    if (!productId || !quantity) {
      return res.status(400).json({ message: 'Product and quantity are required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const request = new ItemRequest({
      userId,
      userName,
      userEmail,
      vendorId: product.vendorId,
      productId,
      productName: product.name,
      quantity,
      message
    });

    await request.save();

    res.status(201).json({
      message: 'Request sent successfully',
      request
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get vendor's requests
exports.getVendorRequests = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const requests = await ItemRequest.find({ vendorId })
      .populate('productId', 'name price')
      .sort({ createdAt: -1 });

    res.json({ requests });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update request status
exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const vendorId = req.user._id;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const request = await ItemRequest.findOne({ _id: id, vendorId });
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    request.status = status;
    await request.save();

    res.json({
      message: 'Request status updated successfully',
      request
    });
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};