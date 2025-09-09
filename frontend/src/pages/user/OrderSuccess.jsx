import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state?.orderData;

  if (!orderData) {
    navigate('/user');
    return null;
  }

  const continueShopping = () => {
    navigate('/user');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto p-6">
        {/* Success Modal */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 text-center">
          {/* Header */}
          <div className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg mb-6 border border-gray-300">
            <h2 className="text-lg font-semibold">Order Placed Successfully!</h2>
          </div>

          <div className="bg-green-100 text-gray-800 px-4 py-2 rounded-lg mb-6 border border-green-200">
            <h3 className="text-xl font-semibold">THANK YOU</h3>
          </div>

          {/* Order Details */}
          <div className="bg-blue-100 text-gray-800 p-4 rounded-lg mb-6 border border-blue-200">
            <h4 className="font-semibold">Total Amount: Rs. {orderData.totalAmount}/-</h4>
          </div>

          {/* Customer Information Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              Name
            </div>
            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              {orderData.customerDetails.phone}
            </div>

            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              E-mail
            </div>
            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              {orderData.customerDetails.paymentMethod}
            </div>

            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              Address
            </div>
            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              {orderData.customerDetails.state}
            </div>

            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              City
            </div>
            <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
              {orderData.customerDetails.pinCode}
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-3">Order Items:</h4>
            <div className="text-sm text-gray-600 space-y-1">
              {orderData.items.map((item, index) => (
                <div key={index} className="flex justify-between bg-gray-50 p-2 rounded">
                  <span>{item.productName} x {item.quantity}</span>
                  <span>Rs. {item.price * item.quantity}/-</span>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Shopping Button */}
          <button
            onClick={continueShopping}
            className="bg-blue-100 hover:bg-blue-200 text-gray-800 px-8 py-3 rounded-lg font-medium transition-colors border border-blue-200"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;