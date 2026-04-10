
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MenuPreview() {
  const [selectedCategory, setSelectedCategory] = useState('popular');
  const navigate = useNavigate();

  const categories = [
    { id: 'popular', name: 'Popular' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Dishes' },
    { id: 'grilled', name: 'Grilled' },
    { id: 'desserts', name: 'Desserts' }
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Nigerian Suya Platter',
      price: '$16.99',
      description: 'Spicy grilled beef skewers with traditional yaji spice blend, served with onions and tomatoes',
      image: 'https://readdy.ai/api/search-image?query=Nigerian%20suya%20beef%20skewers%20with%20traditional%20yaji%20spice%20coating%20on%20wooden%20sticks%2C%20served%20with%20sliced%20onions%2C%20tomatoes%2C%20and%20cucumber%20on%20banana%20leaves%2C%20authentic%20street%20food%20presentation&width=400&height=300&seq=nigerian-suya-appetizer&orientation=landscape',
      category: 'appetizers',
      rating: 4.9,
      prepTime: '15 mins',
      popular: true
    },
    {
      id: 20,
      name: 'Jollof Rice with Grilled Chicken',
      price: '$18.99',
      description: 'Aromatic jollof rice served with perfectly grilled chicken, fried plantains and coleslaw',
      image: 'https://readdy.ai/api/search-image?query=Delicious%20Nigerian%20jollof%20rice%20with%20perfectly%20grilled%20chicken%2C%20served%20with%20fried%20plantains%20and%20coleslaw%2C%20vibrant%20orange%20rice%20with%20traditional%20Nigerian%20spices%2C%20professional%20food%20photography%20with%20warm%20lighting&width=400&height=300&seq=nigerian-jollof-main&orientation=landscape',
      category: 'mains',
      rating: 4.9,
      prepTime: '25 mins',
      popular: true
    },
    {
      id: 21,
      name: 'Pounded Yam with Egusi Soup',
      price: '$22.99',
      description: 'Traditional pounded yam served with rich egusi soup containing melon seeds, spinach and assorted meat',
      image: 'https://static.readdy.ai/image/498db38d60e5e09c4bebbb1ed11634a9/6a16dad1e1b5ae80a1ab044e4e7b1c63.png',
      category: 'mains',
      rating: 4.8,
      prepTime: '35 mins',
      popular: true
    },
    {
      id: 60,
      name: 'Grilled Tilapia Fish',
      price: '$24.99',
      description: 'Fresh tilapia fish grilled with Nigerian spices, served with jollof rice and plantains',
      image: 'https://readdy.ai/api/search-image?query=Grilled%20Nigerian%20tilapia%20fish%20with%20traditional%20spices%2C%20served%20on%20elegant%20white%20plate%20with%20jollof%20rice%20and%20fried%20plantains%2C%20professional%20food%20photography%20with%20warm%20lighting%20and%20simple%20background&width=400&height=300&seq=grilled-tilapia-nigerian&orientation=landscape',
      category: 'grilled',
      rating: 4.8,
      prepTime: '20 mins',
      popular: true
    },
    {
      id: 100,
      name: 'Puff Puff',
      price: '$12.99',
      description: 'Traditional Nigerian sweet fried dough balls, perfect as dessert or snack',
      image: 'https://readdy.ai/api/search-image?query=Nigerian%20puff%20puff%20golden%20fried%20dough%20balls%20dusted%20with%20powdered%20sugar%2C%20served%20on%20elegant%20plate%20with%20fresh%20fruits%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20simple%20clean%20background&width=400&height=300&seq=puff-puff&orientation=landscape',
      category: 'desserts',
      rating: 4.6,
      prepTime: '15 mins',
      popular: true
    },
    {
      id: 30,
      name: 'Beef Steak with Mushroom Sauce',
      price: '$32.99',
      description: 'Premium beef sirloin steak with mushroom sauce, mashed potatoes and grilled asparagus',
      image: 'https://readdy.ai/api/search-image?query=Juicy%20beef%20sirloin%20steak%20with%20creamy%20mushroom%20sauce%2C%20smooth%20mashed%20potatoes%2C%20and%20grilled%20asparagus%2C%20upscale%20steakhouse%20presentation%20on%20black%20slate%20plate%20with%20elegant%20garnish&width=400&height=300&seq=beef-steak-mushroom-main&orientation=landscape',
      category: 'mains',
      rating: 4.9,
      prepTime: '25 mins',
      popular: false
    }
  ];

  const filteredItems = selectedCategory === 'popular' 
    ? menuItems.filter(item => item.popular)
    : menuItems.filter(item => item.category === selectedCategory);

  const handleOrderClick = (item: any) => {
    navigate('/menu');
  };

  const handleViewMenu = () => {
    navigate('/menu');
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Signature <span className="text-orange-600">Menu</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover authentic African flavors crafted with love and tradition
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-orange-50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover object-top"
                loading="lazy"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                  <span className="text-xl font-bold text-orange-600">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400"></i>
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">{item.prepTime}</span>
                </div>
                <button
                  onClick={() => handleOrderClick(item)}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View Menu Button */}
        <div className="text-center">
          <button 
            onClick={handleViewMenu}
            className="bg-white text-orange-600 border-2 border-orange-600 hover:bg-orange-50 px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
