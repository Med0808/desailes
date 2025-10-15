import { useState, useEffect } from 'react';
import { getAllProducts, getFeaturedProducts, getProductsByCategory } from '../services/firebaseService';

export const useProducts = () => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await getAllProducts();
        setProductsData(products);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products: productsData, loading, error };
};

export const useFeaturedProducts = () => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await getFeaturedProducts();
        setProductsData(products);
      } catch (err) {
        console.error('Error fetching featured products:', err);
        setError(err.message || 'Failed to fetch featured products');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return { products: productsData, loading, error };
};

export const useProductsByCategory = (categoryId) => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!categoryId) {
      setProductsData([]);
      setLoading(false);
      return;
    }

    const fetchProductsByCategory = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await getProductsByCategory(categoryId);
        setProductsData(products);
      } catch (err) {
        console.error('Error fetching products by category:', err);
        setError(err.message || 'Failed to fetch products by category');
      } finally {
        setLoading(false);
      }
    };

    fetchProductsByCategory();
  }, [categoryId]);

  return { products: productsData, loading, error };
};
