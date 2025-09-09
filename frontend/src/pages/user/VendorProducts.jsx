import React, { useState } from 'react';

const VendorProducts = ({ vendor, onBack, onBackToMain }) => {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product._id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product._id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        vendorId: product.vendorId,
        vendorName: product.vendorName,
        quantity: 1
      }]);
    }

    // Store in localStorage for cart persistence
    const existingCart = JSON.parse(localStorage.getItem('userCart') || '[]');
    const existingCartItem = existingCart.find(item => item.id === product._id);
    
    if (existingCartItem) {
      const updatedCart = existingCart.map(item => 
        item.id === product._id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      localStorage.setItem('userCart', JSON.stringify(updatedCart));
    } else {
      const newCartItem = {
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        vendorId: product.vendorId,
        vendorName: product.vendorName,
        quantity: 1
      };
      localStorage.setItem('userCart', JSON.stringify([...existingCart, newCartItem]));
    }

    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button
            onClick={onBack}
            className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded transition-colors"
          >
            Back to Vendors
          </button>
          <h1 className="text-lg font-semibold text-gray-800">{vendor.name} - Products</h1>
          <button
            onClick={onBackToMain}
            className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded transition-colors"
          >
            Home
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-4">
            {message}
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {vendor.products.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="aspect-square bg-gray-100">
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800 mb-2">{product.name}</h3>
                <p className="text-lg font-semibold text-gray-900 mb-3">Rs. {product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {vendor.products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">No products available</div>
            <p className="text-gray-500">This vendor hasn't added any products yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorProducts;