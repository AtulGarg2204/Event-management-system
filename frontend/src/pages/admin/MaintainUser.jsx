import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MaintainUser = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('membership');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    password: '',
    membershipType: '',
    membershipDuration: ''
  });

  const [updateForm, setUpdateForm] = useState({
    userId: '',
    name: '',
    email: '',
    membershipType: '',
    membershipDuration: ''
  });

  const membershipTypes = ['Basic', 'Premium', 'Gold'];
  const membershipDurations = ['6 months', '1 year'];

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/admin/users`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setUsers(response.data.users);
    } catch (error) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${process.env.REACT_APP_API_URL}/admin/users`,
        userForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      setSuccess('User added successfully!');
      setUserForm({
        name: '',
        email: '',
        password: '',
        membershipType: '',
        membershipDuration: ''
      });
      fetchUsers();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add user');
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
        `${process.env.REACT_APP_API_URL}/admin/users/${updateForm.userId}`,
        updateForm,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      setSuccess('User updated successfully!');
      setUpdateForm({
        userId: '',
        name: '',
        email: '',
        membershipType: '',
        membershipDuration: ''
      });
      fetchUsers();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update user');
    } finally {
      setLoading(false);
    }
  };

  const handleUserSelect = (user) => {
    setUpdateForm({
      userId: user._id,
      name: user.name,
      email: user.email,
      membershipType: user.membershipType || '',
      membershipDuration: user.membershipDuration || ''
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
          <h1 className="text-xl font-semibold text-gray-800">User Management</h1>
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

                <form onSubmit={handleUserSubmit} className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New User</h3>
                  
                  <input
                    type="text"
                    placeholder="Name"
                    value={userForm.name}
                    onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Email"
                    value={userForm.email}
                    onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <input
                    type="password"
                    placeholder="Password"
                    value={userForm.password}
                    onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  />
                  
                  <select
                    value={userForm.membershipType}
                    onChange={(e) => setUserForm({...userForm, membershipType: e.target.value})}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select Membership Type</option>
                    {membershipTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  
                  <select
                    value={userForm.membershipDuration}
                    onChange={(e) => setUserForm({...userForm, membershipDuration: e.target.value})}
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
                    {loading ? 'Adding...' : 'Add User'}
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
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Update User</h3>
                  
                  <select
                    value={updateForm.userId}
                    onChange={(e) => {
                      const user = users.find(u => u._id === e.target.value);
                      if (user) handleUserSelect(user);
                    }}
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
                    required
                  >
                    <option value="">Select User to Update</option>
                    {users.filter(user => user.role === 'user').map(user => (
                      <option key={user._id} value={user._id}>{user.name} ({user.email})</option>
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
                    disabled={loading || !updateForm.userId}
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Updating...' : 'Update User'}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Panel - User List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">All Users</h3>
            
            {loading ? (
              <div className="text-center py-8 text-gray-600">Loading users...</div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {users.filter(user => user.role === 'user').map(user => (
                  <div 
                    key={user._id} 
                    className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleUserSelect(user)}
                  >
                    <div className="font-medium text-gray-800">{user.name}</div>
                    <div className="text-sm text-gray-600">{user.email}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Membership: {user.membershipType || 'None'} | 
                      Duration: {user.membershipDuration || 'None'}
                    </div>
                  </div>
                ))}
                
                {users.filter(user => user.role === 'user').length === 0 && (
                  <div className="text-center py-8 text-gray-500">No users found</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintainUser;