
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChefBookingModal from './ChefBookingModal';

export default function HeroSection() {
  const navigate = useNavigate();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [explosionParticles, setExplosionParticles] = useState<Array<{id: number, x: number, y: number, delay: number, color: string, size: number}>>([]);

  // Scroll to Chef Services section
  const scrollToChefServices = () => {
    const chefServicesSection = document.getElementById('chef-services');
    if (chefServicesSection) {
      chefServicesSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Navigate to Menu page
  const handleViewMenu = () => {
    navigate('/menu');
  };

  // COMPLETE COMPREHENSIVE MENU - ALL Categories with Multiple Items Each
  const completeMenuItems = [
    // APPETIZERS (8 items)
    'https://readdy.ai/api/search-image?query=Nigerian%20suya%20beef%20skewers%20with%20traditional%20yaji%20spice%20coating%20on%20wooden%20sticks%2C%20served%20with%20sliced%20onions%2C%20tomatoes%2C%20and%20cucumber%20on%20banana%20leaves%2C%20authentic%20street%20food%20presentation&width=1920&height=1080&seq=nigerian-suya-appetizer-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20peppered%20gizzard%20with%20colorful%20bell%20peppers%20and%20onions%20in%20spicy%20sauce%2C%20served%20on%20white%20plate%2C%20professional%20food%20photography%20with%20warm%20lighting&width=1920&height=1080&seq=peppered-gizzard-appetizer-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Golden%20crispy%20plantain%20chips%20served%20with%20spicy%20red%20pepper%20sauce%20in%20small%20bowl%2C%20garnished%20with%20fresh%20herbs%2C%20professional%20food%20photography&width=1920&height=1080&seq=plantain-chips-appetizer-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20meat%20pie%20with%20golden%20flaky%20pastry%2C%20filled%20with%20seasoned%20minced%20meat%20and%20vegetables%2C%20served%20on%20elegant%20white%20plate%20with%20garnish&width=1920&height=1080&seq=meat-pie-appetizer-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20akara%20bean%20balls%20golden%20brown%20and%20crispy%2C%20served%20on%20white%20plate%20with%20pepper%20sauce%2C%20professional%20food%20photography&width=1920&height=1080&seq=akara-balls-appetizer-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20boli%20roasted%20plantain%20with%20groundnut%20sauce%2C%20served%20on%20banana%20leaf%2C%20traditional%20street%20food%20presentation&width=1920&height=1080&seq=boli-roasted-plantain-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Golden%20crispy%20spring%20rolls%20filled%20with%20vegetables%2C%20served%20with%20sweet%20chili%20dipping%20sauce%2C%20professional%20food%20photography&width=1920&height=1080&seq=spring-rolls-appetizer-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Crispy%20buffalo%20chicken%20wings%20with%20spicy%20orange%20sauce%2C%20served%20with%20celery%20sticks%20and%20blue%20cheese%20dip%2C%20casual%20dining%20presentation&width=1920&height=1080&seq=buffalo-wings-appetizer-8&orientation=landscape',

    // MAIN DISHES (12 items)
    'https://readdy.ai/api/search-image?query=Delicious%20Nigerian%20jollof%20rice%20with%20perfectly%20grilled%20chicken%2C%20served%20with%20fried%20plantains%20and%20coleslaw%2C%20vibrant%20orange%20rice%20with%20traditional%20Nigerian%20spices&width=1920&height=1080&seq=nigerian-jollof-main-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Traditional%20Nigerian%20pounded%20yam%20with%20rich%20egusi%20soup%20containing%20melon%20seeds%2C%20spinach%2C%20assorted%20meat%20and%20fish%2C%20authentic%20presentation%20in%20clay%20bowls&width=1920&height=1080&seq=pounded-yam-egusi-main-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20fufu%20with%20ogbono%20soup%2C%20ground%20seeds%2C%20leafy%20vegetables%2C%20assorted%20meat%2C%20served%20in%20traditional%20clay%20bowls&width=1920&height=1080&seq=fufu-ogbono-main-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20amala%20with%20ewedu%20and%20gbegiri%20soup%2C%20assorted%20meat%2C%20served%20in%20traditional%20clay%20bowls%2C%20authentic%20Yoruba%20dining%20presentation&width=1920&height=1080&seq=amala-ewedu-gbegiri-main-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20eba%20with%20Afang%20soup%2C%20leafy%20vegetables%2C%20assorted%20meat%20and%20fish%2C%20served%20in%20traditional%20clay%20bowls&width=1920&height=1080&seq=eba-afang-main-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20semolina%20with%20bitter%20leaf%20soup%2C%20vegetables%2C%20assorted%20meat%20and%20fish%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=semolina-bitter-leaf-main-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20wheat%20swallow%20with%20oha%20soup%2C%20oha%20leaves%2C%20cocoyam%2C%20assorted%20meat%2C%20served%20in%20clay%20bowl&width=1920&height=1080&seq=wheat-oha-main-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20tuwo%20masara%20corn%20swallow%20with%20miyan%20kuka%20baobab%20leaf%20soup%2C%20traditional%20Northern%20Nigerian%20presentation%20in%20clay%20bowls&width=1920&height=1080&seq=tuwo-masara-kuka-main-8&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20starch%20with%20banga%20soup%20made%20from%20palm%20fruit%2C%20fresh%20fish%2C%20served%20in%20traditional%20bowls%2C%20authentic%20Niger%20Delta%20presentation&width=1920&height=1080&seq=starch-banga-main-9&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20moi%20moi%20steamed%20bean%20pudding%20with%20eggs%20and%20fish%2C%20served%20in%20banana%20leaves%2C%20traditional%20presentation&width=1920&height=1080&seq=moi-moi-nigerian-10&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Creamy%20chicken%20alfredo%20pasta%20with%20fettuccine%20noodles%2C%20grilled%20chicken%20strips%2C%20rich%20white%20sauce%2C%20parmesan%20cheese%2C%20and%20fresh%20parsley&width=1920&height=1080&seq=chicken-alfredo-main-11&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Juicy%20beef%20sirloin%20steak%20with%20creamy%20mushroom%20sauce%2C%20smooth%20mashed%20potatoes%2C%20and%20grilled%20asparagus%2C%20upscale%20steakhouse%20presentation&width=1920&height=1080&seq=beef-steak-mushroom-main-12&orientation=landscape',

    // RICE & GRAINS (10 items)
    'https://readdy.ai/api/search-image?query=Nigerian%20fried%20rice%20with%20colorful%20mixed%20vegetables%2C%20diced%20liver%2C%20carrots%2C%20green%20beans%2C%20served%20on%20white%20plate&width=1920&height=1080&seq=nigerian-fried-rice-main-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20coconut%20rice%20with%20vegetables%2C%20carrots%2C%20green%20peas%2C%20served%20with%20golden%20fried%20plantains%2C%20garnished%20with%20fresh%20herbs&width=1920&height=1080&seq=coconut-rice-plantains-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20ofada%20rice%20with%20green%20ayamase%20sauce%2C%20assorted%20meat%2C%20served%20on%20banana%20leaf%2C%20traditional%20presentation&width=1920&height=1080&seq=ofada-rice-ayamase-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20white%20rice%20with%20chicken%20stew%2C%20fried%20plantains%20and%20salad%2C%20served%20on%20white%20plate&width=1920&height=1080&seq=white-rice-stew-nigerian-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20rice%20and%20beans%20with%20fried%20plantains%2C%20stew%20and%20meat%2C%20served%20on%20white%20plate&width=1920&height=1080&seq=rice-beans-nigerian-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20masa%20rice%20cakes%20with%20spicy%20sauce%2C%20served%20on%20banana%20leaf%2C%20traditional%20Northern%20Nigerian%20presentation&width=1920&height=1080&seq=masa-rice-cakes-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20yam%20porridge%20with%20vegetables%2C%20palm%20oil%2C%20fish%20and%20meat%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=yam-porridge-nigerian-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20plantain%20porridge%20with%20vegetables%2C%20palm%20oil%2C%20fish%20and%20meat%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=plantain-porridge-nigerian-8&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20beans%20porridge%20with%20plantains%2C%20palm%20oil%2C%20fish%20and%20meat%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=beans-porridge-nigerian-9&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Paella%20valenciana%20with%20seafood%2C%20chicken%20and%20saffron%20rice%2C%20Spanish%20cuisine%20in%20traditional%20paella%20pan&width=1920&height=1080&seq=paella-valenciana-spanish-10&orientation=landscape',

    // GRILLED SPECIALTIES (9 items)
    'https://readdy.ai/api/search-image?query=Grilled%20Nigerian%20tilapia%20fish%20with%20traditional%20spices%2C%20served%20on%20elegant%20white%20plate%20with%20jollof%20rice%20and%20fried%20plantains&width=1920&height=1080&seq=grilled-tilapia-nigerian-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20grilled%20chicken%20marinated%20in%20traditional%20spices%2C%20golden%20brown%20color%2C%20served%20on%20white%20plate%20with%20coconut%20rice%20and%20vegetables&width=1920&height=1080&seq=grilled-chicken-nigerian-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20beef%20kebab%20tsire%20on%20wooden%20skewers%20with%20traditional%20Hausa%20spices%2C%20served%20on%20white%20plate%20with%20sliced%20onions%20and%20tomatoes&width=1920&height=1080&seq=beef-kebab-tsire-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20grilled%20catfish%20with%20traditional%20spices%20and%20pepper%20sauce%2C%20served%20on%20banana%20leaf%20with%20yam%20and%20vegetables&width=1920&height=1080&seq=grilled-catfish-nigerian-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Grilled%20prawns%20with%20garlic%20butter%20and%20herbs%2C%20served%20on%20white%20plate%20with%20rice%20pilaf%20and%20lemon%20wedges&width=1920&height=1080&seq=grilled-prawns-garlic-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Mixed%20grill%20platter%20with%20grilled%20chicken%2C%20beef%2C%20fish%20and%20prawns%2C%20served%20with%20rice%2C%20vegetables%20and%20various%20sauces&width=1920&height=1080&seq=mixed-grill-platter-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Grilled%20lamb%20chops%20with%20herbs%20and%20spices%2C%20served%20on%20white%20plate%20with%20roasted%20vegetables%20and%20mint%20sauce&width=1920&height=1080&seq=grilled-lamb-chops-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Elegant%20grilled%20salmon%20fillet%20with%20golden%20lemon%20butter%20sauce%2C%20colorful%20roasted%20vegetables%2C%20and%20fluffy%20rice%20pilaf&width=1920&height=1080&seq=grilled-salmon-main-8&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Grilled%20beef%20ribs%20with%20barbecue%20sauce%2C%20served%20with%20coleslaw%20and%20corn%20on%20the%20cob&width=1920&height=1080&seq=grilled-beef-ribs-9&orientation=landscape',

    // SOUPS (10 items)
    'https://readdy.ai/api/search-image?query=Nigerian%20pepper%20soup%20with%20fresh%20catfish%2C%20traditional%20herbs%20and%20spices%2C%20served%20in%20clay%20bowl%2C%20steaming%20hot%20with%20vibrant%20red%20color&width=1920&height=1080&seq=pepper-soup-catfish-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20ogbono%20soup%20with%20ground%20seeds%2C%20leafy%20vegetables%2C%20assorted%20meat%2C%20served%20with%20white%20fufu%2C%20traditional%20clay%20bowls&width=1920&height=1080&seq=ogbono-soup-fufu-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20Afang%20soup%20with%20leafy%20vegetables%2C%20assorted%20meat%20and%20fish%2C%20served%20with%20white%20pounded%20yam%2C%20traditional%20clay%20bowls&width=1920&height=1080&seq=afang-soup-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20bitter%20leaf%20soup%20with%20vegetables%2C%20assorted%20meat%20and%20fish%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=bitter-leaf-soup-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20oha%20soup%20with%20oha%20leaves%2C%20cocoyam%2C%20assorted%20meat%2C%20served%20in%20clay%20bowl%2C%20traditional%20presentation&width=1920&height=1080&seq=oha-soup-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20nsala%20white%20soup%20with%20catfish%20and%20yam%2C%20served%20in%20traditional%20clay%20bowl%2C%20authentic%20Eastern%20Nigerian%20presentation&width=1920&height=1080&seq=nsala-white-soup-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20Yoruba%20ewedu%20soup%20with%20jute%20leaves%2C%20smooth%20green%20texture%2C%20served%20in%20traditional%20clay%20bowl%20with%20assorted%20meat&width=1920&height=1080&seq=ewedu-soup-yoruba-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20Yoruba%20gbegiri%20soup%20made%20with%20brown%20beans%2C%20smooth%20creamy%20texture%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=gbegiri-soup-yoruba-8&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20Yoruba%20obe%20ata%20pepper%20stew%20with%20tomatoes%2C%20red%20peppers%2C%20assorted%20meat%2C%20rich%20red%20color%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=obe-ata-yoruba-9&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20Yoruba%20efo%20riro%20spinach%20stew%20with%20assorted%20meat%2C%20fish%2C%20locust%20beans%2C%20rich%20green%20color%2C%20served%20in%20traditional%20clay%20bowl&width=1920&height=1080&seq=efo-riro-yoruba-10&orientation=landscape',

    // DESSERTS (6 items)
    'https://readdy.ai/api/search-image?query=Nigerian%20puff%20puff%20golden%20fried%20dough%20balls%20dusted%20with%20powdered%20sugar%2C%20served%20on%20elegant%20plate%20with%20fresh%20fruits&width=1920&height=1080&seq=puff-puff-dessert-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20chin%20chin%20crunchy%20golden%20cubes%20in%20elegant%20bowl%2C%20served%20with%20tea%20cup%2C%20professional%20food%20photography&width=1920&height=1080&seq=chin-chin-dessert-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Rich%20chocolate%20cake%20with%20layers%20of%20chocolate%20ganache%2C%20fresh%20berries%2C%20elegant%20plating%20on%20white%20plate&width=1920&height=1080&seq=chocolate-cake-dessert-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Creamy%20tiramisu%20with%20coffee-soaked%20ladyfingers%2C%20mascarpone%20cheese%20and%20cocoa%20powder%2C%20elegant%20Italian%20dessert%20presentation&width=1920&height=1080&seq=tiramisu-italian-dessert-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Fresh%20fruit%20salad%20with%20tropical%20fruits%2C%20mint%20garnish%2C%20served%20in%20elegant%20glass%20bowl%2C%20healthy%20dessert%20presentation&width=1920&height=1080&seq=fruit-salad-dessert-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20kilishi%20dried%20spiced%20meat%20strips%2C%20served%20on%20wooden%20plate%20with%20onions%20and%20tomatoes%2C%20traditional%20presentation&width=1920&height=1080&seq=kilishi-dried-meat-6&orientation=landscape',

    // BEVERAGES (6 items)
    'https://readdy.ai/api/search-image?query=Nigerian%20zobo%20hibiscus%20drink%20with%20ginger%2C%20cucumber%20and%20natural%20fruits%2C%20served%20in%20elegant%20glass%20with%20ice%20cubes%20and%20fruit%20garnish&width=1920&height=1080&seq=zobo-drink-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20palm%20wine%20in%20traditional%20calabash%20with%20kola%20nuts%2C%20authentic%20cultural%20presentation&width=1920&height=1080&seq=palm-wine-traditional-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Fresh%20orange%20juice%20in%20tall%20glass%20with%20orange%20slices%2C%20ice%20cubes%20and%20mint%20garnish%2C%20refreshing%20presentation&width=1920&height=1080&seq=fresh-orange-juice-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Tropical%20smoothie%20with%20mango%2C%20pineapple%20and%20coconut%2C%20served%20in%20tall%20glass%20with%20colorful%20straws&width=1920&height=1080&seq=tropical-smoothie-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Nigerian%20kunu%20drink%20made%20from%20grains%2C%20served%20in%20traditional%20calabash%20with%20ginger%20and%20spices&width=1920&height=1080&seq=kunu-grain-drink-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Iced%20tea%20with%20lemon%20slices%20and%20mint%20leaves%2C%20served%20in%20tall%20glass%20with%20ice%2C%20refreshing%20summer%20drink%20presentation&width=1920&height=1080&seq=iced-tea-lemon-6&orientation=landscape',

    // INTERCONTINENTAL DISHES (12 items)
    'https://readdy.ai/api/search-image?query=Traditional%20fish%20and%20chips%20with%20beer-battered%20cod%2C%20golden%20crispy%20fries%2C%20mushy%20peas%20and%20tartar%20sauce&width=1920&height=1080&seq=fish-and-chips-main-1&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Fresh%20Caesar%20salad%20with%20grilled%20shrimp%2C%20crisp%20romaine%20lettuce%2C%20parmesan%20cheese%2C%20golden%20croutons%2C%20creamy%20caesar%20dressing&width=1920&height=1080&seq=caesar-salad-shrimp-2&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Chicken%20tikka%20masala%20with%20basmati%20rice%20and%20naan%20bread%2C%20Indian%20restaurant%20presentation&width=1920&height=1080&seq=chicken-tikka-masala-3&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Beef%20bourguignon%20with%20mashed%20potatoes%20and%20vegetables%2C%20French%20cuisine%20presentation%20on%20elegant%20plate&width=1920&height=1080&seq=beef-bourguignon-french-4&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Thai%20green%20curry%20with%20chicken%2C%20jasmine%20rice%20and%20vegetables%2C%20authentic%20Thai%20presentation%20in%20clay%20bowl&width=1920&height=1080&seq=thai-green-curry-5&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Japanese%20teriyaki%20salmon%20with%20steamed%20rice%20and%20vegetables%2C%20elegant%20Japanese%20presentation%20on%20wooden%20plate&width=1920&height=1080&seq=teriyaki-salmon-japanese-6&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Mexican%20chicken%20fajitas%20with%20peppers%2C%20onions%2C%20tortillas%20and%20guacamole%2C%20colorful%20Mexican%20presentation&width=1920&height=1080&seq=chicken-fajitas-mexican-7&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Italian%20margherita%20pizza%20with%20fresh%20basil%2C%20mozzarella%20and%20tomato%20sauce%2C%20wood-fired%20oven%20presentation&width=1920&height=1080&seq=margherita-pizza-italian-8&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Chinese%20sweet%20and%20sour%20pork%20with%20steamed%20rice%20and%20vegetables%2C%20authentic%20Chinese%20restaurant%20presentation&width=1920&height=1080&seq=sweet-sour-pork-chinese-9&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Greek%20moussaka%20with%20layers%20of%20eggplant%2C%20meat%20and%20bechamel%20sauce%2C%20traditional%20Greek%20presentation&width=1920&height=1080&seq=moussaka-greek-10&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Moroccan%20tagine%20with%20lamb%2C%20vegetables%20and%20couscous%2C%20served%20in%20traditional%20tagine%20pot&width=1920&height=1080&seq=lamb-tagine-moroccan-11&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Korean%20bulgogi%20beef%20with%20kimchi%20and%20steamed%20rice%2C%20authentic%20Korean%20presentation%20on%20traditional%20plates&width=1920&height=1080&seq=korean-bulgogi-12&orientation=landscape'
  ];

  // Generate explosion particles
  const generateExplosionParticles = () => {
    const newParticles = [];
    const colors = ['#ff6b35', '#f7931e', '#ffd23f', '#06ffa5', '#1fb3d3', '#5d4e75', '#b19cd9', '#ffb3ba'];
    
    for (let i = 0; i < 25; i++) {
      newParticles.push({
        id: i,
        x: 45 + Math.random() * 10, // Start near center
        y: 45 + Math.random() * 10,
        delay: Math.random() * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 8
      });
    }
    setExplosionParticles(newParticles);
  };

  // Auto-advance images with spectacular mosaic explosion effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      generateExplosionParticles();
      
      // After explosion starts, change the image
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => 
          (prevIndex + 1) % completeMenuItems.length
        );
        setIsTransitioning(false);
        setExplosionParticles([]);
      }, 1200); // Extended for more dramatic effect
      
    }, 4500); // Longer intervals for better viewing

    return () => clearInterval(interval);
  }, [completeMenuItems.length]);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Spectacular Mosaic Explosion Background Images */}
      <div className="absolute inset-0">
        {completeMenuItems.map((food, index) => (
          <div
            key={`mosaic-explosion-${index}`}
            className={`absolute inset-0 transition-all duration-1200 ease-out ${
              index === currentImageIndex 
                ? isTransitioning 
                  ? 'opacity-0 transform scale-110' 
                  : 'opacity-100 transform scale-100'
                : 'opacity-0 transform scale-95'
            }`}
            style={{
              clipPath: isTransitioning && index === currentImageIndex 
                ? `polygon(
                    ${Math.random() * 30}% ${Math.random() * 30}%, 
                    ${30 + Math.random() * 20}% ${Math.random() * 25}%, 
                    ${50 + Math.random() * 25}% ${Math.random() * 20}%, 
                    ${75 + Math.random() * 20}% ${Math.random() * 30}%, 
                    ${90 + Math.random() * 10}% ${25 + Math.random() * 25}%, 
                    ${85 + Math.random() * 15}% ${50 + Math.random() * 20}%, 
                    ${70 + Math.random() * 25}% ${75 + Math.random() * 20}%, 
                    ${45 + Math.random() * 30}% ${85 + Math.random() * 15}%, 
                    ${20 + Math.random() * 25}% ${70 + Math.random() * 25}%, 
                    ${Math.random() * 20}% ${45 + Math.random() * 30}%
                  )` 
                : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              filter: isTransitioning && index === currentImageIndex 
                ? 'blur(4px) brightness(0.4) contrast(1.8) saturate(1.5) hue-rotate(30deg)' 
                : 'none',
              transformOrigin: 'center center'
            }}
          >
            <img
              src={food}
              alt="Menu item"
              className={`w-full h-full object-cover object-center transition-all duration-1200 ${
                isTransitioning && index === currentImageIndex 
                  ? 'transform scale-150 rotate-12 skew-x-6 skew-y-3' 
                  : 'transform scale-100'
              }`}
              loading={index < 5 ? "eager" : "lazy"}
            />
            <div className={`absolute inset-0 transition-all duration-1200 ${
              isTransitioning && index === currentImageIndex 
                ? 'bg-gradient-to-br from-orange-500/50 via-purple-500/30 to-cyan-500/40' 
                : 'bg-black/30'
            }`}></div>
          </div>
        ))}
      </div>

      {/* Spectacular Mosaic Explosion Effect System */}
      {isTransitioning && (
        <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
          {/* Explosion Particles */}
          {explosionParticles.map((particle) => (
            <div
              key={particle.id}
              className="absolute rounded-full shadow-2xl"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                animation: `explosionParticle 1.2s ease-out ${particle.delay}s forwards`,
                boxShadow: `0 0 20px ${particle.color}, 0 0 40px ${particle.color}`,
                transform: 'scale(0)',
                zIndex: 10
              }}
            />
          ))}

          {/* Ripple Wave Effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 md:w-32 md:h-32 border-2 md:border-4 border-orange-400/60 rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-64 md:h-64 border md:border-2 border-cyan-400/40 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-96 md:h-96 border border-purple-400/30 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
          </div>

          {/* Lightning Effect Lines */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-0 w-full h-0.5 md:h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-80 animate-pulse transform rotate-12"></div>
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70 animate-pulse transform -rotate-6" style={{ animationDelay: '0.3s' }}></div>
            <div className="absolute top-3/4 left-0 w-full h-0.5 md:h-1.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-60 animate-pulse transform rotate-3" style={{ animationDelay: '0.6s' }}></div>
          </div>

          {/* Radial Gradient Flash */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="w-full h-full bg-gradient-radial from-white/20 via-orange-400/10 to-transparent animate-pulse"></div>
          </div>

          {/* Mosaic Shatter Overlay */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-gradient-to-br from-orange-500/40 to-transparent transform rotate-12 animate-pulse"></div>
            <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-gradient-to-bl from-cyan-500/40 to-transparent transform -rotate-6 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gradient-to-tr from-purple-500/40 to-transparent transform rotate-3 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            <div className="absolute bottom-0 right-0 w-1/3 h-1/4 bg-gradient-to-tl from-yellow-500/40 to-transparent transform -rotate-9 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          </div>
        </div>
      )}

      {/* Content Overlay - Mobile Optimized */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 sm:px-6 pb-6 md:pb-8">
          <div className="max-w-full md:max-w-2xl">
            <h1 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-2 leading-tight transition-all duration-1000 ${
              isTransitioning 
                ? 'transform translate-y-2 opacity-90 scale-102' 
                : 'transform translate-y-0 opacity-100 scale-100'
            }`}
            style={{
              textShadow: isTransitioning 
                ? '0 0 20px rgba(255, 165, 0, 0.8), 0 0 40px rgba(255, 165, 0, 0.6)' 
                : '2px 2px 4px rgba(0,0,0,0.8)'
            }}>
              Authentic African / Intercontinental
              <span className={`block transition-all duration-1000 ${
                isTransitioning ? 'text-orange-300' : 'text-orange-400'
              }`}>Flavors Delivered Fresh</span>
            </h1>
            <p className={`text-xs sm:text-sm md:text-sm text-white/90 mb-4 md:mb-4 leading-relaxed transition-all duration-1000 ${
              isTransitioning 
                ? 'transform translate-y-1 opacity-80' 
                : 'transform translate-y-0 opacity-100'
            }`}
            style={{
              textShadow: isTransitioning 
                ? '0 0 10px rgba(255, 165, 0, 0.5)' 
                : '1px 1px 2px rgba(0,0,0,0.8)'
            }}>
              Experience rich traditions of African and intercontinental cuisine with carefully crafted dishes from finest ingredients and authentic spices.
            </p>
            <div className={`flex flex-col sm:flex-row gap-3 items-start transition-all duration-1000 ${
              isTransitioning 
                ? 'transform translate-y-1 opacity-90 scale-98' 
                : 'transform translate-y-0 opacity-100 scale-100'
            }`}>
              <button 
                onClick={scrollToChefServices}
                className={`w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-4 sm:px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-700 whitespace-nowrap cursor-pointer flex items-center justify-center shadow-2xl hover:shadow-orange-500/25 hover:scale-105 ${
                  isTransitioning ? 'animate-pulse' : ''
                }`}>
                <i className="ri-calendar-line mr-2"></i>
                Book Chef Service
              </button>
              <button 
                onClick={handleViewMenu}
                className={`w-full sm:w-auto bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border-2 border-white/50 px-4 sm:px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-700 whitespace-nowrap cursor-pointer flex items-center justify-center shadow-2xl hover:scale-105 ${
                  isTransitioning ? 'animate-pulse' : ''
                }`}>
                <i className="ri-restaurant-line mr-2"></i>
                View Full Menu
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Progress Indicator with Mobile Optimization */}
      <div className={`absolute bottom-2 sm:bottom-4 right-2 sm:right-4 z-20 transition-all duration-1000 ${
        isTransitioning 
          ? 'transform scale-105 rotate-3 opacity-95' 
          : 'transform scale-100 rotate-0 opacity-100'
      }`}>
        <div className={`bg-black/50 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 text-white text-xs border transition-all duration-700 ${
          isTransitioning 
            ? 'border-orange-400/80 shadow-lg shadow-orange-500/40' 
            : 'border-white/20'
        }`}>
          <i className="ri-restaurant-2-line mr-1"></i>
          <span className="hidden sm:inline">{currentImageIndex + 1} / {completeMenuItems.length}</span>
          <span className="sm:hidden">{currentImageIndex + 1}/{completeMenuItems.length}</span>
          {isTransitioning && (
            <span className="ml-2 inline-flex items-center">
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-400 rounded-full animate-ping mr-1"></span>
              <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
            </span>
          )}
        </div>
      </div>

      {/* Chef Booking Modal */}
      {showBookingModal && (
        <ChefBookingModal onClose={() => setShowBookingModal(false)} />
      )}

      {/* Explosion CSS Animations */}
      <style jsx>{`
        @keyframes explosionParticle {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
          }
          100% {
            transform: scale(0.3) rotate(360deg) translateX(${Math.random() * 600 - 300}px) translateY(${Math.random() * 600 - 300}px);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
