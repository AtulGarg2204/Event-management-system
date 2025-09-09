import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VendorList from './VendorList';
import Cart from './Cart';
import GuestList from './GuestList';
import OrderStatus from './OrderStatus';
import RequestItem from './RequestItem';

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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => setActiveSection('vendors')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Vendor
          </button>
          <button
            onClick={() => setActiveSection('cart')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Cart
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
       return <Cart onBack={() => setActiveSection('main')} onRequestItem={() => setActiveSection('requestItem')} navigate={navigate} />;

      case 'guestList':
        return <GuestList onBack={() => setActiveSection('main')} />;
      case 'orderStatus':
        return <OrderStatus onBack={() => setActiveSection('main')} />;
      case 'requestItem':
        return <RequestItem onBack={() => setActiveSection('main')} />;
      default:
        return renderMainDashboard();
    }
  };

  return renderContent();
};

export default UserDashboard;