import React, { useContext } from 'react';
import ProductCard from './ProductCard';
import { ShopContext } from '../context/ShopContext';

const Arrivals = () => {
  const { products, loading, error } = useContext(ShopContext);

  if (loading) return <div className="text-center py-20">Loading products...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error loading products: {error}</div>;

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-4">Get Dressed!</h4>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-gray-800">ARRIVALS</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
        {products.map((product) => (
          <ProductCard key={product._id || product.id} product={product} />
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <button className="bg-black text-white px-10 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-gray-800 transition duration-300">
          View All Clothes
        </button>
      </div>
    </section>
  );
};

export default Arrivals;

