import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Transaction = ({ onBack }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/transactions/vendor`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setTransactions(response.data.transactions);
    } catch (error) {
      setError('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (transactionId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${process.env.REACT_APP_API_URL}/transactions/${transactionId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      fetchTransactions();
    } catch (error) {
      setError('Failed to update transaction status');
    }
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      'received': 'Received',
      'ready_for_shipping': 'Ready for Shipping',
      'out_for_delivery': 'Out for Delivery',
      'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'received':
        return 'bg-blue-100 text-blue-800';
      case 'ready_for_shipping':
        return 'bg-yellow-100 text-yellow-800';
      case 'out_for_delivery':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatisticsColor = (status) => {
    switch (status) {
      case 'received':
        return 'bg-blue-100 border-blue-200 text-blue-700';
      case 'ready_for_shipping':
        return 'bg-yellow-100 border-yellow-200 text-yellow-700';
      case 'out_for_delivery':
        return 'bg-green-100 border-green-200 text-green-700';
      case 'cancelled':
        return 'bg-red-100 border-red-200 text-red-700';
      default:
        return 'bg-gray-100 border-gray-200 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center text-gray-600">Loading transactions...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">Order Management</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {/* Order Statistics */}
      {transactions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className={`p-4 rounded-lg border text-center ${getStatisticsColor('received')}`}>
            <div className="text-2xl font-bold text-gray-800">
              {transactions.filter(t => t.status === 'received').length}
            </div>
            <div className="font-medium">Received</div>
          </div>
          <div className={`p-4 rounded-lg border text-center ${getStatisticsColor('ready_for_shipping')}`}>
            <div className="text-2xl font-bold text-gray-800">
              {transactions.filter(t => t.status === 'ready_for_shipping').length}
            </div>
            <div className="font-medium">Ready for Shipping</div>
          </div>
          <div className={`p-4 rounded-lg border text-center ${getStatisticsColor('out_for_delivery')}`}>
            <div className="text-2xl font-bold text-gray-800">
              {transactions.filter(t => t.status === 'out_for_delivery').length}
            </div>
            <div className="font-medium">Out for Delivery</div>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg border border-purple-200 text-center">
            <div className="text-2xl font-bold text-gray-800">
              Rs. {transactions.reduce((total, t) => total + t.totalAmount, 0)}/-
            </div>
            <div className="text-purple-700 font-medium">Total Revenue</div>
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-4">
        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <div key={transaction._id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Order #{transaction._id.slice(-6)}
                    </h3>
                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                      {getStatusDisplay(transaction.status)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="bg-blue-100 p-3 rounded-lg border border-blue-200">
                        <span className="text-sm font-medium text-gray-600">Customer: </span>
                        <span className="text-gray-800">{transaction.customerDetails.name}</span>
                      </div>
                      <div className="bg-green-100 p-3 rounded-lg border border-green-200">
                        <span className="text-sm font-medium text-gray-600">Email: </span>
                        <span className="text-gray-800">{transaction.customerDetails.email}</span>
                      </div>
                      <div className="bg-yellow-100 p-3 rounded-lg border border-yellow-200">
                        <span className="text-sm font-medium text-gray-600">Phone: </span>
                        <span className="text-gray-800">{transaction.customerDetails.phone}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="bg-purple-100 p-3 rounded-lg border border-purple-200">
                        <span className="text-sm font-medium text-gray-600">Payment: </span>
                        <span className="text-gray-800">{transaction.customerDetails.paymentMethod}</span>
                      </div>
                      <div className="bg-gray-100 p-3 rounded-lg border border-gray-200">
                        <span className="text-sm font-medium text-gray-600">Date: </span>
                        <span className="text-gray-800">{new Date(transaction.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="bg-indigo-100 p-3 rounded-lg border border-indigo-200">
                        <span className="text-sm font-medium text-gray-600">Address: </span>
                        <span className="text-gray-800">{transaction.customerDetails.address}, {transaction.customerDetails.city}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right ml-6">
                  <div className="bg-green-100 p-4 rounded-lg border border-green-200 mb-4">
                    <div className="text-2xl font-bold text-gray-800">
                      Rs. {transaction.totalAmount}/-
                    </div>
                    <div className="text-green-700 text-sm font-medium">Total Amount</div>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="font-medium text-gray-800 mb-3">Order Items:</h4>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  {transaction.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <span className="bg-blue-100 px-2 py-1 rounded text-sm font-medium text-gray-800">
                          {item.productName}
                        </span>
                        <span className="bg-yellow-100 px-2 py-1 rounded text-sm font-medium text-gray-800">
                          Qty: {item.quantity}
                        </span>
                      </div>
                      <div className="bg-green-100 px-3 py-1 rounded font-medium text-gray-800">
                        Rs. {(item.price * item.quantity).toFixed(2)}/-
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-300">
                    <span className="font-semibold text-gray-800">Total Amount:</span>
                    <span className="font-bold text-lg text-gray-800 bg-green-100 px-3 py-1 rounded">
                      Rs. {transaction.totalAmount}/-
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Order placed on {new Date(transaction.createdAt).toLocaleDateString()} at {new Date(transaction.createdAt).toLocaleTimeString()}
                </div>
                <div className="flex items-center space-x-3">
                  <label className="text-sm font-medium text-gray-700">Update Status:</label>
                  <select
                    value={transaction.status}
                    onChange={(e) => handleStatusUpdate(transaction._id, e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
                  >
                    <option value="received">Received</option>
                    <option value="ready_for_shipping">Ready for Shipping</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-gray-400 text-lg mb-2">No orders found</div>
            <p className="text-gray-500">Orders will appear here once customers start purchasing from you</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transaction;