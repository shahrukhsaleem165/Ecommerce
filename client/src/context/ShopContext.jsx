import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/products');
      setProducts(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      
      // Fallback for demo purposes if backend is down
      console.warn("Backend unavailable, using fallback data");
      setProducts([
        { _id: '1', name: 'Floral Print Dress', price: 45.00, category: 'Dresses', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80' },
        { _id: '2', name: 'Off The Shoulder Top', price: 35.00, category: 'Tops', image: 'https://images.unsplash.com/photo-1529139574466-a302d2d3f524?auto=format&fit=crop&w=500&q=80' },
        { _id: '3', name: 'Printed Dress', price: 55.00, category: 'Dresses', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=500&q=80' },
        { _id: '4', name: 'Minimalist T-Shirt', price: 25.00, category: 'Basics', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80' },
        { _id: '5', name: 'Summer Hat', price: 15.00, category: 'Accessories', image: 'https://images.unsplash.com/photo-1575424909138-46b05e5919ec?auto=format&fit=crop&w=500&q=80' },
        { _id: '6', name: 'Classic Coat', price: 120.00, category: 'Outerwear', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=500&q=80' },
        { _id: '7', name: 'Denim Jacket', price: 65.00, category: 'Outerwear', image: 'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?auto=format&fit=crop&w=500&q=80' },
        { _id: '8', name: 'Silk Blouse', price: 48.00, category: 'Tops', image: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=500&q=80' },
      ]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ShopContext.Provider value={{ products, loading, error }}>
      {children}
    </ShopContext.Provider>
  );
};
