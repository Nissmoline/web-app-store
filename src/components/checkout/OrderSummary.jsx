import { formatPrice } from '../../utils/helpers';
import Button from '../common/Button';
import { Package, User, MapPin, Truck } from 'lucide-react';

const OrderSummary = ({ cartItems, contactData, deliveryData, onBack, onPlaceOrder, isProcessing }) => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = deliveryData.deliveryMethod === 'express' ? 15 : 0;
  const tax = subtotal * 0.08; // 8% tax for demo
  const total = subtotal + shipping + tax;

  return (
    <div className="space-y-6">
      {/* Order Items */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <Package className="w-5 h-5 text-primary-600" />
          Order Items
        </h2>

        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.cartItemId} className="flex gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <div className="flex gap-2 text-sm text-gray-500 mt-1">
                  {item.color && <span>Color: {item.color}</span>}
                  {item.size && <span>Size: {item.size}</span>}
                  <span>Qty: {item.quantity}</span>
                </div>
              </div>
              <p className="font-semibold text-gray-900">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary-600" />
          Contact Information
        </h2>
        <div className="space-y-2 text-gray-700">
          <p>
            {contactData.firstName} {contactData.lastName}
          </p>
          <p>{contactData.email}</p>
          <p>{contactData.phone}</p>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary-600" />
          Delivery Address
        </h2>
        <div className="space-y-2 text-gray-700">
          <p>{deliveryData.address}</p>
          <p>
            {deliveryData.city}, {deliveryData.zipCode}
          </p>
          <p>{deliveryData.country}</p>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary-600" />
          <div>
            <p className="font-medium text-gray-900">
              {deliveryData.deliveryMethod === 'express'
                ? 'Express Delivery'
                : 'Standard Delivery'}
            </p>
            <p className="text-sm text-gray-600">
              {deliveryData.deliveryMethod === 'express'
                ? '2-3 business days'
                : '5-7 business days'}
            </p>
          </div>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Order Total
        </h2>

        <div className="space-y-3">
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
            <span>Tax (8%)</span>
            <span className="font-medium">{formatPrice(tax)}</span>
          </div>

          <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline">
            <span className="text-lg font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-primary-600">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Demo Mode:</strong> No real payment will be processed. This is
          a demonstration of the checkout flow.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={onBack}
          disabled={isProcessing}
        >
          Back
        </Button>
        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={onPlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : 'Place Order (Demo)'}
        </Button>
      </div>
    </div>
  );
};

export default OrderSummary;
