import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  arrayUnion, 
  arrayRemove,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

/**
 * Generate a unique participation code
 * Format: AILES-XXXX-XXXX where X is alphanumeric
 */
const generateParticipationCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const part1 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  const part2 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `AILES-${part1}-${part2}`;
};

/**
 * Remove undefined values from an object recursively
 */
const cleanObject = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(item => cleanObject(item)).filter(item => item !== undefined);
  } else if (obj !== null && typeof obj === 'object') {
    return Object.entries(obj).reduce((acc, [key, value]) => {
      const cleanedValue = cleanObject(value);
      if (cleanedValue !== undefined) {
        acc[key] = cleanedValue;
      }
      return acc;
    }, {});
  }
  return obj;
};

/**
 * Calculate participation rights based on product details
 */
const calculateParticipationRights = (items) => {
  return items.reduce((total, item) => {
    const price = parseFloat(item.price.toString().replace(',', '.'));
    const category = item.category?.toLowerCase() || '';
    const name = item.name?.toLowerCase() || '';
    
    const isMysteryBox = category.includes('mystery') || name.includes('mystery') || name.includes('box');
    
    let ticketsPerItem = 1;
    if (isMysteryBox && (name.includes('nba') || price >= 60)) {
      ticketsPerItem = 3;
    } else if (isMysteryBox && (name.includes('top14') || name.includes('foot') || name.includes('f1') || (price >= 40 && price < 60))) {
      ticketsPerItem = 2;
    }
    
    return total + (ticketsPerItem * item.quantity);
  }, 0);
};

/**
 * Get or create buyer document
 * @param {string} userId - User ID (from Firebase Auth)
 * @returns {Promise<object>} Buyer document
 */
export const getBuyerDocument = async (userId) => {
  try {
    console.log('🔵 Getting buyer document for userId:', userId);
    const buyerRef = doc(db, 'Buyers', userId);
    const buyerDoc = await getDoc(buyerRef);
    console.log('🔵 Buyer document exists:', buyerDoc.exists());

    if (!buyerDoc.exists()) {
      console.log('🔵 Creating new buyer document...');
      // Create new buyer document with empty arrays
      const newBuyerData = {
        order: [],
        wishlist: [],
        createdAt: serverTimestamp()
      };
      await setDoc(buyerRef, newBuyerData);
      console.log('✅ New buyer document created');
      return { id: userId, ...newBuyerData };
    }

    const data = buyerDoc.data();
    console.log('🔵 Buyer document data:', data);
    return { id: buyerDoc.id, ...data };
  } catch (error) {
    console.error('❌ Error getting/creating buyer document:', error);
    console.error('❌ Error details:', error.message);
    throw error;
  }
};

/**
 * Add order to buyer's orders
 * @param {string} userId - User ID
 * @param {object} orderData - Order data
 * @returns {Promise<object>} Order with participation codes
 */
