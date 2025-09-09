import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminReports = ({ onBack }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState({
    users: {
      total: 0,
      newThisMonth: 0,
      byMembership: { '6 months': 0, '1 year': 0, '2 years': 0 }
    },
    vendors: {
      total: 0,
      byCategory: { catering: 0, florist: 0, decoration: 0, lighting: 0 },
      newThisMonth: 0
    },
    transactions: {
      totalRevenue: 0,
      totalOrders: 0,
      avgOrderValue: 0,
      thisMonth: 0
    },
    products: {
      totalProducts: 0,
      activeProducts: 0
    }
  });

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch all data in parallel
      const [usersRes, vendorsRes, transactionsRes, productsRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/admin/users`, { headers }),
        axios.get(`${process.env.REACT_APP_API_URL}/admin/vendors`, { headers }),
        axios.get(`${process.env.REACT_APP_API_URL}/admin/transactions`, { headers }),
        axios.get(`${process.env.REACT_APP_API_URL}/products/all`, { headers })
      ]);

      // Process users data
      const users = usersRes.data.users.filter(u => u.role === 'user');
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      
      const newUsersThisMonth = users.filter(user => {
        const userDate = new Date(user.createdAt);
        return userDate.getMonth() === currentMonth && userDate.getFullYear() === currentYear;
      }).length;

      const usersByMembership = {
        '6 months': users.filter(u => u.membershipDuration === '6 months').length,
        '1 year': users.filter(u => u.membershipDuration === '1 year').length,
        '2 years': users.filter(u => u.membershipDuration === '2 years').length
      };

      // Process vendors data
      const vendors = vendorsRes.data.vendors.filter(v => v.role === 'vendor');
      const newVendorsThisMonth = vendors.filter(vendor => {
        const vendorDate = new Date(vendor.createdAt);
        return vendorDate.getMonth() === currentMonth && vendorDate.getFullYear() === currentYear;
      }).length;

      const vendorsByCategory = {
        catering: vendors.filter(v => v.category === 'catering').length,
        florist: vendors.filter(v => v.category === 'florist').length,
        decoration: vendors.filter(v => v.category === 'decoration').length,
        lighting: vendors.filter(v => v.category === 'lighting').length
      };

      // Process transactions data
      const transactions = transactionsRes.data.transactions || [];
      const totalRevenue = transactions.reduce((sum, tx) => sum + tx.totalAmount, 0);
      const avgOrderValue = transactions.length > 0 ? totalRevenue / transactions.length : 0;
      
      const thisMonthTransactions = transactions.filter(tx => {
        const txDate = new Date(tx.createdAt);
        return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
      });
      const thisMonthRevenue = thisMonthTransactions.reduce((sum, tx) => sum + tx.totalAmount, 0);

      // Process products data
      const products = productsRes.data.products || [];
      const activeProducts = products.filter(p => p.status === 'active').length;

      setReportData({
        users: {
          total: users.length,
          newThisMonth: newUsersThisMonth,
          byMembership: usersByMembership
        },
        vendors: {
          total: vendors.length,
          byCategory: vendorsByCategory,
          newThisMonth: newVendorsThisMonth
        },
        transactions: {
          totalRevenue,
          totalOrders: transactions.length,
          avgOrderValue,
          thisMonth: thisMonthRevenue
        },
        products: {
          totalProducts: products.length,
          activeProducts
        }
      });

    } catch (error) {
      setError('Failed to fetch report data');
      console.error('Report fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading reports...</div>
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
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Back to Dashboard
          </button>
          <h1 className="text-xl font-semibold text-gray-800">System Reports</h1>
          <div className="w-32"></div> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-3xl font-bold text-blue-600">{reportData.users.total}</div>
            <div className="text-gray-600">Total Users</div>
            <div className="text-sm text-green-600 mt-1">+{reportData.users.newThisMonth} this month</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-3xl font-bold text-purple-600">{reportData.vendors.total}</div>
            <div className="text-gray-600">Total Vendors</div>
            <div className="text-sm text-green-600 mt-1">+{reportData.vendors.newThisMonth} this month</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-3xl font-bold text-green-600">₹{reportData.transactions.totalRevenue.toLocaleString()}</div>
            <div className="text-gray-600">Total Revenue</div>
            <div className="text-sm text-blue-600 mt-1">₹{reportData.transactions.thisMonth.toLocaleString()} this month</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-3xl font-bold text-orange-600">{reportData.transactions.totalOrders}</div>
            <div className="text-gray-600">Total Orders</div>
            <div className="text-sm text-gray-500 mt-1">Avg: ₹{Math.round(reportData.transactions.avgOrderValue)}</div>
          </div>
        </div>

        {/* Detailed Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Analytics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">User Analytics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">6 months membership</span>
                <span className="font-semibold">{reportData.users.byMembership['6 months']}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">1 year membership</span>
                <span className="font-semibold">{reportData.users.byMembership['1 year']}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">2 years membership</span>
                <span className="font-semibold">{reportData.users.byMembership['2 years']}</span>
              </div>
            </div>
          </div>

          {/* Vendor Analytics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Vendor Distribution</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Catering</span>
                <span className="font-semibold">{reportData.vendors.byCategory.catering}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Florist</span>
                <span className="font-semibold">{reportData.vendors.byCategory.florist}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Decoration</span>
                <span className="font-semibold">{reportData.vendors.byCategory.decoration}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Lighting</span>
                <span className="font-semibold">{reportData.vendors.byCategory.lighting}</span>
              </div>
            </div>
          </div>

          {/* Product Analytics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Product Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Total Products</span>
                <span className="font-semibold">{reportData.products.totalProducts}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Active Products</span>
                <span className="font-semibold text-green-600">{reportData.products.activeProducts}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Inactive Products</span>
                <span className="font-semibold text-red-600">{reportData.products.totalProducts - reportData.products.activeProducts}</span>
              </div>
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Insights</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Total Revenue</span>
                <span className="font-semibold text-green-600">₹{reportData.transactions.totalRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">This Month</span>
                <span className="font-semibold">₹{reportData.transactions.thisMonth.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Average Order</span>
                <span className="font-semibold">₹{Math.round(reportData.transactions.avgOrderValue)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;