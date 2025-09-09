// ==================== src/pages/user/Cart.js (Updated with Light Colors) ====================
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Cart = ({ onBack, onRequestItem }) => {
  const [cartItems, setCartItems] = useState([]);
const navigate = useNavigate();
  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem('userCart') || '[]');
    setCartItems(cart);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(itemId);
      return;
    }

    const updatedCart = cartItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('userCart', JSON.stringify(updatedCart));
  };

  const removeItem = (itemId) => {
    const updatedCart = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedCart);
    localStorage.setItem('userCart', JSON.stringify(updatedCart));
  };

  const deleteAll = () => {
    setCartItems([]);
    localStorage.removeItem('userCart');
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

 const proceedToCheckout = () => {
  if (cartItems.length === 0) {
    alert('Your cart is empty');
    return;
  }
  navigate('/checkout');
};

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
          <button
            onClick={onRequestItem}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Request Item
          </button>
          <button
            onClick={onBack}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Shopping Cart Header */}
        <div className="bg-blue-100 text-gray-800 text-center py-4 mb-6 rounded-lg border border-blue-200">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
        </div>

        {cartItems.length > 0 ? (
          <>
            {/* Cart Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
              <div className="grid grid-cols-6 gap-4 p-4 bg-blue-50 text-gray-700 font-semibold border-b border-blue-100">
                <div className="text-center">Image</div>
                <div className="text-center">Name</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-center">Total Price</div>
                <div className="text-center">Action</div>
              </div>

              {cartItems.map((item) => (
                <div key={item.id} className="grid grid-cols-6 gap-4 p-4 border-b border-gray-100 items-center hover:bg-gray-50">
                  <div className="flex justify-center">
                    {item.image ? (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded border border-gray-300"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-gray-500 text-xs border border-gray-300">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 text-gray-800 p-3 rounded font-medium border border-blue-200">{item.name}</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 text-gray-800 p-3 rounded font-medium border border-green-200">{item.price}/-</div>
                  </div>
                  <div className="text-center">
                    <select
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="bg-yellow-100 text-gray-800 p-3 rounded border border-yellow-200 text-center font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  <div className="text-center">
                    <div className="bg-purple-100 text-gray-800 p-3 rounded font-medium border border-purple-200">{item.price * item.quantity}/-</div>
                  </div>
                  <div className="text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-3 rounded font-medium transition-colors border border-red-200"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total and Actions */}
            <div className="flex justify-between items-center mb-6">
              <div className="bg-green-100 text-gray-800 px-8 py-4 rounded-lg text-xl font-semibold border border-green-200">
                Grand Total {getTotalAmount()}/-
              </div>
              <button
                onClick={deleteAll}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors border border-gray-300"
              >
                Delete All
              </button>
            </div>

            {/* Proceed to Checkout */}
            <div className="text-center">
              <button
                onClick={proceedToCheckout}
                className="bg-blue-100 hover:bg-blue-200 text-gray-800 px-12 py-4 rounded-lg font-medium transition-colors text-lg border border-blue-200"
              >
                Proceed to CheckOut
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-gray-400 text-lg mb-2">Your cart is empty</div>
            <p className="text-gray-500 mb-4">Add some products to get started</p>
            <button
              onClick={onBack}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;