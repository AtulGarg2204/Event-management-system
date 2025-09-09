import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MaintainUser from './MaintainUser';
import MaintainVendor from './MaintainVendor';
import AddMembershipForVendor from './AddMembershipForVendor';
import UpdateMembershipForVendor from './UpdateMembershipForVendor';
import AdminReports from './AdminReports';
import AdminTransactions from './AdminTransactions';

const AdminDashboard = () => {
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button
            onClick={() => navigate('/')}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Home
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            LogOut
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8">
        {/* Welcome Header */}
        <div className="bg-white shadow-sm border border-gray-200 text-center py-6 mb-8 rounded-lg">
          <h1 className="text-2xl font-semibold text-gray-800">Welcome Admin</h1>
          <p className="text-gray-500 mt-1">Manage users, vendors, and memberships</p>
        </div>

        {/* Main Navigation Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
          <button
            onClick={() => setActiveSection('maintainUser')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-6 rounded-lg font-medium transition-colors shadow-sm text-lg"
          >
            Maintain User
          </button>
          <button
            onClick={() => setActiveSection('maintainVendor')}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-6 rounded-lg font-medium transition-colors shadow-sm text-lg"
          >
            Maintain Vendor
          </button>
          <button
  onClick={() => setActiveSection('reports')}
  className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-6 rounded-lg font-medium transition-colors shadow-sm text-lg"
>
  Reports
</button>

<button
  onClick={() => setActiveSection('transactions')}
  className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-6 rounded-lg font-medium transition-colors shadow-sm text-lg"
>
  Transactions
</button>
        </div>

        {/* Membership Management Section */}
        <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Vendor Membership Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setActiveSection('addMembershipForVendor')}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-lg font-medium transition-colors"
            >
              Add Membership for Vendor
            </button>
            <button
              onClick={() => setActiveSection('updateMembershipForVendor')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-lg font-medium transition-colors"
            >
              Update Membership for Vendor
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'maintainUser':
        return <MaintainUser onBack={() => setActiveSection('main')} />;
      case 'maintainVendor':
        return <MaintainVendor onBack={() => setActiveSection('main')} />;
      case 'addMembershipForVendor':
        return <AddMembershipForVendor onBack={() => setActiveSection('main')} />;
      case 'updateMembershipForVendor':
        return <UpdateMembershipForVendor onBack={() => setActiveSection('main')} />;
        case 'reports':
  return <AdminReports onBack={() => setActiveSection('main')} />;
case 'transactions':
  return <AdminTransactions onBack={() => setActiveSection('main')} />;
      default:
        return renderMainDashboard();
    }
  };

  return renderContent();
};

export default AdminDashboard;