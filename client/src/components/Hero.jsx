import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative h-screen w-full bg-gray-100 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start text-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h2 className="text-xl md:text-2xl font-light mb-4 tracking-widest uppercase">New Collection 2026</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            MEET YOU <br />
            <span className="text-red-500">THERE*</span>
          </h1>
          <p className="text-lg mb-8 font-light italic text-gray-200">
            *New Store Grand Opening <br /> February 24, 2026
          </p>
          
          <div className="flex space-x-4">
            <Link to="/shop" className="bg-black text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-gray-900 transition duration-300 inline-block">
              Shop Bag
            </Link>
            <Link to="/contact" className="bg-red-600 text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-red-700 transition duration-300 inline-block">
              Submit
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
