import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold font-serif tracking-wider">
              69 CLOTHING
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-800 hover:text-accent font-medium transition">HOME</Link>
            <Link to="/features" className="text-gray-600 hover:text-accent font-medium transition">FEATURES</Link>
            <Link to="/collections" className="text-gray-600 hover:text-accent font-medium transition">COLLECTIONS</Link>
            <Link to="/shop" className="text-gray-600 hover:text-accent font-medium transition">SHOP ONLINE</Link>
            <Link to="/about" className="text-gray-600 hover:text-accent font-medium transition">ABOUT US</Link>
            <Link to="/lifestyle" className="text-gray-600 hover:text-accent font-medium transition">LIFESTYLE</Link>
          </div>

          {/* Cart & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer">
              <FaShoppingCart className="text-xl text-gray-800" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </div>
            
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none">
                {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-gray-800 hover:text-accent">HOME</Link>
            <Link to="/features" className="block px-3 py-2 text-gray-600 hover:text-accent">FEATURES</Link>
            <Link to="/collections" className="block px-3 py-2 text-gray-600 hover:text-accent">COLLECTIONS</Link>
            <Link to="/shop" className="block px-3 py-2 text-gray-600 hover:text-accent">SHOP ONLINE</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-600 hover:text-accent">ABOUT US</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