export const addOrderToBuyer = async (userId, orderData) => {
  try {
    console.log('🔵 Starting addOrderToBuyer for userId:', userId);
    console.log('🔵 Order data:', orderData);
    
    const buyerRef = doc(db, 'Buyers', userId);
    
    // First, ensure the buyer document exists
    const buyerDoc = await getDoc(buyerRef);
    console.log('🔵 Buyer document exists:', buyerDoc.exists());
    
    if (!buyerDoc.exists()) {
      console.log('🔵 Creating new buyer document...');
      await setDoc(buyerRef, {
        order: [],
        wishlist: [],
        createdAt: serverTimestamp()
      });
      console.log('✅ Buyer document created');
    }
    
    // Calculate participation rights
    const participationRights = calculateParticipationRights(orderData.items);
    console.log('🔵 Calculated participation rights:', participationRights);
    
    // Generate participation codes
    const participationCodes = Array.from(
      { length: participationRights }, 
      () => generateParticipationCode()
    );
    console.log('🔵 Generated participation codes:', participationCodes);

    // Prepare order object to store
    // Note: serverTimestamp() cannot be used inside arrayUnion(), so we use ISO string instead
    const orderToSave = {
      orderNumber: orderData.orderNumber,
      items: orderData.items,
      total: orderData.total,
      shippingInfo: orderData.shippingInfo,
      paymentIntentId: orderData.paymentIntentId || '',
      paymentStatus: orderData.paymentStatus || 'succeeded',
      'code participation': participationCodes, // Using existing field name
      participationRights: participationRights,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    console.log('🔵 Order to save (before cleaning):', orderToSave);
    
    // Clean the object to remove any undefined values
    const cleanedOrder = cleanObject(orderToSave);
    console.log('🔵 Order to save (after cleaning):', cleanedOrder);

    // Add order to the orders array
    await updateDoc(buyerRef, {
      order: arrayUnion(cleanedOrder)
    });

    console.log('✅ Order successfully added to Buyers collection!');
    console.log('✅ Order number:', orderData.orderNumber);
    console.log('✅ Participation codes:', participationCodes);
    console.log('✅ Participation rights:', participationRights);

    return {
      ...orderToSave,
      participationCodes // Keep this for compatibility with checkout
    };
  } catch (error) {
    console.error('❌ Error adding order to buyer:', error);
    console.error('❌ Error details:', error.message);
    console.error('❌ Error stack:', error.stack);
    throw error;
  }
};

/**
 * Get buyer's orders
 * @param {string} userId - User ID
 * @returns {Promise<array>} Array of orders
 */
export const getBuyerOrders = async (userId) => {
  try {
    console.log('🔵 Getting orders for user:', userId);
    const buyerDoc = await getBuyerDocument(userId);
    console.log('🔵 Buyer document retrieved:', buyerDoc);
    console.log('🔵 Orders in document:', buyerDoc.order);
    const orders = buyerDoc.order || [];
    console.log('🔵 Returning orders:', orders.length, 'orders');
    return orders;
  } catch (error) {
    console.error('❌ Error getting buyer orders:', error);
    throw error;
  }
};

/**
 * Get all participation codes for a buyer
 * @param {string} userId - User ID
 * @returns {Promise<array>} Array of all participation codes
 */
export const getBuyerParticipationCodes = async (userId) => {
  try {
    const orders = await getBuyerOrders(userId);
    const allCodes = [];
    
    orders.forEach(order => {
      const codes = order['code participation'] || order.participationCodes || [];
      if (codes && codes.length > 0) {
        codes.forEach(code => {
          allCodes.push({
            code,
            orderNumber: order.orderNumber,
            orderDate: order.createdAt,
            participationRights: order.participationRights || 1,
            used: false
          });
        });
      }
    });
    
    return allCodes;
  } catch (error) {
    console.error('Error getting participation codes:', error);
    throw error;
  }
};

/**
 * Calculate total spent by buyer
 * @param {string} userId - User ID
 * @returns {Promise<number>} Total amount spent
 */
export const getBuyerTotalSpent = async (userId) => {
  try {
    const orders = await getBuyerOrders(userId);
    return orders.reduce((total, order) => total + (order.total || 0), 0);
  } catch (error) {
    console.error('Error calculating total spent:', error);
    throw error;
  }
};

/**
 * Update buyer profile fields in Firestore (Buyers collection)
 * @param {string} userId - User ID
 * @param {object} profile - Partial profile { displayName, email, phone, address, city, zipCode }
 * @returns {Promise<void>}
 */
export const updateBuyerProfile = async (userId, profile) => {
  try {
    const buyerRef = doc(db, 'Buyers', userId);
    // Ensure the buyer document exists
    const buyerDoc = await getDoc(buyerRef);
    if (!buyerDoc.exists()) {
      await getBuyerDocument(userId);
    }

    const payload = cleanObject({
      displayName: profile.displayName,
      email: profile.email,
      phone: profile.phone,
      address: profile.address,
      city: profile.city,
      zipCode: profile.zipCode,
      updatedAt: serverTimestamp()
    });

    await updateDoc(buyerRef, payload);
  } catch (error) {
    console.error('Error updating buyer profile:', error);
    throw error;
  }
};

/**
 * Add item to buyer's wishlist
 * @param {string} userId - User ID
 * @param {object} product - Product to add to wishlist
 * @returns {Promise<void>}
 */
export const addToWishlist = async (userId, product) => {
  try {
    const buyerRef = doc(db, 'Buyers', userId);
    
    // Check if buyer document exists, create if not
    const buyerDoc = await getDoc(buyerRef);
    if (!buyerDoc.exists()) {
      await getBuyerDocument(userId);
    }

    const wishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      picture: product.picture || product.image,
      category: product.category,
      addedAt: new Date().toISOString()
    };

    await updateDoc(buyerRef, {
      wishlist: arrayUnion(wishlistItem)
    });

    console.log('Added to wishlist:', wishlistItem);
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    throw error;
  }
};

/**
 * Remove item from buyer's wishlist
 * @param {string} userId - User ID
 * @param {string} productId - Product ID to remove
 * @returns {Promise<void>}
 */
export const removeFromWishlist = async (userId, productId) => {
  try {
    const buyerRef = doc(db, 'Buyers', userId);
    const buyerDoc = await getDoc(buyerRef);
    
    if (buyerDoc.exists()) {
      const wishlist = buyerDoc.data().wishlist || [];
      const updatedWishlist = wishlist.filter(item => item.id !== productId);
      
      await updateDoc(buyerRef, {
        wishlist: updatedWishlist
      });

      console.log('Removed from wishlist:', productId);
    }
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    throw error;
  }
};

/**
 * Get buyer's wishlist
 * @param {string} userId - User ID
 * @returns {Promise<array>} Array of wishlist items
 */
export const getBuyerWishlist = async (userId) => {
  try {
    const buyerDoc = await getBuyerDocument(userId);
    return buyerDoc.wishlist || [];
  } catch (error) {
    console.error('Error getting wishlist:', error);
    throw error;
  }
};

/**
 * Check if item is in wishlist
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @returns {Promise<boolean>} True if item is in wishlist
 */
export const isInWishlist = async (userId, productId) => {
  try {
    const wishlist = await getBuyerWishlist(userId);
    return wishlist.some(item => item.id === productId);
  } catch (error) {
    console.error('Error checking wishlist:', error);
    return false;
  }
};

