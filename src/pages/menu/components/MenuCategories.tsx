
interface MenuCategoriesProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: 'All', name: 'All Items', icon: 'ri-restaurant-line' },
  { id: 'Appetizers', name: 'Appetizers', icon: 'ri-bowl-line' },
  { id: 'Main Dishes', name: 'Main Dishes', icon: 'ri-restaurant-2-line' },
  { id: 'Rice & Grains', name: 'Rice & Grains', icon: 'ri-seedling-line' },
  { id: 'Grilled', name: 'Grilled', icon: 'ri-fire-line' },
  { id: 'Soups', name: 'Soups', icon: 'ri-cup-line' },
  { id: 'Desserts', name: 'Desserts', icon: 'ri-cake-3-line' },
  { id: 'Beverages', name: 'Beverages', icon: 'ri-glass-line' }
];

export default function MenuCategories({ selectedCategory, onCategoryChange }: MenuCategoriesProps) {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
              }`}
            >
              <i className={`${category.icon} text-lg`}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
