
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../base/Button';
import { useCartContext } from '../../contexts/CartContext';

// Menu items data for dropdown
const menuItems = [
  // Appetizers
  { id: 1, name: 'Nigerian Suya Platter', category: 'Appetizers', price: '$16.99' },
  { id: 2, name: 'Peppered Gizzard', category: 'Appetizers', price: '$14.99' },
  { id: 3, name: 'Plantain Chips with Pepper Sauce', category: 'Appetizers', price: '$12.99' },
  { id: 4, name: 'Meat Pie', category: 'Appetizers', price: '$8.99' },
  { id: 5, name: 'Spring Rolls', category: 'Appetizers', price: '$11.99' },
  { id: 6, name: 'Chicken Wings Buffalo Style', category: 'Appetizers', price: '$19.99' },

  // Main Dishes
  { id: 21, name: 'Pounded Yam with Egusi Soup', category: 'Main Dishes', price: '$22.99' },
  { id: 22, name: 'Fufu with Ogbono Soup', category: 'Main Dishes', price: '$21.99' },
  { id: 23, name: 'Amala with Ewedu and Gbegiri', category: 'Main Dishes', price: '$20.99' },
  { id: 24, name: 'Eba with Afang Soup', category: 'Main Dishes', price: '$19.99' },
  { id: 25, name: 'Semolina with Bitter Leaf Soup', category: 'Main Dishes', price: '$21.99' },
  { id: 26, name: 'Wheat with Oha Soup', category: 'Main Dishes', price: '$23.99' },
  { id: 27, name: 'Tuwo Masara with Miyan Kuka', category: 'Main Dishes', price: '$20.99' },
  { id: 28, name: 'Starch with Banga Soup', category: 'Main Dishes', price: '$22.99' },

  // Rice & Grains
  { id: 20, name: 'Jollof Rice with Grilled Chicken', category: 'Rice & Grains', price: '$18.99' },
  { id: 29, name: 'Fried Rice Nigerian Style', category: 'Rice & Grains', price: '$16.99' },
  { id: 40, name: 'Coconut Rice with Plantains', category: 'Rice & Grains', price: '$17.99' },
  { id: 41, name: 'Ofada Rice with Ayamase Sauce', category: 'Rice & Grains', price: '$19.99' },
  { id: 42, name: 'Tuwo Shinkafa', category: 'Rice & Grains', price: '$15.99' },
  { id: 43, name: 'Masa (Rice Cakes)', category: 'Rice & Grains', price: '$12.99' },
  { id: 44, name: 'Basmati Rice Pilaf', category: 'Rice & Grains', price: '$14.99' },
  { id: 45, name: 'Quinoa Salad Bowl', category: 'Rice & Grains', price: '$16.99' },

  // Intercontinental
  { id: 30, name: 'Beef Steak with Mushroom Sauce', category: 'Intercontinental', price: '$32.99' },
  { id: 31, name: 'Grilled Salmon with Lemon Butter', category: 'Intercontinental', price: '$28.99' },
  { id: 32, name: 'Chicken Alfredo', category: 'Intercontinental', price: '$24.99' },
  { id: 33, name: 'Fish and Chips', category: 'Intercontinental', price: '$21.99' },
  { id: 34, name: 'Caesar Salad with Grilled Shrimp', category: 'Intercontinental', price: '$22.99' },
  { id: 35, name: 'Lamb Chops with Mint Sauce', category: 'Intercontinental', price: '$29.99' },

  // Grilled
  { id: 60, name: 'Grilled Tilapia Fish', category: 'Grilled', price: '$24.99' },
  { id: 61, name: 'Grilled Chicken Nigerian Style', category: 'Grilled', price: '$22.99' },
  { id: 62, name: 'Grilled Beef Kebab (Tsire)', category: 'Grilled', price: '$18.99' },
  { id: 63, name: 'Grilled Prawns with Garlic', category: 'Grilled', price: '$26.99' },
  { id: 64, name: 'Mixed Grill Platter', category: 'Grilled', price: '$34.99' },
  { id: 65, name: 'Grilled Lamb Chops', category: 'Grilled', price: '$29.99' },
  { id: 66, name: 'Grilled Catfish', category: 'Grilled', price: '$23.99' },

  // Soups
  { id: 80, name: 'Pepper Soup with Catfish', category: 'Soups', price: '$19.99' },
  { id: 81, name: 'Ogbono Soup with Fufu', category: 'Soups', price: '$21.99' },
  { id: 82, name: 'Afang Soup with Pounded Yam', category: 'Soups', price: '$23.99' },
  { id: 83, name: 'Bitter Leaf Soup', category: 'Soups', price: '$22.99' },
  { id: 84, name: 'Oha Soup', category: 'Soups', price: '$24.99' },
  { id: 85, name: 'Nsala Soup (White Soup)', category: 'Soups', price: '$25.99' },
  { id: 86, name: 'Ewedu Soup', category: 'Soups', price: '$18.99' },
  { id: 87, name: 'Gbegiri Soup', category: 'Soups', price: '$20.99' },
  { id: 88, name: 'Obe Ata (Yoruba Pepper Stew)', category: 'Soups', price: '$19.99' },
  { id: 89, name: 'Obe Efo Riro', category: 'Soups', price: '$21.99' },
  { id: 90, name: 'Obe Eja Tutu (Fresh Fish Stew)', category: 'Soups', price: '$24.99' },
  { id: 91, name: 'Obe Ila (Okra Soup Yoruba Style)', category: 'Soups', price: '$20.99' },
  { id: 92, name: 'Obe Ewuro (Bitter Leaf Yoruba Style)', category: 'Soups', price: '$22.99' },
  { id: 93, name: 'Obe Kuka (Baobab Leaf Soup)', category: 'Soups', price: '$23.99' },

  // Desserts
  { id: 100, name: 'Puff Puff', category: 'Desserts', price: '$12.99' },
  { id: 101, name: 'Chin Chin', category: 'Desserts', price: '$10.99' },
  { id: 102, name: 'Chocolate Cake', category: 'Desserts', price: '$15.99' },
  { id: 103, name: 'Boli (Roasted Plantain)', category: 'Desserts', price: '$9.99' },
  { id: 104, name: 'Akara Balls', category: 'Desserts', price: '$11.99' },
  { id: 105, name: 'Ice Cream Sundae', category: 'Desserts', price: '$13.99' },

  // Beverages
  { id: 120, name: 'Zobo Drink', category: 'Beverages', price: '$8.99' },
  { id: 121, name: 'Chapman Cocktail', category: 'Beverages', price: '$12.99' }
];

