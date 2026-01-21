import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Text */}
        <div className="text-center mb-16 mx-auto">
          <h4 className="text-gray-900 uppercase tracking-[0.3em] text-lg font-light mb-2">INSPIRED BY YOUR</h4>
          <h2 
            className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-wide bg-clip-text text-transparent bg-cover bg-center"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1000&q=80")',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            PASSION
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Brand Story & Stats */}
          <div className="bg-gray-100 p-10 h-full flex flex-col justify-center">
            <h3 className="text-2xl font-light mb-2">what you need</h3>
            <h2 className="text-3xl font-bold mb-6">TO KNOW <span className="font-light">ABOUT US</span></h2>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Our studio was founded with a simple idea: Create timeless clothing that makes you feel confident. 
              We believe in quality, sustainability, and the power of individual style. Every piece is crafted 
              with care and attention to detail.
            </p>
            
            <div className="grid grid-cols-3 gap-8 text-center border-t border-gray-300 pt-8">
              <div>
                <span className="block text-3xl font-bold text-red-500">485</span>
                <span className="text-xs uppercase tracking-wide text-gray-500">Happy Clients</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-red-500">485</span>
                <span className="text-xs uppercase tracking-wide text-gray-500">Amazing Clothes</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-red-500">26</span>
                <span className="text-xs uppercase tracking-wide text-gray-500">Local Stores</span>
              </div>
            </div>
          </div>

          {/* Promo Banner */}
          <div className="relative h-full min-h-[400px] overflow-hidden">
             <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop")' }}
            ></div>
            <div className="absolute inset-0 bg-white/10"></div>
            <div className="absolute top-10 right-10 text-right">
              <h2 className="text-6xl font-bold text-red-500">-20%</h2>
              <p className="text-xl font-light text-gray-800">for all</p>
              <h3 className="text-4xl font-bold text-gray-900 uppercase">DRESSES</h3>
              <p className="text-xs mt-2 text-gray-600 italic">*Limited time offer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
