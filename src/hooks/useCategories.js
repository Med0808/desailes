import { useState, useEffect } from 'react';
import { categories } from '../data/dummyData';

export const useCategories = () => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate async loading
    const timer = setTimeout(() => {
      setCategoriesData(categories);
      setLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return { categories: categoriesData, loading, error };
};