// Group items by category
const groupedMenuItems = menuItems.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = [];
  }
  acc[item.category].push(item);
  return acc;
}, {} as Record<string, typeof menuItems>);

// Define category order
const categoryOrder = [
  'Appetizers',
  'Main Dishes',
  'Rice & Grains',
  'Intercontinental',
  'Grilled',
  'Soups',
  'Desserts',
  'Beverages'
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [showAllItemsDropdown, setShowAllItemsDropdown] = useState(false);
  const [showRewardsDropdown, setShowRewardsDropdown] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [showHowItWorksModal, setShowHowItWorksModal] = useState(false);
  const [showLostCardModal, setShowLostCardModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Add missing state variables
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [joinForm, setJoinForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    birthday: '',
    acceptTerms: false,
    emailMarketing: false,
    smsNotifications: false
  });
  const [welcomeMessage, setWelcomeMessage] = useState<{
    name: string;
    userId: string;
    email: string;
  } | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { getCartItemsCount, openCart } = useCartContext();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu', hasDropdown: true },
    { name: 'OunjeTBells Rewards', href: '#', hasRewardsDropdown: true },
    { name: 'About', href: '/about' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleMenuItemClick = (itemId: number) => {
    // Navigate to menu page and scroll to specific item
    navigate('/menu');
    // Small delay to ensure page loads before scrolling
    setTimeout(() => {
      const element = document.querySelector(`[data-item-id="${itemId}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Add highlight effect
        element.classList.add('ring-4', 'ring-orange-300', 'ring-opacity-75');
        setTimeout(() => {
          element.classList.remove('ring-4', 'ring-orange-300', 'ring-opacity-75');
        }, 2000);
      }
    }, 100);
    setShowMenuDropdown(false);
    setShowAllItemsDropdown(false);
  };

  const handleCategoryClick = (category: string) => {
    navigate('/menu');
    // Small delay to ensure page loads before scrolling
    setTimeout(() => {
      // Find first item in category and scroll to it
      const categoryItems = groupedMenuItems[category];
      if (categoryItems && categoryItems.length > 0) {
        const element = document.querySelector(`[data-item-id="${categoryItems[0].id}"]`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 100);
    setShowMenuDropdown(false);
    setShowAllItemsDropdown(false);
  };

  const handleMouseLeaveDropdown = () => {
    // Increased delay to allow mouse movement to dropdown
    setTimeout(() => {
      setShowMenuDropdown(false);
      setShowAllItemsDropdown(false);
    }, 300);
  };

  const handleMouseLeaveRewardsDropdown = () => {
    // Increased delay to allow mouse movement to dropdown
    setTimeout(() => {
      setShowRewardsDropdown(false);
    }, 300);
  };

  // Handle rewards dropdown actions
  const handleJoinRewards = () => {
    setShowRewardsModal(true);
    setShowRewardsDropdown(false);
    setIsMenuOpen(false);
  };

  const handleHowItWorks = () => {
    setShowHowItWorksModal(true);
    setShowRewardsDropdown(false);
    setIsMenuOpen(false);
  };

  const handleLostCard = () => {
    setShowLostCardModal(true);
    setShowRewardsDropdown(false);
    setIsMenuOpen(false);
  };

  const handleLogin = () => {
    setShowLoginModal(true);
    setShowRewardsDropdown(false);
    setIsMenuOpen(false);
  };

  // New join form submission handler
  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!joinForm.firstName || !joinForm.lastName || !joinForm.email || !joinForm.phone || !joinForm.password) {
      alert('Please fill in all required fields');
      return;
    }

    if (joinForm.password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    if (joinForm.password !== joinForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!joinForm.acceptTerms) {
      alert('Please accept the Terms & Conditions to continue');
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Generate unique User ID
      const timestamp = Date.now().toString().slice(-6);
      const randomLetters = Math.random().toString(36).substring(2, 5).toUpperCase();
      const userId = `OTB${timestamp}${randomLetters}`;

      console.log('Sending welcome email request...');

      // Send welcome email via Supabase Edge Function
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/send-welcome-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          firstName: joinForm.firstName,
          lastName: joinForm.lastName,
          email: joinForm.email,
          phone: joinForm.phone,
          birthday: joinForm.birthday,
          userId: userId,
          emailMarketing: joinForm.emailMarketing,
          smsNotifications: joinForm.smsNotifications
        }),
      });

      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response result:', result);

      if (response.ok && result.success) {
        // Success - show welcome message
        setWelcomeMessage({
          name: joinForm.firstName,
          userId: userId,
          email: joinForm.email
        });
        
        // Reset form
        setJoinForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
          birthday: '',
          acceptTerms: false,
          emailMarketing: false,
          smsNotifications: false
        });
        
        console.log('Account created successfully and email sent:', result);
        alert(`Success! Welcome email sent to ${joinForm.email}. Check your inbox for your User ID: ${userId}`);
      } else {
        // Handle different error cases
        if (result.message && result.message.includes('email requires Resend API key')) {
          alert(`Account created successfully! Your User ID is: ${userId}\n\nNote: Email service is not configured yet. Please save your User ID for future reference.`);
          setWelcomeMessage({
            name: joinForm.firstName,
            userId: userId,
            email: joinForm.email
          });
        } else {
          console.error('Email sending failed:', result);
          alert(`Account created with User ID: ${userId}\n\nHowever, the welcome email could not be sent. Error: ${result.error || result.message || 'Unknown error'}\n\nPlease contact support if you need assistance.`);
          setShowRewardsModal(false);
        }
      }
    } catch (error) {
      console.error('Error creating account:', error);
      alert('There was an error creating your account. Please check your internet connection and try again, or contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <i className="ri-fire-fill text-white text-xl"></i>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                  <i className="ri-restaurant-line text-orange-800 text-xs"></i>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-orange-600 leading-tight" style={{ fontFamily: '"Pacifico", serif' }}>
                  Ọ̀unjẹ́ TBells
                </span>
                <span className="text-xs text-gray-500 font-medium -mt-1">African Cuisine</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative">
                  {item.hasDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setShowMenuDropdown(true)}
                      onMouseLeave={handleMouseLeaveDropdown}
                    >
                      <Link
                        to={item.href}
                        className={`px-3 py-2 text-xl font-bold transition-colors flex items-center cursor-pointer ${
                          isActive(item.href)
                            ? 'text-orange-600 border-b-2 border-orange-600'
                            : 'text-gray-700 hover:text-orange-600'
                        }`}
                      >
                        {item.name}
                        <i className="ri-arrow-down-s-line ml-1"></i>
                      </Link>

                      {/* Menu Dropdown */}
                      {showMenuDropdown && (
                        <div
                          className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                          onMouseEnter={() => setShowMenuDropdown(true)}
                          onMouseLeave={handleMouseLeaveDropdown}
                        >
                          <Link
                            to="/menu"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                            <i className="ri-restaurant-line mr-2"></i>
                            View Full Menu
                          </Link>
                          <div
                            className="relative"
                            onMouseEnter={() => setShowAllItemsDropdown(true)}
                            onMouseLeave={() => setShowAllItemsDropdown(false)}
                          >
                            <div className="px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer flex items-center justify-between">
                              <span>
                                <i className="ri-list-unordered mr-2"></i>
                                All Items
                              </span>
                              <i className="ri-arrow-right-s-line"></i>
                            </div>

                            {/* Second Level Dropdown - All Items by Category */}
                            {showAllItemsDropdown && (
                              <div
                                className="absolute top-0 left-full ml-1 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-96 overflow-y-auto"
                                onMouseEnter={() => setShowAllItemsDropdown(true)}
                                onMouseLeave={() => {
                                  setTimeout(() => {
                                    setShowAllItemsDropdown(false);
                                  }, 300);
                                }}
                              >
                                <div className="p-4">
                                  <h3 className="text-lg font-bold text-orange-600 mb-3 border-b border-gray-200 pb-2">
                                    <i className="ri-restaurant-2-line mr-2"></i>
                                    Our Menu Items
                                  </h3>

                                  {categoryOrder.map((category) => {
                                    const items = groupedMenuItems[category];
                                    if (!items || items.length === 0) return null;

                                    return (
                                      <div key={category} className="mb-4">
                                        <button
                                          onClick={() => handleCategoryClick(category)}
                                          className="w-full text-left font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide hover:text-orange-600 transition-colors cursor-pointer flex items-center"
                                        >
                                          <i className={`mr-2 ${
                                            category === 'Appetizers' ? 'ri-bowl-line' :
                                            category === 'Main Dishes' ? 'ri-restaurant-2-line' :
                                            category === 'Rice & Grains' ? 'ri-seedling-line' :
                                            category === 'Intercontinental' ? 'ri-earth-line' :
                                            category === 'Grilled' ? 'ri-fire-line' :
                                            category === 'Soups' ? 'ri-cup-line' :
                                            category === 'Desserts' ? 'ri-cake-3-line' :
                                            category === 'Beverages' ? 'ri-glass-line' : 'ri-restaurant-line'
                                          }`}></i>
                                          {category}
                                        </button>
                                        <div className="space-y-1 ml-4">
                                          {items.map((menuItem) => (
                                            <button
                                              key={menuItem.id}
                                              onClick={() => handleMenuItemClick(menuItem.id)}
                                              className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 rounded-md transition-colors cursor-pointer flex items-center justify-between group"
                                            >
                                              <span className="truncate pr-2">{menuItem.name}</span>
                                              <span className="text-orange-600 font-medium text-xs group-hover:text-orange-700">
                                                {menuItem.price}
                                              </span>
                                            </button>
                                          ))}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : item.hasRewardsDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setShowRewardsDropdown(true)}
                      onMouseLeave={handleMouseLeaveRewardsDropdown}
                    >
                      <button
                        className="px-3 py-2 text-xl font-bold transition-colors flex items-center cursor-pointer text-gray-700 hover:text-orange-600"
                      >
                        {item.name}
                        <i className="ri-arrow-down-s-line ml-1"></i>
                      </button>

                      {/* Rewards Dropdown */}
                      {showRewardsDropdown && (
                        <div
                          className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                          onMouseEnter={() => setShowRewardsDropdown(true)}
                          onMouseLeave={handleMouseLeaveRewardsDropdown}
                        >
                          <button
                            onClick={handleJoinRewards}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                            <i className="ri-star-line mr-2"></i>
                            Join
                          </button>
                          <button
                            onClick={handleHowItWorks}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                            <i className="ri-question-line mr-2"></i>
                            How it Works
                          </button>
                          <button
                            onClick={handleLostCard}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                            <i className="ri-bank-card-line mr-2"></i>
                            Lost Card
                          </button>
                          <div className="border-t border-gray-200 my-1"></div>
                          <button
                            onClick={handleLogin}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
                          >
                            <i className="ri-login-box-line mr-2"></i>
                            Login
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`px-3 py-2 text-xl font-bold transition-colors cursor-pointer inline-block ${
                        isActive(item.href)
                          ? 'text-orange-600 border-b-2 border-orange-600'
                          : 'text-gray-700 hover:text-orange-600'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Cart Button */}
              <button
                onClick={openCart}
                className="relative p-2 text-gray-700 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <i className="ri-shopping-cart-line text-xl"></i>
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-700 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.hasRewardsDropdown ? (
                      <div className="space-y-1">
                        <div className="px-3 py-2 text-lg font-bold text-gray-700">
                          {item.name}
                        </div>
                        <button
                          onClick={handleJoinRewards}
                          className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <i className="ri-star-line mr-2"></i>
                          Join
                        </button>
                        <button
                          onClick={handleHowItWorks}
                          className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <i className="ri-question-line mr-2"></i>
                          How it Works
                        </button>
                        <button
                          onClick={handleLostCard}
                          className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <i className="ri-bank-card-line mr-2"></i>
                          Lost Card
                        </button>
                        <button
                          onClick={handleLogin}
                          className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <i className="ri-login-box-line mr-2"></i>
                          Login
                        </button>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`px-3 py-2 text-lg font-bold transition-colors cursor-pointer ${
                          isActive(item.href)
                            ? 'text-orange-600 bg-orange-50'
                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Join Rewards Modal */}
      {showRewardsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            {!welcomeMessage ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-star-fill text-white text-2xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Join OunjeTBells Rewards</h3>
                  <p className="text-gray-600">Create your account and start earning points with every order!</p>
                </div>

                <form onSubmit={handleJoinSubmit} className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={joinForm.firstName}
                        onChange={(e) => setJoinForm(prev => ({ ...prev, firstName: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={joinForm.lastName}
                        onChange={(e) => setJoinForm(prev => ({ ...prev, lastName: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={joinForm.email}
                      onChange={(e) => setJoinForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={joinForm.phone}
                      onChange={(e) => setJoinForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Create Password *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={joinForm.password}
                      onChange={(e) => setJoinForm(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                      placeholder="Create a secure password (min 6 characters)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={joinForm.confirmPassword}
                      onChange={(e) => setJoinForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                      placeholder="Confirm your password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth (Optional)
                    </label>
                    <input
                      type="date"
                      value={joinForm.birthday}
                      onChange={(e) => setJoinForm(prev => ({ ...prev, birthday: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">For birthday rewards and special offers</p>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-start space-x-3">
                      <input 
                        type="checkbox" 
                        required 
                        checked={joinForm.acceptTerms}
                        onChange={(e) => setJoinForm(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                        className="mt-1" 
                      />
                      <span className="text-sm text-gray-600">
                        I agree to the <button type="button" className="text-orange-600 hover:text-orange-700 underline cursor-pointer">Terms & Conditions</button> and <button type="button" className="text-orange-600 hover:text-orange-700 underline cursor-pointer">Privacy Policy</button> *
                      </span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input 
                        type="checkbox" 
                        checked={joinForm.emailMarketing}
                        onChange={(e) => setJoinForm(prev => ({ ...prev, emailMarketing: e.target.checked }))}
                        className="mt-1" 
                      />
                      <span className="text-sm text-gray-600">
                        I want to receive promotional emails and special offers
                      </span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input 
                        type="checkbox" 
                        checked={joinForm.smsNotifications}
                        onChange={(e) => setJoinForm(prev => ({ ...prev, smsNotifications: e.target.checked }))}
                        className="mt-1" 
                      />
                      <span className="text-sm text-gray-600">
                        I want to receive SMS notifications about my orders and rewards
                      </span>
                    </label>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="bg-orange-50 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-800 mb-2">What You'll Get:</h4>
                      <ul className="text-sm text-orange-700 space-y-1">
                        <li>• Earn 1 point per $1 spent</li>
                        <li>• Free meal at 100 points ($10 value)</li>
                        <li>• Double points on your birthday month</li>
                        <li>• Exclusive member-only offers</li>
                        <li>• Early access to new menu items</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      type="button"
                      onClick={() => setShowRewardsModal(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </div>
                </form>

                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <button 
                      onClick={() => {
                        setShowRewardsModal(false);
                        setShowLoginModal(true);
                      }}
                      className="text-orange-600 hover:text-orange-700 font-medium cursor-pointer"
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-circle-line text-3xl text-green-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome to OunjeTBells Rewards!</h3>
                <p className="text-gray-600 mb-4">
                  Hi {welcomeMessage.name}! Your account has been created successfully.
                </p>
                <div className="bg-orange-50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-orange-800 mb-2">Your Account Details:</h4>
                  <div className="text-sm text-orange-700 space-y-1">
                    <p><strong>User ID:</strong> {welcomeMessage.userId}</p>
                    <p><strong>Email:</strong> {welcomeMessage.email}</p>
                    <p><strong>Status:</strong> Active Member</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  A welcome email with your account details has been sent to {welcomeMessage.email}.
                </p>
                <Button
                  onClick={() => {
                    setWelcomeMessage(null);
                    setShowRewardsModal(false);
                  }}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  Start Earning Points!
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* How it Works Modal */}
      {showHowItWorksModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-question-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">How OunjeTBells Rewards Works</h3>
              <p className="text-gray-600">Simple steps to earn and redeem rewards</p>
            </div>

            <div className="space-y-6 mb-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Sign Up & Get Your Card</h4>
                  <p className="text-gray-600">Join our rewards program and receive your digital rewards card instantly. Physical cards available in-store.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Earn Points</h4>
                  <p className="text-gray-600">Earn 1 point for every $1 spent on food and beverages. Points are automatically added to your account.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Redeem Rewards</h4>
                  <p className="text-gray-600">Once you reach 100 points, redeem them for a free meal worth up to $10. More rewards available at higher point levels.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Track Your Progress</h4>
                  <p className="text-gray-600">Check your points balance and rewards history through our website or mobile app using your account.</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-orange-800 mb-2">Bonus Features:</h4>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>• Birthday month: Double points on all purchases</li>
                <li>• Referral bonus: 50 points for each friend you refer</li>
                <li>• Social media sharing: 10 points per post</li>
                <li>• Review rewards: 25 points for verified reviews</li>
              </ul>
            </div>

            <Button
              onClick={() => setShowHowItWorksModal(false)}
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              Got It!
            </Button>
          </div>
        </div>
      )}

      {/* Lost Card Modal */}
      {showLostCardModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-bank-card-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Lost Your Rewards Card?</h3>
              <p className="text-gray-600">Don't worry! We can help you recover it.</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">What You'll Need:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Phone number or email used for registration</li>
                  <li>• Full name on the account</li>
                  <li>• Last 4 digits of your card (if available)</li>
                </ul>
              </div>

              <div className="space-y-3">
                <button className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <i className="ri-phone-line text-orange-600 mr-3"></i>
                    <div>Call Customer Service</div>
                  </div>
                </button>

                <button className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <i className="ri-mail-line text-orange-600 mr-3"></i>
                    <div>Email Support Team</div>
                  </div>
                </button>

                <button className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <i className="ri-store-line text-orange-600 mr-3"></i>
                    <div>Visit Us In-Store</div>
                  </div>
                </button>
              </div>
            </div>

            <Button
              onClick={() => setShowLostCardModal(false)}
              variant="outline"
              className="w-full"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-login-box-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Rewards Login</h3>
              <p className="text-gray-600">Access your rewards account and check your points balance</p>
            </div>

            <form className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number or Email
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Enter your phone or email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PIN or Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Enter your PIN"
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-orange-600 hover:text-orange-700 font-medium">
                  Forgot PIN?
                </button>
              </div>
            </form>

            <div className="flex space-x-3">
              <Button
                onClick={() => setShowLoginModal(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setShowLoginModal(false)}
                className="flex-1 bg-orange-600 hover:bg-orange-700"
              >
                <i className="ri-login-box-line mr-2"></i>
                Login
              </Button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button 
                  onClick={() => {
                    setShowLoginModal(false);
                    setShowRewardsModal(true);
                  }}
                  className="text-orange-600 hover:text-orange-700 font-medium cursor-pointer"
                >
                  Join Now
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
