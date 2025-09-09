import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddNewItem from './AddNewItem';
import YourItems from './YourItems';
import RequestItem from './RequestItem';
import ProductStatus from './ProductStatus';
import Transaction from './Transaction';

const VendorDashboard = () => {
  const [activeSection, setActiveSection] = useState('main');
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

  const renderMainDashboard = () => (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white shadow-sm border border-gray-200 text-center py-6 mb-8 rounded-lg">
          <h1 className="text-2xl font-semibold text-gray-800">
            Welcome {user?.name || 'Vendor'}
          </h1>
          <p className="text-gray-500 mt-1">Manage your products and orders</p>
        </div>

        {/* Main Menu Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => setActiveSection('yourItems')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Your Items
          </button>
          <button
            onClick={() => setActiveSection('addNewItem')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Add New Item
          </button>
          <button
            onClick={() => setActiveSection('transaction')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Transactions
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-lg font-medium transition-colors shadow-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  const renderDetailedDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">Welcome {user?.name}</h1>
          <div className="flex space-x-3">
            <button
              onClick={() => setActiveSection('productStatus')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              Product Status
            </button>
            <button
              onClick={() => setActiveSection('requestItem')}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              Requests
            </button>
            <button
              onClick={() => setActiveSection('yourItems')}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              View Products
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {activeSection === 'addNewItem' && <AddNewItem onBack={() => setActiveSection('main')} />}
        {activeSection === 'yourItems' && <YourItems onBack={() => setActiveSection('main')} />}
        {activeSection === 'requestItem' && <RequestItem onBack={() => setActiveSection('main')} />}
        {activeSection === 'productStatus' && <ProductStatus onBack={() => setActiveSection('main')} />}
        {activeSection === 'transaction' && <Transaction onBack={() => setActiveSection('main')} />}
      </div>
    </div>
  );

  if (activeSection === 'main') {
    return renderMainDashboard();
  }

  return renderDetailedDashboard();
};

export default VendorDashboard;