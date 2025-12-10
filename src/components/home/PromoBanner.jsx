import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { Tag, TrendingUp, Package } from 'lucide-react';

const PromoBanner = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Tag,
      title: 'Best Prices',
      description: 'Competitive pricing on all products',
    },
    {
      icon: TrendingUp,
      title: 'Trending Now',
      description: 'Shop the latest arrivals',
    },
    {
      icon: Package,
      title: 'Fast Delivery',
      description: 'Free shipping over $50',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-accent-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Promo */}
        <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl overflow-hidden shadow-xl mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12 text-white">
              <span className="inline-block bg-accent-400 text-white text-sm font-bold px-3 py-1 rounded-full mb-4">
                LIMITED TIME OFFER
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                End of Season Sale
              </h2>
              <p className="text-lg text-gray-100 mb-6">
                Get up to 50% off on selected items. Don't miss out on these incredible deals!
              </p>
              <Button
                variant="accent"
                size="lg"
                onClick={() => navigate('/catalog')}
                className="bg-white text-primary-700 hover:bg-gray-100"
              >
                Shop Sale Items
              </Button>
            </div>

            <div className="h-64 md:h-full relative">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                alt="Sale promotion"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
