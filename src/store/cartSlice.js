import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { addOrderToBuyer } from '../services/buyerService';
import { auth } from '../config/firebase';

const initialState = {
  items: []
};

// Async thunk for checkout
export const checkout = createAsyncThunk(
  'cart/checkout',
  async (shippingInfo, { getState, dispatch }) => {
    const state = getState();
    const items = state.cart.items;
    const currentUser = auth.currentUser;
    
    if (items.length === 0) {
      throw new Error('Cart is empty');
    }

    try {
      // Simulate order processing
      const orderNumber = `ORD-${Date.now()}`;
      
      // Format items with all details for the order
      const formattedItems = items.map(item => ({
        id: item.id,
        name: item.name,
        category: item.category,
        price: parseFloat(item.price.toString().replace(',', '.')),
        originalPrice: item.originalPrice ? parseFloat(item.originalPrice.toString().replace(',', '.')) : null,
        selectedSize: item.selectedSize || 'N/A',
        quantity: item.quantity,
        deliveryFee: item['frais de livraison'] ? 
          parseFloat(item['frais de livraison'].toString().replace(',', '.')) : 0,
        subtotal: parseFloat(item.price.toString().replace(',', '.')) * item.quantity,
        totalWithDelivery: (parseFloat(item.price.toString().replace(',', '.')) * item.quantity) + 
          (item['frais de livraison'] ? parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0)
      }));
      
      const totalAmount = items.reduce((total, item) => {
        const basePrice = parseFloat(item.price.toString().replace(',', '.')) * item.quantity;
        const deliveryFee = item['frais de livraison'] ? 
          parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
        return total + basePrice + deliveryFee;
      }, 0);

      const orderData = {
        orderNumber,
        items: formattedItems,
        total: totalAmount,
        shippingInfo: {
          ...shippingInfo,
          email: shippingInfo.email || currentUser?.email || ''
        },
        paymentIntentId: shippingInfo.paymentIntentId,
        paymentStatus: shippingInfo.paymentStatus || 'succeeded',
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      console.log('📦 Order created with full details:', orderData);
      console.log('📦 Items breakdown:', formattedItems);
      console.log('👤 Current user:', currentUser);
      console.log('👤 Current user UID:', currentUser?.uid);
      console.log('👤 Current user email:', currentUser?.email);
      
      // Save order to Firebase Buyers collection if user is logged in
      let savedOrder = null;
      if (currentUser) {
        console.log('✅ User is authenticated, saving order to Buyers collection...');
        try {
          savedOrder = await addOrderToBuyer(currentUser.uid, orderData);
          console.log('✅ Order saved to Buyers collection with participation codes:', savedOrder);
        } catch (error) {
          console.error('❌ Error saving order to Buyers collection:', error);
          console.error('❌ Error details:', error.message);
          // Continue even if Firebase save fails
        }
      } else {
        console.warn('⚠️ User is NOT authenticated - order will NOT be saved to Buyers collection');
        console.warn('⚠️ User needs to be logged in to save orders and get participation codes');
      }
      
      // Clear cart after successful order
      dispatch(clearCart());
      
      console.log('📦 Returning order data:', {
        orderNumber,
        participationCodes: savedOrder?.participationCodes || [],
        userAuthenticated: !!currentUser
      });
      
      return {
        orderNumber,
        participationCodes: savedOrder?.participationCodes || []
      };
    } catch (error) {
      console.error('Error during checkout:', error);
      throw error;
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      
      // Check if product with same ID and size already exists
      const existingItem = state.items.find(item => 
        item.id === product.id && 
        item.selectedSize === product.selectedSize
      );
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // Add new item with all details organized
        const cartItem = {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice,
          'frais de livraison': product['frais de livraison'],
          totalPrice: product.totalPrice,
          selectedSize: product.selectedSize || null,
          picture: product.picture,
          image: product.image,
          quantity: 1,
          // Add timestamp for order reference
          addedAt: new Date().toISOString()
        };
        
        state.items.push(cartItem);
      }
    },
    
    removeFromCart: (state, action) => {
      const { id, selectedSize } = action.payload;
      // Remove item matching both id and size
      state.items = state.items.filter(item => 
        !(item.id === id && item.selectedSize === selectedSize)
      );
    },
    
    updateQuantity: (state, action) => {
      const { id, selectedSize, quantity } = action.payload;
      // Find item matching both id and size
      const item = state.items.find(item => 
        item.id === id && item.selectedSize === selectedSize
      );
      
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => 
            !(item.id === id && item.selectedSize === selectedSize)
          );
        } else {
          item.quantity = quantity;
        }
      }
    },
    
    clearCart: (state) => {
      state.items = [];
    },
    
    // Additional helper actions
    incrementQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;
      const item = state.items.find(item => 
        item.id === id && item.selectedSize === selectedSize
      );
      if (item) {
        item.quantity += 1;
      }
    },
    
    decrementQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;
      const item = state.items.find(item => 
        item.id === id && item.selectedSize === selectedSize
      );
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(item => 
            !(item.id === id && item.selectedSize === selectedSize)
          );
        }
      }
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  incrementQuantity,
  decrementQuantity
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;

export const selectTotalItems = (state) => {
  return state.cart.items.reduce((total, item) => total + item.quantity, 0);
};

export const selectTotalPrice = (state) => {
  const isEligibleForFreeShipping = selectFreeShippingEligible(state);
  
  return state.cart.items.reduce((total, item) => {
    const basePrice = parseFloat(item.price.toString().replace(',', '.')) * item.quantity;
    // Only add delivery fee if not eligible for free shipping
    const deliveryFee = !isEligibleForFreeShipping && item['frais de livraison'] ? 
      parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
    return total + basePrice + deliveryFee;
  }, 0);
};

// Helper function to determine product type and calculate tickets based on exact regulations
const getTicketsForProduct = (product) => {
  const name = product.name?.toLowerCase() || '';
  const category = product.category?.toLowerCase() || '';
  
  // T-Shirt DES AILES POUR TOUS: 1 droit de participation per item
  if (category === 'tshirt' || name.includes('t-shirt') || name.includes('tshirt') || name.includes('des ailes pour tous')) {
    return 1;
  }
  
  // Mystery Box Foot/Top14/F1: 2 droits de participation per item
  if (category === 'mystery' || name.includes('mystery box')) {
    if (name.includes('mystery box foot') || name.includes('mystery box top14') || name.includes('mystery box f1')) {
      return 2;
    }
    // Mystery Box NBA: 3 droits de participation per item
    if (name.includes('mystery box nba')) {
      return 3;
    }
    // Default mystery box: 2 droits de participation
    return 2;
  }
  
  // Default: 1 droit de participation per item
  return 1;
};

export const selectTotalTickets = (state) => {
  return state.cart.items.reduce((total, item) => {
    const ticketsPerItem = getTicketsForProduct(item);
    return total + (ticketsPerItem * item.quantity);
  }, 0);
};

// Get detailed ticket breakdown for display based on exact regulations
export const selectTicketBreakdown = (state) => {
  const breakdown = {
    tshirts: { count: 0, tickets: 0, label: 'T-Shirt DES AILES POUR TOUS' },
    mysteryBoxFoot: { count: 0, tickets: 0, label: 'Mystery Box Foot/Top14/F1' },
    mysteryBoxNBA: { count: 0, tickets: 0, label: 'Mystery Box NBA' },
    mysteryBoxOther: { count: 0, tickets: 0, label: 'Autres Mystery Box' },
    total: 0
  };

  state.cart.items.forEach(item => {
    const name = item.name?.toLowerCase() || '';
    const category = item.category?.toLowerCase() || '';
    const quantity = item.quantity;
    
    // T-Shirt DES AILES POUR TOUS: 1 droit de participation
    if (category === 'tshirt' || name.includes('t-shirt') || name.includes('tshirt') || name.includes('des ailes pour tous')) {
      breakdown.tshirts.count += quantity;
      breakdown.tshirts.tickets += quantity * 1;
    } 
    // Mystery Box categories
    else if (category === 'mystery' || name.includes('mystery box')) {
      if (name.includes('mystery box nba')) {
        breakdown.mysteryBoxNBA.count += quantity;
        breakdown.mysteryBoxNBA.tickets += quantity * 3;
      } else if (name.includes('mystery box foot') || name.includes('mystery box top14') || name.includes('mystery box f1')) {
        breakdown.mysteryBoxFoot.count += quantity;
        breakdown.mysteryBoxFoot.tickets += quantity * 2;
      } else {
        breakdown.mysteryBoxOther.count += quantity;
        breakdown.mysteryBoxOther.tickets += quantity * 2;
      }
    }
  });

  breakdown.total = breakdown.tshirts.tickets + breakdown.mysteryBoxFoot.tickets + 
                   breakdown.mysteryBoxNBA.tickets + breakdown.mysteryBoxOther.tickets;
  
  return breakdown;
};

export const selectCartItemCount = (state) => state.cart.items.length;

// Check if free shipping applies (2+ articles or promo code)
export const selectFreeShippingEligible = (state) => {
  const totalItems = state.cart.items.reduce((total, item) => total + item.quantity, 0);
  return totalItems >= 2;
};

// Calculate shipping cost
export const selectShippingCost = (state) => {
  const isEligible = selectFreeShippingEligible(state);
  if (isEligible) return 0;
  
  // Calculate shipping cost for individual items
  return state.cart.items.reduce((total, item) => {
    const deliveryFee = item['frais de livraison'] ? 
      parseFloat(item['frais de livraison'].toString().replace(',', '.')) * item.quantity : 0;
    return total + deliveryFee;
  }, 0);
};

export default cartSlice.reducer;
