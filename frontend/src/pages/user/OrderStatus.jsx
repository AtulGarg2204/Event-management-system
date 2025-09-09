// ==================== src/pages/user/OrderStatus.js (Updated with Light Colors) ====================
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderStatus = ({ onBack }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/transactions/user`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setOrders(response.data.transactions);
    } catch (error) {
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading your orders...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button
            onClick={onBack}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Home
          </button>
          <div className="bg-blue-100 text-gray-800 px-6 py-2 rounded-lg border border-blue-200">
            <h1 className="text-lg font-semibold">User Order Status</h1>
          </div>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-100 text-gray-700 font-semibold border-b border-gray-200">
            <div className="text-center">Name</div>
            <div className="text-center">E-mail</div>
            <div className="text-center">Address</div>
            <div className="text-center">Status</div>
          </div>

          {orders.length > 0 ? (
            orders.map((order) => (
              <div key={order._id} className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100 items-center hover:bg-gray-50">
                <div className="text-center">
                  <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">
                    {order.customerDetails.name}
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 text-gray-800 p-3 rounded font-medium border border-green-200">
                    {order.customerDetails.email}
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-yellow-100 text-gray-800 p-3 rounded font-medium border border-yellow-200">
                    {order.customerDetails.address}
                  </div>
                </div>
                <div className="text-center">
                  <div className={`p-3 rounded font-medium border ${
                    order.status === 'completed' ? 'bg-green-100 text-green-800 border-green-200' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-800 border-red-200' :
                    'bg-yellow-100 text-yellow-800 border-yellow-200'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <div className="text-gray-400 text-lg mb-2">No orders found</div>
              <p className="text-gray-500">Your order history will appear here once you place orders</p>
              <button
                onClick={onBack}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

     
      </div>
    </div>
  );
};

export default OrderStatus;