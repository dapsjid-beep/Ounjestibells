
import { useState } from 'react';
import Button from '../../../components/base/Button';
import { useCartContext } from '../../../contexts/CartContext';

interface OrderModalProps {
  item: any;
  onClose: () => void;
}

const spiceLevels = [
  { value: 'Normal', label: 'Normal', icon: 'ri-restaurant-line', color: 'text-blue-600 bg-blue-100' },
  { value: 'Low', label: 'Low', icon: 'ri-fire-line', color: 'text-green-600 bg-green-100' },
  { value: 'Medium', label: 'Medium', icon: 'ri-fire-fill', color: 'text-orange-600 bg-orange-100' },
  { value: 'Hot', label: 'Hot', icon: 'ri-fire-fill', color: 'text-red-600 bg-red-100' },
  { value: 'Extra Hot', label: 'Extra Hot', icon: 'ri-fire-fill', color: 'text-red-700 bg-red-200' }
];

export default function OrderModal({ item, onClose }: OrderModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState(item.defaultSpiceLevel || 'Normal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addToCart } = useCartContext();

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const calculateTotal = () => {
    const basePrice = parseFloat(item.price.replace('$', ''));
    return (basePrice * quantity).toFixed(2);
  };

  const handleAddToCart = async () => {
    setIsSubmitting(true);
    
    try {
      // Add selected spice level to item
      const itemWithSpice = {
        ...item,
        selectedSpiceLevel: item.hasSpiceOptions ? selectedSpiceLevel : undefined
      };
      
      // Add item to cart
      addToCart(itemWithSpice, quantity);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSubmitted(true);
      
      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 md:h-64 object-cover object-top rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
          {item.hasSpiceOptions && (
            <div className="absolute bottom-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              <i className="ri-fire-fill mr-1"></i>
              Customizable Spice
            </div>
          )}
        </div>

        <div className="p-6">
          {!isSubmitted ? (
            <>
              {/* Item Details */}
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{item.name}</h2>
                <p className="text-gray-600 mb-4">{item.description}</p>
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="text-2xl font-bold text-orange-600">{item.price}</span>
                  {item.rating && (
                    <div className="flex items-center text-yellow-500">
                      <i className="ri-star-fill"></i>
                      <span className="text-gray-700 ml-1 font-medium">{item.rating}</span>
                    </div>
                  )}
                  {item.cookTime && (
                    <div className="flex items-center text-gray-500">
                      <i className="ri-time-line mr-1"></i>
                      <span className="text-sm">{item.cookTime}</span>
                    </div>
                  )}
                </div>

                {/* Dietary Info */}
                {item.dietary && item.dietary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.dietary.map((diet: string, index: number) => (
                      <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        {diet}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Spice Level Selection - Only show if item has spice options */}
              {item.hasSpiceOptions && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <i className="ri-fire-line mr-2 text-orange-600"></i>
                    Choose Your Spice Level:
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {spiceLevels.map((spice) => (
                      <button
                        key={spice.value}
                        onClick={() => setSelectedSpiceLevel(spice.value)}
                        className={`p-3 rounded-lg border-2 transition-all text-center ${
                          selectedSpiceLevel === spice.value
                            ? 'border-orange-600 bg-orange-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full mb-2 ${spice.color}`}>
                          <i className={spice.icon}></i>
                        </div>
                        <div className="text-sm font-medium text-gray-900">{spice.label}</div>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Default: {item.defaultSpiceLevel} • You can customize the spice level to your preference
                  </p>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                <span className="font-semibold text-gray-900">Quantity:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 rounded-full border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                  >
                    <i className="ri-subtract-line"></i>
                  </button>
                  <span className="text-xl font-bold text-gray-900 min-w-[2rem] text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    className="w-10 h-10 rounded-full border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                  >
                    <i className="ri-add-line"></i>
                  </button>
                </div>
              </div>

              {/* Total and Add to Cart */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-orange-600">${calculateTotal()}</span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddToCart}
                    disabled={isSubmitting}
                    className="flex-1 min-w-0"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <i className="ri-loader-4-line animate-spin mr-2"></i>
                        <span className="truncate">Adding...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <i className="ri-shopping-cart-line mr-2 flex-shrink-0"></i>
                        <span className="truncate">Add to Cart</span>
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-check-circle-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Added to Cart!</h3>
              <p className="text-gray-600 mb-4">
                {quantity}x {item.name}
                {item.hasSpiceOptions && selectedSpiceLevel && (
                  <span className="text-orange-600"> ({selectedSpiceLevel} spice)</span>
                )}
                {' '}has been added to your cart.
              </p>
              <p className="text-sm text-gray-500">This window will close automatically...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
