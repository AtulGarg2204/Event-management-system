import React, { useState } from 'react';

const GuestList = ({ onBack }) => {
  const [guests, setGuests] = useState([]);
  const [newGuest, setNewGuest] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleInputChange = (e) => {
    setNewGuest({
      ...newGuest,
      [e.target.name]: e.target.value
    });
  };

  const addGuest = () => {
    if (newGuest.name && newGuest.email) {
      setGuests([...guests, { ...newGuest, id: Date.now() }]);
      setNewGuest({ name: '', email: '', phone: '', address: '' });
    }
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(guest => guest.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            Home
          </button>
          <h1 className="text-lg font-semibold text-gray-800">Guest List Management</h1>
          <button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            LogOut
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Add Guest Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Guest</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="name"
              value={newGuest.name}
              onChange={handleInputChange}
              placeholder="Guest Name"
              className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              value={newGuest.email}
              onChange={handleInputChange}
              placeholder="Email"
              className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              name="phone"
              value={newGuest.phone}
              onChange={handleInputChange}
              placeholder="Phone Number"
              className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="address"
              value={newGuest.address}
              onChange={handleInputChange}
              placeholder="Address"
              className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={addGuest}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded transition-colors"
          >
            Add Guest
          </button>
        </div>

        {/* Guest List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-blue-500 text-white p-4">
            <h2 className="text-lg font-medium">Guest List ({guests.length})</h2>
          </div>
          
          {guests.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {guests.map((guest) => (
                <div key={guest.id} className="p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="grid grid-cols-2 gap-4 flex-1">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Name:</label>
                        <p className="text-gray-800">{guest.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Email:</label>
                        <p className="text-gray-800">{guest.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Phone:</label>
                        <p className="text-gray-800">{guest.phone || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Address:</label>
                        <p className="text-gray-800">{guest.address || 'Not provided'}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeGuest(guest.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <div className="text-lg mb-2">No guests added yet</div>
              <p>Add guests to your event using the form above</p>
            </div>
          )}
        </div>
        
        {guests.length > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                const guestData = guests.map(guest => 
                  `${guest.name} - ${guest.email} - ${guest.phone || 'N/A'} - ${guest.address || 'N/A'}`
                ).join('\n');
                navigator.clipboard.writeText(guestData);
                alert('Guest list copied to clipboard!');
              }}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded transition-colors mr-4"
            >
              Export Guest List
            </button>
            <button
              onClick={() => setGuests([])}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded transition-colors"
            >
              Clear All Guests
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestList;