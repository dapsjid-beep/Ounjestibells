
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

export default function EnhancedHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [showAllItemsDropdown, setShowAllItemsDropdown] = useState(false);
  const [showRewardsDropdown, setShowRewardsDropdown] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [showHowItWorksModal, setShowHowItWorksModal] = useState(false);
  const [showLostCardModal, setShowLostCardModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAppModal, setShowAppModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { getCartItemsCount, openCart } = useCartContext();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu', hasDropdown: true },
    { name: 'OunjeTBells Rewards', href: '#', hasRewardsDropdown: true },
    { name: 'About', href: '/about' }
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleMenuItemClick = (itemId: number) => {
    navigate('/menu');
    setTimeout(() => {
      const element = document.querySelector(`[data-item-id="${itemId}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    setTimeout(() => {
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
    setTimeout(() => {
      setShowMenuDropdown(false);
      setShowAllItemsDropdown(false);
    }, 300);
  };

  const handleMouseLeaveRewardsDropdown = () => {
    setTimeout(() => {
      setShowRewardsDropdown(false);
    }, 300);
  };

  // Rewards dropdown actions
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

  return (
    <>
      {/* Top Promotional Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-sm">
          <div className="flex items-center space-x-4 mb-2 sm:mb-0">
            <div className="flex items-center">
              <i className="ri-gift-line mr-2"></i>
              <span className="font-semibold">Join our Rewards Program - Earn points with every order!</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowRewardsModal(true)}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-star-line mr-1"></i>
              Join Rewards
            </button>
            <button
              onClick={() => setShowAppModal(true)}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-smartphone-line mr-1"></i>
              Get App
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="ri-fire-fill text-white text-2xl"></i>
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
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
            <nav className="hidden lg:flex items-center space-x-8">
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
                        className={`px-4 py-3 text-xl font-bold transition-all duration-300 flex items-center cursor-pointer rounded-lg ${
                          isActive(item.href)
                            ? 'text-orange-600 bg-orange-50'
                            : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                        }`}
                      >
                        {item.name}
                        <i className="ri-arrow-down-s-line ml-1"></i>
                      </Link>

                      {/* First Level Dropdown */}
                      {showMenuDropdown && (
                        <div
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50"
                          onMouseEnter={() => setShowMenuDropdown(true)}
                          onMouseLeave={handleMouseLeaveDropdown}
                        >
                          <Link
                            to="/menu"
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer rounded-lg mx-2"
                          >
                            <i className="ri-restaurant-line mr-3"></i>
                            View Full Menu
                          </Link>
                          <div
                            className="relative"
                            onMouseEnter={() => setShowAllItemsDropdown(true)}
                            onMouseLeave={() => setShowAllItemsDropdown(false)}
                          >
                            <div className="px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer flex items-center justify-between rounded-lg mx-2">
                              <span>
                                <i className="ri-list-unordered mr-3"></i>
                                All Items
                              </span>
                              <i className="ri-arrow-right-s-line"></i>
                            </div>

                            {/* Second Level Dropdown */}
                            {showAllItemsDropdown && (
                              <div
                                className="absolute top-0 left-full ml-2 w-96 bg-white rounded-xl shadow-xl border border-gray-100 z-50 max-h-96 overflow-y-auto"
                                onMouseEnter={() => setShowAllItemsDropdown(true)}
                                onMouseLeave={() => {
                                  setTimeout(() => {
                                    setShowAllItemsDropdown(false);
                                  }, 300);
                                }}
                              >
                                <div className="p-4">
                                  <h3 className="text-lg font-bold text-orange-600 mb-4 border-b border-gray-200 pb-2">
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
                                          <i
                                            className={`mr-2 ${
                                              category === 'Appetizers'
                                                ? 'ri-bowl-line'
                                                : category === 'Main Dishes'
                                                ? 'ri-restaurant-2-line'
                                                : category === 'Rice & Grains'
                                                ? 'ri-seedling-line'
                                                : category === 'Intercontinental'
                                                ? 'ri-earth-line'
                                                : category === 'Grilled'
                                                ? 'ri-fire-line'
                                                : category === 'Soups'
                                                ? 'ri-cup-line'
                                                : category === 'Desserts'
                                                ? 'ri-cake-3-line'
                                                : category === 'Beverages'
                                                ? 'ri-glass-line'
                                                : 'ri-restaurant-line'
                                            }`}
                                          />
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
                        className="px-4 py-3 text-xl font-bold transition-all duration-300 flex items-center cursor-pointer rounded-lg text-gray-700 hover:text-orange-600 hover:bg-gray-50"
                      >
                        {item.name}
                        <i className="ri-arrow-down-s-line ml-1"></i>
                      </button>

                      {/* Rewards Dropdown */}
                      {showRewardsDropdown && (
                        <div
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50"
                          onMouseEnter={() => setShowRewardsDropdown(true)}
                          onMouseLeave={handleMouseLeaveRewardsDropdown}
                        >
                          <button
                            onClick={handleJoinRewards}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer rounded-lg mx-2"
                          >
                            <i className="ri-star-line mr-3"></i>
                            Join
                          </button>
                          <button
                            onClick={handleHowItWorks}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer rounded-lg mx-2"
                          >
                            <i className="ri-question-line mr-3"></i>
                            How it Works
                          </button>
                          <button
                            onClick={handleLostCard}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer rounded-lg mx-2"
                          >
                            <i className="ri-bank-card-line mr-3"></i>
                            Lost Card
                          </button>
                          <div className="border-t border-gray-200 my-2 mx-2"></div>
                          <button
                            onClick={handleLogin}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer rounded-lg mx-2"
                          >
                            <i className="ri-login-box-line mr-3"></i>
                            Login
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`px-4 py-3 text-xl font-bold transition-all duration-300 cursor-pointer inline-block rounded-lg ${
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

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Rewards Button - Desktop */}
              <button
                onClick={() => setShowRewardsModal(true)}
                className="hidden md:flex items-center px-3 py-2 text-sm font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer"
              >
                <i className="ri-star-line mr-2"></i>
                Rewards
              </button>

              {/* Cart Button */}
              <button
                onClick={openCart}
                className="relative p-3 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-lg transition-all duration-300 cursor-pointer"
              >
                <i className="ri-shopping-cart-line text-xl"></i>
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-6 h-6 bg-orange-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-3 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-lg transition-all duration-300 cursor-pointer"
              >
                <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.hasRewardsDropdown ? (
                      <div className="space-y-1">
                        <div className="px-4 py-3 text-lg font-bold text-gray-700">{item.name}</div>
                        <button
                          onClick={handleJoinRewards}
                          className="w-full text-left px-6 py-2 text-lg text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg"
                        >
                          <i className="ri-star-line mr-2"></i>
                          Join
                        </button>
                        <button
                          onClick={handleHowItWorks}
                          className="w-full text-left px-6 py-2 text-lg text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg"
                        >
                          <i className="ri-question-line mr-2"></i>
                          How it Works
                        </button>
                        <button
                          onClick={handleLostCard}
                          className="w-full text-left px-6 py-2 text-lg text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg"
                        >
                          <i className="ri-bank-card-line mr-2"></i>
                          Lost Card
                        </button>
                        <button
                          onClick={handleLogin}
                          className="w-full text-left px-6 py-2 text-lg text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg"
                        >
                          <i className="ri-login-box-line mr-2"></i>
                          Login
                        </button>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`px-4 py-3 text-lg font-bold transition-colors cursor-pointer rounded-lg ${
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

                <button
                  onClick={() => {
                    setShowRewardsModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="px-4 py-3 text-lg font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer text-left"
                >
                  <i className="ri-star-line mr-2"></i>
                  Join Rewards Program
                </button>
                <button
                  onClick={() => {
                    setShowAppModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="px-4 py-3 text-lg font-bold text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer text-left"
                >
                  <i className="ri-smartphone-line mr-2"></i>
                  Download Mobile App
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Join Rewards Modal */}
      {showRewardsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-star-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Join OunjeTBells Rewards</h3>
              <p className="text-gray-600">Create your account and start earning points with every order!</p>
            </div>

            <form className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Create Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Create a secure password (min 6 characters)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                  placeholder="Confirm your password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth (Optional)</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">For birthday rewards and special offers</p>
              </div>

              <div className="space-y-3">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" required className="mt-1" />
                  <span className="text-sm text-gray-600">
                    I agree to the{' '}
                    <button type="button" className="text-orange-600 hover:text-orange-700 underline cursor-pointer">
                      Terms &amp; Conditions
                    </button>{' '}
                    and{' '}
                    <button type="button" className="text-orange-600 hover:text-orange-700 underline cursor-pointer">
                      Privacy Policy
                    </button>{' '}
                    *
                  </span>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-sm text-gray-600">I want to receive promotional emails and special offers</span>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="mt-1" />
                  <span className="text-sm text-gray-600">I want to receive SMS notifications about my orders and rewards</span>
                </label>
              </div>
            </form>

            <div className="bg-orange-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-orange-800 mb-2">What You&#39;ll Get:</h4>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>• Earn 1 point per $1 spent</li>
                <li>• Free meal at 100 points ($10 value)</li>
                <li>• Double points on your birthday month</li>
                <li>• Exclusive member‑only offers</li>
                <li>• Early access to new menu items</li>
              </ul>
            </div>

            <div className="flex space-x-3">
              <Button onClick={() => setShowRewardsModal(false)} variant="outline" className="flex-1">
                Cancel
              </Button>

              <Button
                onClick={(e) => {
                  e.preventDefault();
                  const form = e.target.closest('.bg-white').querySelector('form');
                  const firstName = form.querySelector('input[type=\"text\"]').value;
                  const lastName = form.querySelectorAll('input[type=\"text\"]')[1].value;
                  const email = form.querySelector('input[type=\"email\"]').value;
                  const phone = form.querySelector('input[type=\"tel\"]').value;
                  const password = form.querySelector('input[type=\"password\"]').value;
                  const confirmPassword = form.querySelectorAll('input[type=\"password\"]')[1].value;
                  const termsAccepted = form.querySelector('input[type=\"checkbox\"][required]').checked;

                  if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
                    alert('Please fill in all required fields.');
                    return;
                  }

                  if (password !== confirmPassword) {
                    alert('Passwords do not match. Please try again.');
                    return;
                  }

                  if (password.length < 6) {
                    alert('Password must be at least 6 characters long.');
                    return;
                  }

                  if (!termsAccepted) {
                    alert('Please accept the Terms & Conditions to continue.');
                    return;
                  }

                  const userId = 'OTB' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();

                  setShowRewardsModal(false);

                  alert(`Welcome to OunjeTBells Rewards, ${firstName}!\n\nYour account has been created successfully!\n\nYour User ID: ${userId}\n\nA welcome email has been sent to ${email}.`);
                }}
                variant="solid"
                className="flex-1"
              >
                Join Rewards
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
