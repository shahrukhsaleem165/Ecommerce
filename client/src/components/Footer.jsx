import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <h2 className="text-2xl font-bold font-serif tracking-wider mb-6">69 CLOTHING</h2>
             <p className="text-gray-500 text-sm leading-relaxed mb-6">
               Premium fashion brand designing timeless pieces for the modern individual. Quality, style, and sustainability.
             </p>
             <div className="flex space-x-4">
               <a href="#" className="text-gray-400 hover:text-black transition"><FaFacebookF /></a>
               <a href="#" className="text-gray-400 hover:text-black transition"><FaTwitter /></a>
               <a href="#" className="text-gray-400 hover:text-black transition"><FaInstagram /></a>
               <a href="#" className="text-gray-400 hover:text-black transition"><FaPinterestP /></a>
             </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Information</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition">About Us</a></li>
              <li><a href="#" className="hover:text-black transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-black transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-black transition">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-black transition">Shipping & Delivery</a></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">My Account</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition">My Profile</a></li>
              <li><a href="#" className="hover:text-black transition">My Cart</a></li>
              <li><a href="#" className="hover:text-black transition">Wishlist</a></li>
              <li><a href="#" className="hover:text-black transition">Order History</a></li>
              <li><a href="#" className="hover:text-black transition">Newsletter</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h3>
            <p className="text-gray-500 text-sm mb-4">Subscribe to our newsletter to get the latest news and offers.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black transition"
              />
              <button className="bg-black text-white px-4 py-2 uppercase text-xs font-bold tracking-wider hover:bg-gray-800 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 text-center">
          <p className="text-xs text-gray-400">© 2026 69 Clothing. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
