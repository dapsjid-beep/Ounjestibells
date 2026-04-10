
import HeroSection from './components/HeroSection';
import FeaturedDishes from './components/FeaturedDishes';
import MenuPreview from './components/MenuPreview';
import ChefServices from './components/ChefServices';
import TestimonialsSection from './components/TestimonialsSection';
import ChatBox from './components/ChatBox';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedDishes />
      <MenuPreview />
      <ChefServices />
      <TestimonialsSection />
      <ChatBox />
    </div>
  );
}
