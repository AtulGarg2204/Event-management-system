import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterVendor = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    category: '',
    membershipDuration: '6 months' // Default to 6 months as per requirements
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const categories = ['catering', 'florist', 'decoration', 'lighting'];
  const membershipDurations = ['6 months', '1 year', '2 years'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/register`, {
        ...formData,
        role: 'vendor'
      });

      const { token, user } = response.data;
      
      // Store token and user data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect to vendor dashboard
      navigate('/vendor');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {/* Header with Back button only */}
        <div className="flex justify-end items-center mb-6">
          <button
            onClick={() => navigate('/login')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
          >
            Back
          </button>
        </div>

        <div className="bg-blue-300 text-center py-3 mb-6 rounded">
          <h1 className="text-lg font-medium text-gray-800">Event Management System</h1>
          <p className="text-sm text-gray-600 mt-1">Vendor Registration</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Register Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center space-x-4">
            <label className="bg-blue-600 text-white px-4 py-2 rounded w-24 text-center text-sm">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="flex-1 bg-blue-100 border border-blue-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter business name"
              required
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="bg-blue-600 text-white px-4 py-2 rounded w-24 text-center text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="flex-1 bg-blue-100 border border-blue-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter business email"
              required
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="bg-blue-600 text-white px-4 py-2 rounded w-24 text-center text-sm">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="flex-1 bg-blue-100 border border-blue-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="bg-purple-600 text-white px-4 py-2 rounded w-24 text-center text-sm">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="flex-1 bg-purple-100 border border-purple-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="">Select category</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Membership Duration Selection */}
          <div className="flex items-center space-x-4">
            <label className="bg-green-600 text-white px-4 py-2 rounded w-24 text-center text-sm">
              Duration
            </label>
            <select
              name="membershipDuration"
              value={formData.membershipDuration}
              onChange={handleChange}
              className="flex-1 bg-green-100 border border-green-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              {membershipDurations.map(duration => (
                <option key={duration} value={duration}>{duration}</option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </div>
        </form>

        {/* Back to Login */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-blue-600 hover:underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterVendor;