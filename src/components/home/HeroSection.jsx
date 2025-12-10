import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span className="text-sm font-medium">New Collection 2025</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Discover Your
              <span className="block text-accent-400">Perfect Style</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-lg">
              Premium products curated for modern living. Quality meets affordability in every item we offer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="accent"
                size="lg"
                onClick={() => navigate('/catalog')}
              >
                <div className="flex items-center gap-2">
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/catalog')}
                className="bg-transparent border-white text-white hover:bg-white hover:text-primary-700"
              >
                Explore Collections
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold">2K+</p>
                <p className="text-sm text-gray-300">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-sm text-gray-300">Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold">4.9</p>
                <p className="text-sm text-gray-300">Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative aspect-square md:aspect-auto md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                alt="Shopping experience"
                className="w-full h-full object-cover"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-6 right-6 bg-white text-gray-900 px-6 py-4 rounded-xl shadow-xl">
                <p className="text-sm font-medium text-gray-600">Up to</p>
                <p className="text-3xl font-bold text-accent-500">50% OFF</p>
                <p className="text-sm text-gray-600">Selected Items</p>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent-400 rounded-full blur-3xl opacity-30" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-400 rounded-full blur-3xl opacity-30" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
