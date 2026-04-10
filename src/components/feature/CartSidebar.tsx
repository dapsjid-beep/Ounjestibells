
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../../contexts/CartContext';
import Button from '../base/Button';

export default function CartSidebar() {
  const navigate = useNavigate();
  const { 
    cartItems, 
    isCartOpen, 
    closeCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal 
  } = useCartContext();

  if (!isCartOpen) return null;

  const handleQuantityChange = (id: number, spiceLevel: string | undefined, change: number) => {
    const item = cartItems.find(item => item.id === id && item.selectedSpiceLevel === spiceLevel);
    if (item) {
      const newQuantity = item.quantity + change;
      updateQuantity(id, spiceLevel, newQuantity);
    }
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={closeCart}
      ></div>

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex flex-col h-full">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="text-center">
                <i className="ri-shopping-cart-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-4">Add some delicious items to get started!</p>
                <Button onClick={closeCart} className="bg-orange-600 hover:bg-orange-700 cursor-pointer">
                  Continue Shopping
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cartItems.map((item, index) => (
                  <div key={`${item.id}-${item.selectedSpiceLevel}-${index}`} className="flex gap-3 bg-gray-50 rounded-lg p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover object-top rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1 truncate">{item.name}</h4>
                      <p className="text-xs text-gray-600 mb-2">{item.price}</p>
                      {item.selectedSpiceLevel && (
                        <div className="flex items-center mb-2">
                          <i className="ri-fire-fill text-xs text-orange-500 mr-1"></i>
                          <span className="text-xs text-gray-600">{item.selectedSpiceLevel}</span>
                        </div>
                      )}
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.selectedSpiceLevel, -1)}
                            className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <i className="ri-subtract-line text-xs"></i>
                          </button>
                          <span className="text-sm font-medium text-gray-900 min-w-[1.5rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.selectedSpiceLevel, 1)}
                            className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <i className="ri-add-line text-xs"></i>
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedSpiceLevel)}
                          className="text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <i className="ri-delete-bin-line text-sm"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Footer */}
              <div className="border-t border-gray-200 p-4 space-y-4">
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total:</span>
                  <span className="text-xl font-bold text-orange-600">
                    ${getCartTotal().toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button 
                    onClick={handleCheckout}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-secure-payment-line mr-2"></i>
                    Proceed to Checkout
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={clearCart}
                    className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-delete-bin-line mr-2"></i>
                    Clear Cart
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
