'use client'

import { createContext, useContext, useEffect, useState } from 'react';
import { allowedClothingSlugs } from '@/data/categoryGroups';

const CategoryContext = createContext();

export const useCategories = () => useContext(CategoryContext);

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products/categories');
        if (!response.ok) throw new Error('Failed to fetch categories');
        const data = await response.json();

        const categorySlugs = data.map(category => category.slug);

        const filteredCategories = categorySlugs.filter(catSlug => allowedClothingSlugs.includes(catSlug));
        setCategories(filteredCategories);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider value={{ categories, loading, error }}>
      {children}
    </CategoryContext.Provider>
  );
};
