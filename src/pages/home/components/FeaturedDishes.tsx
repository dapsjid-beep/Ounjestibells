
import { useNavigate } from 'react-router-dom';

export default function FeaturedDishes() {
  const navigate = useNavigate();

  const featuredDishes = [
    {
      id: 1,
      name: 'Jollof Rice Special',
      description: 'Aromatic Nigerian jollof rice with grilled chicken, plantains, and coleslaw',
      price: 18.99,
      image: 'https://readdy.ai/api/search-image?query=Nigerian%20jollof%20rice%20with%20grilled%20chicken%20and%20plantains%20on%20white%20plate%2C%20traditional%20African%20cuisine%2C%20vibrant%20orange%20rice%2C%20garnished%20with%20fresh%20vegetables%2C%20professional%20food%20photography%2C%20clean%20white%20background%2C%20appetizing%20presentation&width=400&height=300&seq=jollof001&orientation=landscape',
      category: 'Main Dishes',
      rating: 4.9,
      reviews: 127
    },
    {
      id: 2,
      name: 'Egusi Soup & Pounded Yam',
      description: 'Traditional egusi soup with melon seeds, spinach, assorted meat and fish',
      price: 22.99,
      image: 'https://static.readdy.ai/image/498db38d60e5e09c4bebbb1ed11634a9/6a16dad1e1b5ae80a1ab044e4e7b1c63.png',
      category: 'Traditional',
      rating: 4.8,
      reviews: 89
    },
    {
      id: 3,
      name: 'Grilled Tilapia',
      description: 'Fresh tilapia grilled with Nigerian spices, served with jollof rice',
      price: 24.99,
      image: 'https://static.readdy.ai/image/498db38d60e5e09c4bebbb1ed11634a9/80315f33b3fa499886421704818d9ff3.png',
      category: 'Grilled',
      rating: 4.7,
      reviews: 156
    },
    {
      id: 4,
      name: 'Suya Platter',
      description: 'Spiced beef skewers with traditional yaji seasoning and fresh vegetables',
      price: 16.99,
      image: 'https://readdy.ai/api/search-image?query=Nigerian%20suya%20beef%20skewers%20with%20traditional%20yaji%20spice%20seasoning%2C%20grilled%20meat%20on%20wooden%20skewers%2C%20served%20with%20fresh%20onions%20and%20tomatoes%2C%20African%20street%20food%2C%20professional%20food%20photography%2C%20clean%20background%2C%20appetizing%20presentation&width=400&height=300&seq=suya001&orientation=landscape',
      category: 'Appetizers',
      rating: 4.9,
      reviews: 203
    }
  ];

  const handleOrderNow = (dish: any) => {
    navigate('/menu', { state: { selectedDish: dish } });
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
            Featured <span className="text-orange-600">Dishes</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our most popular and authentic Nigerian dishes, carefully prepared with traditional recipes and the finest ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="dish-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover object-center transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-orange-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {dish.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                  <div className="flex items-center space-x-1">
                    <i className="ri-star-fill text-yellow-400 text-xs"></i>
                    <span className="text-xs font-semibold text-gray-800">{dish.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{dish.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 md:mb-4 leading-relaxed line-clamp-2 flex-grow">
                  {dish.description}
                </p>

                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <span className="text-lg sm:text-xl md:text-2xl font-bold text-orange-600">
                    ${dish.price.toFixed(2)}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <i className="ri-user-line"></i>
                    <span>{dish.reviews} reviews</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOrderNow(dish)}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2.5 md:py-3 px-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer mt-auto"
                >
                  <i className="ri-shopping-cart-line text-sm"></i>
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <button
            onClick={() => navigate('/menu')}
            className="bg-white hover:bg-gray-50 text-orange-600 border-2 border-orange-600 hover:border-orange-700 px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2 mx-auto whitespace-nowrap cursor-pointer"
          >
            <span>View Full Menu</span>
            <i className="ri-arrow-right-line text-sm"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
