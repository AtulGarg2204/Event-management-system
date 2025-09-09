import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateMembershipForVendor = ({ onBack }) => {
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [formData, setFormData] = useState({
    membershipType: '',
    membershipDuration: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const membershipTypes = ['Basic', 'Premium', 'Gold'];
  const membershipDurations = ['6 months', '1 year'];

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/admin/vendors`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setVendors(response.data.vendors.filter(v => v.role === 'vendor'));
    } catch (error) {
      setError('Failed to fetch vendors');
    }
  };

  const handleVendorSelect = (vendor) => {
    setSelectedVendor(vendor);
    setFormData({
      membershipType: vendor.membershipType || '',
      membershipDuration: vendor.membershipDuration || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedVendor) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${process.env.REACT_APP_API_URL}/admin/vendors/${selectedVendor._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setSuccess('Membership updated successfully!');
      fetchVendors();
      setSelectedVendor(null);
      setFormData({ membershipType: '', membershipDuration: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update membership');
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
            onClick={onBack}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Back
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Update Membership for Vendor</h1>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Update Vendor Membership</h2>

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

            {selectedVendor && (
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-md mb-4">
                <div className="font-medium text-blue-800">Selected Vendor:</div>
                <div className="text-blue-700">{selectedVendor.name} ({selectedVendor.email})</div>
                <div className="text-blue-600 text-sm">Current: {selectedVendor.membershipType || 'No Membership'}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Membership Type</label>
                <select
                  value={formData.membershipType}
                  onChange={(e) => setFormData({...formData, membershipType: e.target.value})}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                >
                  <option value="">Select membership type...</option>
                  {membershipTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select
                  value={formData.membershipDuration}
                  onChange={(e) => setFormData({...formData, membershipDuration: e.target.value})}
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                  required
                >
                  <option value="">Select duration...</option>
                  {membershipDurations.map(duration => (
                    <option key={duration} value={duration}>{duration}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading || !selectedVendor}
                className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Updating Membership...' : 'Update Membership'}
              </button>
            </form>
          </div>

          {/* Vendor List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Vendor to Update</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {vendors.map(vendor => (
                <div 
                  key={vendor._id} 
                  className={`border p-4 rounded-lg cursor-pointer transition-colors ${
                    selectedVendor?._id === vendor._id 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => handleVendorSelect(vendor)}
                >
                  <div className="font-medium text-gray-800">{vendor.name}</div>
                  <div className="text-sm text-gray-600">{vendor.email}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Category: {vendor.category} | 
                    Membership: {vendor.membershipType || 'None'} ({vendor.membershipDuration || 'N/A'})
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateMembershipForVendor;