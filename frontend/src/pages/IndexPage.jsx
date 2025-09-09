import React from 'react';
import { useNavigate } from 'react-router-dom';

const IndexPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center px-4">
        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-12 mb-8">
          <div className="mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Event Management System
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Plan your perfect events with our comprehensive vendor network
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-blue-600 text-3xl mb-3">🎉</div>
              <h3 className="font-semibold text-gray-800 mb-2">For Event Planners</h3>
              <p className="text-gray-600 text-sm">Browse vendors, manage carts, track orders</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="text-green-600 text-3xl mb-3">🏪</div>
              <h3 className="font-semibold text-gray-800 mb-2">For Vendors</h3>
              <p className="text-gray-600 text-sm">Manage products, process orders, grow business</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="text-purple-600 text-3xl mb-3">⚙️</div>
              <h3 className="font-semibold text-gray-800 mb-2">Admin Control</h3>
              <p className="text-gray-600 text-sm">Manage users, vendors, and memberships</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Get Started - Login
            </button>
            
            <div className="flex justify-center space-x-4 text-sm">
              <button
                onClick={() => navigate('/register/user')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Register as User
              </button>
              <span className="text-gray-400">|</span>
              <button
                onClick={() => navigate('/register/vendor')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Register as Vendor
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-gray-500 text-sm">
          <p>Streamline your event planning process with our integrated platform</p>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;