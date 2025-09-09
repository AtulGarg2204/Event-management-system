import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VendorProducts from './VendorProducts';

const VendorList = ({ category, onBack, onCategorySelect }) => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(category || '');

  const categories = ['All Categories', 'Catering', 'Florist', 'Decoration', 'Lighting'];

  useEffect(() => {
    fetchVendors();
  }, [selectedCategory]);

  const fetchVendors = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/products/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Group products by vendor and filter by category
      const allProducts = response.data.products;
      const vendorMap = {};

      allProducts.forEach(product => {
        if (!selectedCategory || selectedCategory === 'All Categories' || 
            product.category.toLowerCase() === selectedCategory.toLowerCase()) {
          if (!vendorMap[product.vendorId]) {
            vendorMap[product.vendorId] = {
              id: product.vendorId,
              name: product.vendorName,
              category: product.category,
              products: []
            };
          }
          vendorMap[product.vendorId].products.push(product);
        }
      });

      setVendors(Object.values(vendorMap));
    } catch (error) {
      setError('Failed to fetch vendors');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setSelectedCategory(newCategory);
    onCategorySelect(newCategory);
  };

  if (selectedVendor) {
    return (
      <VendorProducts 
        vendor={selectedVendor} 
        onBack={() => setSelectedVendor(null)} 
        onBackToMain={onBack}
      />
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading vendors...</div>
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
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Home
          </button>
          <div className="flex items-center space-x-4">
            <label className="text-gray-700 font-medium">Filter by Category:</label>
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* Vendor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {vendors.length > 0 ? (
            vendors.map((vendor) => (
              <div key={vendor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Vendor</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{vendor.name}</h3>
                <p className="text-gray-600 mb-2">{vendor.category}</p>
                <p className="text-sm text-gray-500 mb-4">{vendor.products.length} products available</p>
                <button
                  onClick={() => setSelectedVendor(vendor)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-colors w-full"
                >
                  Shop Items
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 text-lg mb-2">No vendors found</div>
              <p className="text-gray-500">
                {selectedCategory && selectedCategory !== 'All Categories' 
                  ? `No vendors available for ${selectedCategory}` 
                  : 'No vendors available'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorList;