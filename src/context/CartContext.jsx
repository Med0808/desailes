import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
};

const initialState = {
  items: []
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getTotalPrice = () => {
    return state.items.reduce((total, item) => {
      const basePrice = parseFloat(item.price.toString().replace(',', '.')) * item.quantity;
      const deliveryFee = item['frais de livraison'] ? parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
      return total + basePrice + deliveryFee;
    }, 0);
  };

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalTickets = () => {
    return state.items.reduce((total, item) => {
      // Chaque t-shirt donne 1 ticket, avec bonus pour 5+ t-shirts
      const tickets = item.quantity;
      const bonus = item.quantity >= 5 ? Math.floor(item.quantity / 5) : 0;
      return total + tickets + bonus;
    }, 0);
  };

  const generateTicketCode = () => {
    // Génère un code de ticket unique
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `TKT-${timestamp}-${random}`.toUpperCase();
  };

  // Simple checkout without Firebase
  const checkout = async (shippingInfo) => {
    if (state.items.length === 0) {
      throw new Error('Cart is empty');
    }

    try {
      // Simulate order processing
      const orderNumber = `ORD-${Date.now()}`;
      const orderData = {
        orderNumber,
        items: state.items,
        total: getTotalPrice(),
        shippingInfo,
        status: 'pending',
        createdAt: new Date()
      };

      console.log('Order created:', orderData);
      
      // Clear cart after successful order
      clearCart();
      
      return orderNumber;
    } catch (error) {
      console.error('Error during checkout:', error);
      throw error;
    }
  };

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    getTotalTickets,
    generateTicketCode,
    checkout
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
