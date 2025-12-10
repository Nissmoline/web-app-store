import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductGrid from '../products/ProductGrid';
import Button from '../common/Button';

const FeaturedProducts = ({ products }) => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600">
              Hand-picked favorites for you
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate('/catalog')}
            className="hidden sm:flex items-center gap-2"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Product Grid */}
        <ProductGrid products={products} />

        {/* Mobile View All Button */}
        <div className="sm:hidden mt-8 text-center">
          <Button
            variant="primary"
            onClick={() => navigate('/catalog')}
            className="w-full sm:w-auto"
          >
            <div className="flex items-center justify-center gap-2">
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
