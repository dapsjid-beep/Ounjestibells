
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card',
    specialInstructions: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderTotal] = useState(89.97);

  // Check for payment success/cancel status
  const paymentStatus = searchParams.get('payment');
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (paymentStatus === 'success' && sessionId) {
      // Payment was successful, show success message
      console.log('Payment successful! Session ID:', sessionId);
    } else if (paymentStatus === 'canceled') {
      // Payment was canceled
      console.log('Payment was canceled');
    }
  }, [paymentStatus, sessionId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleStripePayment = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      const response = await fetch('https://mxxpeigeidmfpcxdeura.supabase.co/functions/v1/create-stripe-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: orderTotal,
          currency: 'USD',
          customerEmail: formData.email,
          customerName: formData.name,
          orderItems: 'Chef Titi Restaurant Order',
          deliveryAddress: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
          specialInstructions: formData.specialInstructions
        })
      });

      const result = await response.json();

      if (result.success && result.checkoutUrl) {
        // Redirect to Stripe Checkout
        window.location.href = result.checkoutUrl;
      } else {
        throw new Error(result.error || 'Payment setup failed');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment setup failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayPalPayment = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      const response = await fetch('https://mxxpeigeidmfpcxdeura.supabase.co/functions/v1/create-paypal-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: orderTotal,
          currency: 'USD',
          customerEmail: formData.email,
          customerName: formData.name,
          orderItems: 'Chef Titi Restaurant Order',
          deliveryAddress: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
          specialInstructions: formData.specialInstructions
        })
      });

      const result = await response.json();

      if (result.success && result.approvalUrl) {
        // Redirect to PayPal
        window.location.href = result.approvalUrl;
      } else {
        throw new Error(result.error || 'PayPal setup failed');
      }
    } catch (error) {
      console.error('PayPal error:', error);
      alert('PayPal setup failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCashAppPayment = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      // For CashApp, we'll show instructions for manual payment
      alert(`Please send $${orderTotal} to our CashApp: $Tbellskitchen\n\nInclude your order reference: ORDER-${Date.now()}\n\nAfter payment, we'll confirm your order via SMS.`);
      
      // Simulate order confirmation - redirect after user clicks OK on alert
      const sessionId = 'cashapp_' + Date.now();
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('payment', 'success');
      currentUrl.searchParams.set('session_id', sessionId);
      window.location.href = currentUrl.toString();
    } catch (error) {
      console.error('CashApp payment error:', error);
      alert('CashApp payment setup failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleZellePayment = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      // For Zelle, we'll show instructions for manual payment
      alert(`Please send $${orderTotal} via Zelle to: cheftiti@restaurant.com\n\nInclude your order reference: ORDER-${Date.now()}\n\nAfter payment, we'll confirm your order via SMS.`);
      
      // Simulate order confirmation
      setTimeout(() => {
        window.location.href = '/checkout?payment=success&session_id=zelle_' + Date.now();
      }, 2000);
    } catch (error) {
      console.error('Zelle payment error:', error);
      alert('Zelle payment setup failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.paymentMethod === 'card') {
      await handleStripePayment();
    } else if (formData.paymentMethod === 'paypal') {
      await handlePayPalPayment();
    } else if (formData.paymentMethod === 'cashapp') {
      await handleCashAppPayment();
    }
  };

  // Show success page if payment was successful
  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-white">
        <div className="pt-20 pb-16">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-check-line text-2xl text-green-600"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
              <p className="text-lg text-gray-600 mb-6">
                Thank you for your order! Your payment has been processed successfully.
              </p>
              <div className="bg-white rounded-lg p-6 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-2">Order Details</h3>
                <p className="text-gray-600">Order Total: ${orderTotal}</p>
                <p className="text-gray-600">Payment Method: {sessionId?.includes('cashapp') ? 'CashApp' : 'Credit Card'}</p>
                <p className="text-gray-600">Session ID: {sessionId}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">What's Next?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className="ri-restaurant-line text-xl text-blue-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Preparation</h3>
                  <p className="text-sm text-gray-600">Our chefs will start preparing your order immediately</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className="ri-truck-line text-xl text-orange-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Delivery</h3>
                  <p className="text-sm text-gray-600">Your order will be delivered within 30-45 minutes</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className="ri-notification-line text-xl text-green-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Updates</h3>
                  <p className="text-sm text-gray-600">You'll receive SMS updates about your order status</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={() => navigate('/')}
                className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show canceled message if payment was canceled
  if (paymentStatus === 'canceled') {
    return (
      <div className="min-h-screen bg-white">
        <div className="pt-20 pb-16">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 mb-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-close-line text-2xl text-yellow-600"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Canceled</h1>
              <p className="text-lg text-gray-600 mb-6">
                Your payment was canceled. No charges were made to your card.
              </p>
              <button
                onClick={() => window.location.href = '/checkout'}
                className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Delivery Information</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-7 mb-2">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    required
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Instructions
                  </label>
                  <textarea
                    name="specialInstructions"
                    value={formData.specialInstructions}
                    onChange={handleInputChange}
                    rows={3}
                    maxLength={500}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    placeholder="Any special delivery instructions..."
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.specialInstructions.length}/500 characters</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <i className="ri-bank-card-line text-xl text-blue-600 mr-3"></i>
                        <div>
                          <div className="font-medium">Credit Card</div>
                          <div className="text-sm text-gray-500">Secure payment via Stripe</div>
                        </div>
                      </div>
                    </label>
                    
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === 'paypal'}
                        onChange={handleInputChange}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <i className="ri-paypal-line text-xl text-blue-500 mr-3"></i>
                        <div>
                          <div className="font-medium">PayPal</div>
                          <div className="text-sm text-gray-500">Pay with your PayPal account</div>
                        </div>
                      </div>
                    </label>
                    
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cashapp"
                        checked={formData.paymentMethod === 'cashapp'}
                        onChange={handleInputChange}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <i className="ri-smartphone-line text-xl text-green-600 mr-3"></i>
                        <div>
                          <div className="font-medium">CashApp</div>
                          <div className="text-sm text-gray-500">Pay with CashApp mobile payment</div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Processing...
                    </span>
                  ) : formData.paymentMethod === 'card' ? (
                    'Pay with Credit Card'
                  ) : formData.paymentMethod === 'paypal' ? (
                    'Pay with PayPal'
                  ) : (
                    'Pay with CashApp'
                  )}
                </button>
              </form>
            </div>
            
            {/* Order Summary */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Grilled Salmon</span>
                  <span className="font-semibold">$28.99</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Beef Tenderloin</span>
                  <span className="font-semibold">$34.99</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Truffle Pasta</span>
                  <span className="font-semibold">$25.99</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                
                <div className="flex justify-between items-center py-2 text-lg font-bold">
                  <span>Total</span>
                  <span>${orderTotal}</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center text-blue-800">
                  <i className="ri-information-line mr-2"></i>
                  <span className="text-sm font-medium">Delivery Information</span>
                </div>
                <p className="text-sm text-blue-700 mt-1">
                  Estimated delivery time: 30-45 minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
