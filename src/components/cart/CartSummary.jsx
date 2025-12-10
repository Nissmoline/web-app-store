import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
import Button from '../common/Button';
import { Truck, Shield, CreditCard } from 'lucide-react';

const CartSummary = ({ subtotal, shipping = 0, tax = 0, showCheckoutButton = true }) => {
  const navigate = useNavigate();
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

      {/* Price Breakdown */}
      <div className="space-y-3 py-4 border-y border-gray-200">
        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Shipping</span>
          <span className="font-medium">
            {shipping === 0 ? (
              <span className="text-green-600">FREE</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Tax</span>
          <span className="font-medium">
            {tax === 0 ? 'Calculated at checkout' : formatPrice(tax)}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-baseline pt-2">
        <span className="text-lg font-semibold text-gray-900">Total</span>
        <span className="text-2xl font-bold text-primary-600">
          {formatPrice(total)}
        </span>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && (
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </Button>
      )}

      {/* Trust Badges */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Truck className="w-5 h-5 text-primary-600 flex-shrink-0" />
          <span>Free shipping on orders over $50</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Shield className="w-5 h-5 text-primary-600 flex-shrink-0" />
          <span>Secure checkout with SSL encryption</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <CreditCard className="w-5 h-5 text-primary-600 flex-shrink-0" />
          <span>Demo mode - No real payments</span>
        </div>
      </div>

      {/* Promo Code (Demo) */}
      <div className="pt-4">
        <p className="text-xs text-gray-500 text-center">
          Have a promo code? (Demo only)
        </p>
      </div>
    </div>
  );
};

export default CartSummary;
