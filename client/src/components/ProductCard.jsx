import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  return (
    <div className="group relative">
      <div className="aspect-w-3 aspect-h-4 w-full overflow-hidden bg-gray-200 relative h-[400px]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
        />
        {/* Hover Add to Cart Button */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
           <button className="bg-black text-white px-6 py-2 uppercase text-xs font-bold tracking-wider hover:bg-red-600 transition-colors w-full flex items-center justify-center gap-2">
             <FaShoppingCart /> Add to Cart
           </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm text-gray-700 font-medium uppercase tracking-wide">
            <a href="#">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-red-500">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
