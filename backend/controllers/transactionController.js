const Transaction = require('../models/Transaction');

// Create transaction
exports.createTransaction = async (req, res) => {
  try {
    const { vendorId, userId, items, customerDetails, totalAmount } = req.body;

    if (!items || !customerDetails || !totalAmount) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Use the provided vendorId and userId from the request
    const transaction = new Transaction({
      vendorId: vendorId || req.user._id, // Use provided vendorId or fallback to current user
      userId: userId || req.user._id,     // Use provided userId or fallback to current user
      items,
      customerDetails,
      totalAmount
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get vendor's transactions
exports.getVendorTransactions = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const transactions = await Transaction.find({ vendorId }).sort({ createdAt: -1 });

    res.json({ transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's transactions
exports.getUserTransactions = async (req, res) => {
  try {
    const userId = req.user._id;
    const transactions = await Transaction.find({ userId }).sort({ createdAt: -1 });

    res.json({ transactions });
  } catch (error) {
    console.error('Get user transactions error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
exports.updateTransactionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const vendorId = req.user._id;

    console.log('Updating transaction:', { id, status, vendorId });

    // Updated status validation with new options
    if (!['received', 'ready_for_shipping', 'out_for_delivery', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    // Validate transaction ID format
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid transaction ID' });
    }

    // Use findOneAndUpdate for better reliability
    const updatedTransaction = await Transaction.findOneAndUpdate(
      { _id: id, vendorId: vendorId },
      { status: status },
      { new: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({ 
        message: 'Transaction not found or you do not have permission to update it' 
      });
    }

    console.log('Transaction updated successfully:', updatedTransaction);

    res.json({
      message: 'Order status updated successfully',
      transaction: updatedTransaction
    });

  } catch (error) {
    console.error('Update transaction status error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message
    });
  }
};