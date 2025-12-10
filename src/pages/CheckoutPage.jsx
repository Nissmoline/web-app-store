import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CheckoutSteps from '../components/checkout/CheckoutSteps';
import ContactForm from '../components/checkout/ContactForm';
import DeliveryOptions from '../components/checkout/DeliveryOptions';
import OrderSummary from '../components/checkout/OrderSummary';
import { generateOrderNumber } from '../utils/helpers';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [contactData, setContactData] = useState({});
  const [deliveryData, setDeliveryData] = useState({});
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0 && !orderComplete) {
      navigate('/cart');
    }
  }, [items, orderComplete, navigate]);

  const handleContactNext = (data) => {
    setContactData(data);
    setCurrentStep(2);
    window.scrollTo(0, 0);
  };

  const handleDeliveryNext = (data) => {
    setDeliveryData(data);
    setCurrentStep(3);
    window.scrollTo(0, 0);
  };

  const handleDeliveryBack = () => {
    setCurrentStep(1);
    window.scrollTo(0, 0);
  };

  const handleReviewBack = () => {
    setCurrentStep(2);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    // Simulate order processing
    setTimeout(() => {
      const orderNum = generateOrderNumber();
      setOrderNumber(orderNum);
      setOrderComplete(true);
      clearCart();
      setIsProcessing(false);
      window.scrollTo(0, 0);
    }, 2000);
  };

  // Order Confirmation Screen
  if (orderComplete) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Thank you for your demo order. Your order number is:
          </p>

          <div className="bg-gray-50 rounded-lg px-6 py-4 mb-8 inline-block">
            <p className="text-2xl font-mono font-bold text-primary-600">
              {orderNumber}
            </p>
          </div>

          <div className="space-y-4 text-left max-w-lg mx-auto mb-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-sm text-blue-800">
              <strong>Demo Mode:</strong> This is a demonstration order. In a real
              e-commerce store, you would receive:
            </p>
            <ul className="text-sm text-blue-800 space-y-2 ml-4 list-disc">
              <li>Order confirmation email</li>
              <li>Payment receipt</li>
              <li>Shipping tracking information</li>
              <li>Estimated delivery date</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/')}
            >
              Back to Home
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/catalog')}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Checkout
        </h1>
        <p className="text-gray-600">Complete your order in a few simple steps</p>
      </div>

      {/* Checkout Steps Indicator */}
      <CheckoutSteps currentStep={currentStep} />

      {/* Step Content */}
      <div className="mb-8">
        {currentStep === 1 && (
          <ContactForm onNext={handleContactNext} initialData={contactData} />
        )}

        {currentStep === 2 && (
          <DeliveryOptions
            onNext={handleDeliveryNext}
            onBack={handleDeliveryBack}
            initialData={deliveryData}
          />
        )}

        {currentStep === 3 && (
          <OrderSummary
            cartItems={items}
            contactData={contactData}
            deliveryData={deliveryData}
            onBack={handleReviewBack}
            onPlaceOrder={handlePlaceOrder}
            isProcessing={isProcessing}
          />
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
