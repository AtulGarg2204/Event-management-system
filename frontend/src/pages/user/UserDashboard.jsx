import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VendorList from './VendorList';
import Cart from './Cart';
import GuestList from './GuestList';
import OrderStatus from './OrderStatus';
import RequestItem from './RequestItem';
import axios from 'axios';

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState('main');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setActiveSection('vendors');
  };

  // Transaction History Component
  const UserTransactions = ({ onBack }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [analytics, setAnalytics] = useState({
      totalSpent: 0,
      totalOrders: 0,
      avgOrderValue: 0,
      mostUsedVendor: '',
      favoriteCategory: ''
    });

    useEffect(() => {
      fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/transactions/user`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        
        const userTransactions = response.data.transactions;
        setTransactions(userTransactions);
        calculateAnalytics(userTransactions);
      } catch (error) {
        setError('Failed to fetch transactions');
        console.error('Transaction fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    const calculateAnalytics = (transactions) => {
      if (transactions.length === 0) {
        setAnalytics({
          totalSpent: 0,
          totalOrders: 0,
          avgOrderValue: 0,
          mostUsedVendor: 'None',
          favoriteCategory: 'None'
        });
        return;
      }

      const totalSpent = transactions.reduce((sum, tx) => sum + tx.totalAmount, 0);
      const totalOrders = transactions.length;
      const avgOrderValue = totalSpent / totalOrders;

      // Find most used vendor
      const vendorCounts = {};
      transactions.forEach(tx => {
        tx.items.forEach(item => {
          const vendorName = item.vendorName || 'Unknown Vendor';
          vendorCounts[vendorName] = (vendorCounts[vendorName] || 0) + 1;
        });
      });
      
      const mostUsedVendor = Object.keys(vendorCounts).reduce((a, b) => 
        vendorCounts[a] > vendorCounts[b] ? a : b, 'None'
      );

      // Find favorite category
      const categoryCounts = {};
      transactions.forEach(tx => {
        tx.items.forEach(item => {
          const category = item.category || 'Unknown';
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });
      });
      
      const favoriteCategory = Object.keys(categoryCounts).reduce((a, b) => 
        categoryCounts[a] > categoryCounts[b] ? a : b, 'None'
      );

      setAnalytics({
        totalSpent,
        totalOrders,
        avgOrderValue,
        mostUsedVendor,
        favoriteCategory
      });
    };

    const getStatusColor = (status) => {
      switch (status) {
        case 'received': return 'bg-blue-100 text-blue-800';
        case 'ready_for_shipping': return 'bg-yellow-100 text-yellow-800';
        case 'out_for_delivery': return 'bg-green-100 text-green-800';
        case 'cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    };

    if (loading) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg text-gray-600">Loading your transactions...</div>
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
              Back to Dashboard
            </button>
            <h1 className="text-xl font-semibold text-gray-800">My Transaction History</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
              {error}
            </div>
          )}

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="text-2xl font-bold text-green-600">₹{analytics.totalSpent.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="text-2xl font-bold text-blue-600">{analytics.totalOrders}</div>
              <div className="text-sm text-gray-600">Total Orders</div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="text-2xl font-bold text-purple-600">₹{Math.round(analytics.avgOrderValue)}</div>
              <div className="text-sm text-gray-600">Avg Order Value</div>
            </div>
            
         
          </div>

          {/* Transaction List */}
          {transactions.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Order History</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {transactions.map((transaction) => (
                  <div key={transaction._id} className="p-6">
                    {/* Transaction Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-sm text-gray-500">Order #{transaction._id.slice(-8)}</div>
                        <div className="text-sm text-gray-600">{formatDate(transaction.createdAt)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">₹{transaction.totalAmount}</div>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {transaction.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">Items Ordered:</div>
                      <div className="space-y-2">
                        {transaction.items.map((item, index) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <div>
                              <span className="font-medium">{item.productName}</span>
                              <span className="text-gray-500 ml-2">× {item.quantity}</span>
                            </div>
                            <div className="text-gray-700">₹{item.price * item.quantity}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer Details */}
                    <div className="mt-4 text-sm text-gray-600">
                      <strong>Delivery to:</strong> {transaction.customerDetails.name}, {transaction.customerDetails.address}, {transaction.customerDetails.city}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <div className="text-gray-400 text-lg mb-2">No transactions yet</div>
              <p className="text-gray-500 mb-4">Start planning your event by browsing our vendors</p>
              <button
                onClick={onBack}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Browse Vendors
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderMainDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 text-center py-6 mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">
          Welcome {user?.name || 'User'}
        </h1>
        <p className="text-gray-500 mt-1">Plan your perfect event</p>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {/* Main Navigation Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setActiveSection('vendors')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Browse Vendors
          </button>
          <button
            onClick={() => setActiveSection('cart')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            My Cart
          </button>
          <button
            onClick={() => setActiveSection('guestList')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Guest List
          </button>
          <button
            onClick={() => setActiveSection('orderStatus')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Order Status
          </button>
          <button
            onClick={() => setActiveSection('transactions')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            My Orders
          </button>
          <button
            onClick={() => setActiveSection('requestItem')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Request Item
          </button>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'vendors':
        return <VendorList category={selectedCategory} onBack={() => setActiveSection('main')} onCategorySelect={handleCategorySelect} />;
      case 'cart':
        return <Cart onBack={() => setActiveSection('main')} onRequestItem={() => setActiveSection('requestItem')} />;
      case 'guestList':
        return <GuestList onBack={() => setActiveSection('main')} />;
      case 'orderStatus':
        return <OrderStatus onBack={() => setActiveSection('main')} />;
      case 'requestItem':
        return <RequestItem onBack={() => setActiveSection('main')} />;
      case 'transactions':
        return <UserTransactions onBack={() => setActiveSection('main')} />;
      default:
        return renderMainDashboard();
    }
  };

  return renderContent();
};

export default UserDashboard;