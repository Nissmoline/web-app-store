import HeroSection from '../components/home/HeroSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import PromoBanner from '../components/home/PromoBanner';
import { products } from '../data/products';

const HomePage = () => {
  // Get featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);

  return (
    <div className="animate-fade-in">
      <HeroSection />
      <FeaturedProducts products={featuredProducts} />
      <PromoBanner />
    </div>
  );
};

export default HomePage;
