import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  query, 
  where, 
  orderBy,
  limit,
  startAfter
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Collection reference
const productsCollection = collection(db, 'Products');

// Helper function to parse size field
const parseSizes = (sizeString) => {
  if (!sizeString) return [];
  if (Array.isArray(sizeString)) return sizeString;
  
  // Handle string format like: "S", "M", "L", "XL"
  try {
    // Remove quotes and split by comma
    const cleaned = sizeString.replace(/"/g, '').replace(/'/g, '');
    return cleaned.split(',').map(s => s.trim()).filter(s => s.length > 0);
  } catch (error) {
    console.error('Error parsing sizes:', error);
    return [];
  }
};

/**
 * Get all products from Firebase
 * @returns {Promise<Array>} Array of products
 */
export const getAllProducts = async () => {
  try {
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      const productData = doc.data();
      // Parse sizes if they exist
      if (productData.size) {
        productData.size = parseSizes(productData.size);
      }
      
      // Convert 'frais de livraison' from string to number if it exists
      if (productData['frais de livraison'] && typeof productData['frais de livraison'] === 'string') {
        productData['frais de livraison'] = parseFloat(productData['frais de livraison'].replace(',', '.'));
      }
      
      // Debug: Log T-shirt noir product data
      if (productData.name && productData.name.includes('noir')) {
        console.log('T-shirt noir product data:', {
          id: doc.id,
          name: productData.name,
          'frais de livraison': productData['frais de livraison'],
          deliveryFee: productData.deliveryFee,
          allFields: Object.keys(productData)
        });
      }
      
      products.push({
        id: doc.id,
        ...productData
      });
    });
    
    return products;
  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }
};

/**
 * Get a single product by ID
 * @param {string} productId - The product ID
 * @returns {Promise<Object|null>} Product object or null if not found
 */
export const getProductById = async (productId) => {
  try {
    const productDoc = doc(db, 'Products', productId);
    const productSnapshot = await getDoc(productDoc);
    
    if (productSnapshot.exists()) {
      const productData = productSnapshot.data();
      // Parse sizes if they exist
      if (productData.size) {
        productData.size = parseSizes(productData.size);
      }
      
      // Convert 'frais de livraison' from string to number if it exists
      if (productData['frais de livraison'] && typeof productData['frais de livraison'] === 'string') {
        productData['frais de livraison'] = parseFloat(productData['frais de livraison'].replace(',', '.'));
      }
      
      return {
        id: productSnapshot.id,
        ...productData
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting product:', error);
    throw error;
  }
};

/**
 * Get products by category
 * @param {string} categoryId - The category ID
 * @returns {Promise<Array>} Array of products in the category
 */
export const getProductsByCategory = async (categoryId) => {
  try {
    const q = query(
      productsCollection,
      where('categoryId', '==', categoryId)
    );
    
    const querySnapshot = await getDocs(q);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      const productData = doc.data();
      // Parse sizes if they exist
      if (productData.size) {
        productData.size = parseSizes(productData.size);
      }
      
      products.push({
        id: doc.id,
        ...productData
      });
    });
    
    return products;
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw error;
  }
};

/**
 * Get featured products
 * @returns {Promise<Array>} Array of featured products
 */
export const getFeaturedProducts = async () => {
  try {
    const q = query(
      productsCollection,
      where('featured', '==', true)
    );
    
    const querySnapshot = await getDocs(q);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      const productData = doc.data();
      // Parse sizes if they exist
      if (productData.size) {
        productData.size = parseSizes(productData.size);
      }
      
      products.push({
        id: doc.id,
        ...productData
      });
    });
    
    return products;
  } catch (error) {
    console.error('Error getting featured products:', error);
    throw error;
  }
};

/**
 * Get products with pagination
 * @param {number} pageSize - Number of products per page
 * @param {string} lastDocId - ID of the last document for pagination
 * @returns {Promise<Object>} Object containing products and pagination info
 */
export const getProductsPaginated = async (pageSize = 10, lastDocId = null) => {
  try {
    let q = query(productsCollection, orderBy('name'), limit(pageSize));
    
    // Add pagination if lastDocId is provided
    if (lastDocId) {
      const lastDoc = doc(db, 'Products', lastDocId);
      const lastDocSnapshot = await getDoc(lastDoc);
      if (lastDocSnapshot.exists()) {
        q = query(productsCollection, orderBy('name'), startAfter(lastDocSnapshot), limit(pageSize));
      }
    }
    
    const querySnapshot = await getDocs(q);
    const products = [];
    
    querySnapshot.forEach((doc) => {
      products.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return {
      products,
      hasMore: products.length === pageSize,
      lastDocId: products.length > 0 ? products[products.length - 1].id : null
    };
  } catch (error) {
    console.error('Error getting paginated products:', error);
    throw error;
  }
};
