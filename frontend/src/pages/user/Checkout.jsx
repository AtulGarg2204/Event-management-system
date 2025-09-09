import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Checkout = ({ onBack }) => {
  const [cartItems, setCartItems] = useState([]);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    paymentMethod: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const paymentMethods = ['Cash', 'UPI'];

  useEffect(() => {
    loadCartItems();
    loadUserData();
  }, []);

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem('userCart') || '[]');
    if (cart.length === 0) {
      navigate('/user');
      return;
    }
    setCartItems(cart);
  };

  const loadUserData = () => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setCustomerDetails(prev => ({
      ...prev,
      name: userData.name || '',
      email: userData.email || ''
    }));
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleInputChange = (e) => {
    setCustomerDetails({
      ...customerDetails,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'address', 'city', 'state', 'pinCode', 'paymentMethod'];
    const missingFields = requiredFields.filter(field => !customerDetails[field]);

    if (missingFields.length > 0) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      // Group items by vendor to create separate transactions for each vendor
      const vendorGroups = {};
      cartItems.forEach(item => {
        if (!vendorGroups[item.vendorId]) {
          vendorGroups[item.vendorId] = {
            vendorId: item.vendorId,
            vendorName: item.vendorName,
            items: []
          };
        }
        vendorGroups[item.vendorId].items.push(item);
      });

      // Create transactions for each vendor
      const transactionPromises = Object.values(vendorGroups).map(async (group) => {
        const vendorTotal = group.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        const orderData = {
          vendorId: group.vendorId,
          userId: user.id,
          items: group.items.map(item => ({
            productId: item.id,
            productName: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          customerDetails,
          totalAmount: vendorTotal
        };

        return axios.post(
          `${process.env.REACT_APP_API_URL}/transactions/create`,
          orderData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      });

      // Wait for all transactions to complete
      await Promise.all(transactionPromises);

      // Clear cart after successful order
      localStorage.removeItem('userCart');
      
      // Navigate to success page with order details
      navigate('/order-success', { 
        state: { 
          orderData: { 
            customerDetails, 
            totalAmount: getTotalAmount(),
            items: cartItems,
            orderId: Date.now() 
          }
        }
      });

    } catch (error) {
      console.error('Checkout error:', error);
      setError(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button
            onClick={() => navigate('/user')}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Back to Cart
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Checkout</h1>
          <div className="w-24"></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Order Summary */}
        <div className="bg-green-100 text-gray-800 text-center py-4 mb-6 rounded-lg border border-green-200">
          <h2 className="text-lg font-semibold">Grand Total: Rs. {getTotalAmount()}/-</h2>
        </div>

        <div className="bg-blue-100 text-gray-800 text-center py-3 mb-6 rounded-lg border border-blue-200">
          <h3 className="text-md font-medium">Order Details</h3>
        </div>

        {/* Cart Items Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <h4 className="font-semibold text-gray-800 mb-3">Items in your order:</h4>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <span className="font-medium text-gray-800">{item.name}</span>
                <span className="text-gray-600 ml-2">from {item.vendorName}</span>
                <span className="text-gray-600 ml-2">x {item.quantity}</span>
              </div>
              <div className="font-medium text-gray-800">Rs. {item.price * item.quantity}/-</div>
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  Name
                </div>
                <input
                  type="text"
                  name="name"
                  value={customerDetails.name}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  E-mail
                </div>
                <input
                  type="email"
                  name="email"
                  value={customerDetails.email}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  Address
                </div>
                <textarea
                  name="address"
                  value={customerDetails.address}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your full address"
                  required
                />
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  City
                </div>
                <input
                  type="text"
                  name="city"
                  value={customerDetails.city}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your city"
                  required
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  Phone Number
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={customerDetails.phone}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  Payment Method
                </div>
                <select
                  name="paymentMethod"
                  value={customerDetails.paymentMethod}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                >
                  <option value="">Select payment method</option>
                  {paymentMethods.map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  State
                </div>
                <input
                  type="text"
                  name="state"
                  value={customerDetails.state}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter your state"
                  required
                />
              </div>

              <div>
                <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200 mb-2">
                  Pin Code
                </div>
                <input
                  type="text"
                  name="pinCode"
                  value={customerDetails.pinCode}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder="Enter pin code"
                  required
                />
              </div>
            </div>
          </div>

          {/* Order Now Button */}
          <div className="text-center mt-8">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-100 hover:bg-blue-200 text-gray-800 px-12 py-4 rounded-lg font-medium transition-colors text-lg border border-blue-200 disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : 'Order Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;