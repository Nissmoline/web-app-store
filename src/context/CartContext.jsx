import { createContext, useContext, useReducer, useEffect } from 'react';
import { calculateTotal, getItemCount } from '../utils/helpers';

const CartContext = createContext();

// Action types
const ADD_TO_CART = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';
const LOAD_CART = 'LOAD_CART';

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const { product, options = {} } = action.payload;
      const cartItemId = `${product.id}-${options.size || ''}-${options.color || ''}`;

      const existingItem = state.items.find(item => item.cartItemId === cartItemId);

      if (existingItem) {
        // Update quantity if item already exists
        const updatedItems = state.items.map(item =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return { ...state, items: updatedItems };
      } else {
        // Add new item
        const newItem = {
          cartItemId,
          id: product.id,
          name: product.name,
          slug: product.slug,
          price: product.price,
          image: product.images[0],
          quantity: 1,
          ...options,
        };
        return { ...state, items: [...state.items, newItem] };
      }
    }

    case REMOVE_FROM_CART: {
      const filteredItems = state.items.filter(
        item => item.cartItemId !== action.payload
      );
      return { ...state, items: filteredItems };
    }

    case UPDATE_QUANTITY: {
      const { cartItemId, quantity } = action.payload;

      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        const filteredItems = state.items.filter(
          item => item.cartItemId !== cartItemId
        );
        return { ...state, items: filteredItems };
      }

      const updatedItems = state.items.map(item =>
        item.cartItemId === cartItemId
          ? { ...item, quantity }
          : item
      );
      return { ...state, items: updatedItems };
    }

    case CLEAR_CART: {
      return { ...state, items: [] };
    }

    case LOAD_CART: {
      return { ...state, items: action.payload };
    }

    default:
      return state;
  }
};

// Initial state
const initialState = {
  items: [],
};

// Cart provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('modernstore-cart');
      if (savedCart) {
        const items = JSON.parse(savedCart);
        dispatch({ type: LOAD_CART, payload: items });
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('modernstore-cart', JSON.stringify(state.items));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }, [state.items]);

  // Cart actions
  const addToCart = (product, options) => {
    dispatch({ type: ADD_TO_CART, payload: { product, options } });
  };

  const removeFromCart = (cartItemId) => {
    dispatch({ type: REMOVE_FROM_CART, payload: cartItemId });
  };

  const updateQuantity = (cartItemId, quantity) => {
    dispatch({ type: UPDATE_QUANTITY, payload: { cartItemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: CLEAR_CART });
  };

  // Computed values
  const total = calculateTotal(state.items);
  const itemCount = getItemCount(state.items);

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
