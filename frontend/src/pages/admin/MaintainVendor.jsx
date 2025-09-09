import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MaintainVendor = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('membership');
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [vendorForm, setVendorForm] = useState({
    name: '',
    email: '',
    password: '',
    category: '',
    membershipType: '',
    membershipDuration: ''
  });

  const [updateForm, setUpdateForm] = useState({
    vendorId: '',
    name: '',
    email: '',
    category: '',
    membershipType: '',
    membershipDuration: ''
  });

  const categories = ['Catering', 'Florist', 'Decoration', 'Lighting'];
  const membershipTypes = ['Basic', 'Premium', 'Gold'];
  const membershipDurations = ['6 months', '1 year'];

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/admin/vendors`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setVendors(response.data.vendors);
    } catch (error) {
      setError('Failed to fetch vendors');
    } finally {
      setLoading(false);
    }
  };

  const handleVendorSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${process.env.REACT_APP_API_URL}/admin/vendors`,
        vendorForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      setSuccess('Vendor added successfully!');
      setVendorForm({
        name: '',
        email: '',
        password: '',
        category: '',
        membershipType: '',
        membershipDuration: ''
      });
      fetchVendors();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add vendor');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${process.env.REACT_APP_API_URL}/admin/vendors/${updateForm.vendorId}`,
        updateForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      setSuccess('Vendor updated successfully!');
      setUpdateForm({
        vendorId: '',
        name: '',
        email: '',
        category: '',
        membershipType: '',
        membershipDuration: ''
      });
      fetchVendors();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update vendor');
    } finally {
      setLoading(false);
    }
  };

  const handleVendorSelect = (vendor) => {
    setUpdateForm({
      vendorId: vendor._id,
      name: vendor.name,
      email: vendor.email,
      category: vendor.category || '',
      membershipType: vendor.membershipType || '',
      membershipDuration: vendor.membershipDuration || ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button
            onClick={onBack}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Home
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Vendor Management</h1>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            LogOut
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('membership')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'membership' 
                ? 'bg-green-500 text-white' 
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Membership
          </button>
          <button
            onClick={() => setActiveTab('userManagement')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'userManagement' 
                ? 'bg-green-500 text-white' 
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            User Management
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-4">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Forms */}
          <div className="space-y-6">
            {activeTab === 'membership' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-center mb-6">
                  <div className="bg-green-100 text-gray-800 px-4 py-2 rounded border border-green-200 inline-block">
                    Add
                  </div>
                  <div className="bg-green-100 text-gray-800 px-4 py-2 rounded border border-green-200 inline-block mt-2">
                    Update
                  </div>
                </div>

                <form onSubmit={handleVendorSubmit} className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Vendor</h3>
                  
                  <input
                    type="text"
                    placeholder="Name"
                    value={vendorForm.name}
                    onChange={(e) => setVendorForm({...vendorForm, name: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Email"
                    value={vendorForm.email}
                    onChange={(e) => setVendorForm({...vendorForm, email: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <input
                    type="password"
                    placeholder="Password"
                    value={vendorForm.password}
                    onChange={(e) => setVendorForm({...vendorForm, password: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />

                  <select
                    value={vendorForm.category}
                    onChange={(e) => setVendorForm({...vendorForm, category: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category.toLowerCase()}>{category}</option>
                    ))}
                  </select>
                  
                  <select
                    value={vendorForm.membershipType}
                    onChange={(e) => setVendorForm({...vendorForm, membershipType: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select Membership Type</option>
                    {membershipTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  
                  <select
                    value={vendorForm.membershipDuration}
                    onChange={(e) => setVendorForm({...vendorForm, membershipDuration: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select Duration</option>
                    {membershipDurations.map(duration => (
                      <option key={duration} value={duration}>{duration}</option>
                    ))}
                  </select>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Adding...' : 'Add Vendor'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'userManagement' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-center mb-6">
                  <div className="bg-green-100 text-gray-800 px-4 py-2 rounded border border-green-200 inline-block">
                    Add
                  </div>
                  <div className="bg-green-100 text-gray-800 px-4 py-2 rounded border border-green-200 inline-block mt-2">
                    Update
                  </div>
                </div>

                <form onSubmit={handleUpdateSubmit} className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Update Vendor</h3>
                  
                  <select
                    value={updateForm.vendorId}
                    onChange={(e) => {
                      const vendor = vendors.find(v => v._id === e.target.value);
                      if (vendor) handleVendorSelect(vendor);
                    }}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select Vendor to Update</option>
                    {vendors.filter(vendor => vendor.role === 'vendor').map(vendor => (
                      <option key={vendor._id} value={vendor._id}>
                        {vendor.name} ({vendor.email}) - {vendor.category}
                      </option>
                    ))}
                  </select>
                  
                  <input
                    type="text"
                    placeholder="Name"
                    value={updateForm.name}
                    onChange={(e) => setUpdateForm({...updateForm, name: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Email"
                    value={updateForm.email}
                    onChange={(e) => setUpdateForm({...updateForm, email: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />

                  <select
                    value={updateForm.category}
                    onChange={(e) => setUpdateForm({...updateForm, category: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category.toLowerCase()}>{category}</option>
                    ))}
                  </select>
                  
                  <select
                    value={updateForm.membershipType}
                    onChange={(e) => setUpdateForm({...updateForm, membershipType: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                  >
                    <option value="">Select Membership Type</option>
                    {membershipTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  
                  <select
                    value={updateForm.membershipDuration}
                    onChange={(e) => setUpdateForm({...updateForm, membershipDuration: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                  >
                    <option value="">Select Duration</option>
                    {membershipDurations.map(duration => (
                      <option key={duration} value={duration}>{duration}</option>
                    ))}
                  </select>
                  
                  <button
                    type="submit"
                    disabled={loading || !updateForm.vendorId}
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Updating...' : 'Update Vendor'}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Panel - Vendor List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">All Vendors</h3>
            
            {loading ? (
              <div className="text-center py-8 text-gray-600">Loading vendors...</div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {vendors.filter(vendor => vendor.role === 'vendor').map(vendor => (
                  <div 
                    key={vendor._id} 
                    className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleVendorSelect(vendor)}
                  >
                    <div className="font-medium text-gray-800">{vendor.name}</div>
                    <div className="text-sm text-gray-600">{vendor.email}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Category: {vendor.category || 'None'} | 
                      Membership: {vendor.membershipType || 'None'} | 
                      Duration: {vendor.membershipDuration || 'None'}
                    </div>
                  </div>
                ))}
                
                {vendors.filter(vendor => vendor.role === 'vendor').length === 0 && (
                  <div className="text-center py-8 text-gray-500">No vendors found</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintainVendor;