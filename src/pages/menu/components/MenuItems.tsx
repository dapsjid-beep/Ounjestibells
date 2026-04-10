import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Button from '../../../components/base/Button';
import OrderModal from './OrderModal';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
  rating: number;
  cook_time: string;
  dietary: string[];
  default_spice_level: string;
  has_spice_options: boolean;
  popular: boolean;
}

interface MenuItemsProps {
  selectedCategory: string;
}

export default function MenuItems({ selectedCategory }: MenuItemsProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    const fetchMenuItems = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('menu_items')
          .select('*')
          .order('category', { ascending: true })
          .order('name', { ascending: true });

        if (selectedCategory !== 'All') {
          query = query.eq('category', selectedCategory);
        }

        const { data, error } = await query;
        if (error) throw error;
        setMenuItems(data || []);
      } catch (err) {
        console.error('Error fetching menu items:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, [selectedCategory]);

  const handleOrderClick = (item: MenuItem) => {
    setSelectedItem(item);
    setShowOrderModal(true);
  };

  const getSpiceColor = (spiceLevel: string) => {
    switch (spiceLevel) {
      case 'Hot':
      case 'Extra Hot':
        return 'text-red-900 bg-red-100';
      case 'Medium':
        return 'text-orange-600 bg-orange-100';
      case 'Mild':
      case 'Low':
        return 'text-green-600 bg-green-100';
      case 'Normal':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <i className="ri-loader-4-line text-4xl text-orange-600 animate-spin mb-4 block"></i>
          <p className="text-gray-500">Loading menu items...</p>
        </div>
      </section>
    );
  }

  if (menuItems.length === 0) {
    return (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <i className="ri-restaurant-line text-5xl text-gray-300 mb-4 block"></i>
          <p className="text-gray-500 text-lg">No items found in this category.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-lg shadow-md overflow-hidden flex flex-col h-full">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover object-top"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/400x300?text=Image+Not+Available';
                  }}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                    <span className="text-lg font-semibold text-orange-600">{item.price}</span>
                  </div>
                  <p className="mt-2 text-gray-600 flex-grow">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(item.dietary || []).map((diet: string, index: number) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs rounded-full bg-gray-200 text-gray-700"
                      >
                        {diet}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSpiceColor(item.default_spice_level)}`}>
                      {item.default_spice_level}
                    </span>
                    <span className="text-sm text-gray-500">{item.cook_time}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-yellow-500">★ {item.rating}</span>
                    {item.popular && (
                      <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                  <Button
                    onClick={() => handleOrderClick(item)}
                    className="mt-6 w-full bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer"
                  >
                    <i className="ri-shopping-cart-line"></i>
                    <span>Order Now</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showOrderModal && selectedItem && (
        <OrderModal
          item={{
            ...selectedItem,
            cookTime: selectedItem.cook_time,
            defaultSpiceLevel: selectedItem.default_spice_level,
            hasSpiceOptions: selectedItem.has_spice_options,
          }}
          onClose={() => setShowOrderModal(false)}
        />
      )}
    </>
  );
}
