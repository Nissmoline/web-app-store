import { Minus, Plus, X } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const navigate = useNavigate();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(item.cartItemId, newQuantity);
  };

  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 last:border-0">
      {/* Product Image */}
      <div
        onClick={() => navigate(`/product/${item.slug}`)}
        className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div
            onClick={() => navigate(`/product/${item.slug}`)}
            className="cursor-pointer hover:text-primary-600 transition-colors"
          >
            <h3 className="font-semibold text-gray-900">{item.name}</h3>
            <div className="flex gap-2 text-sm text-gray-500 mt-1">
              {item.color && <span>Color: {item.color}</span>}
              {item.size && <span>Size: {item.size}</span>}
            </div>
          </div>

          {/* Remove Button */}
          <button
            onClick={() => onRemove(item.cartItemId)}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
            aria-label="Remove item"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Price and Quantity */}
        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="p-2 hover:bg-gray-100 transition-colors rounded-l-lg"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="p-2 hover:bg-gray-100 transition-colors rounded-r-lg"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-bold text-gray-900">
              {formatPrice(item.price * item.quantity)}
            </p>
            {item.quantity > 1 && (
              <p className="text-sm text-gray-500">
                {formatPrice(item.price)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
