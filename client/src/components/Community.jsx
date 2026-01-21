import React from 'react';
import { FaPlay, FaQuoteLeft } from 'react-icons/fa';

const Community = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-4">Be a part of our</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-gray-800">COMMUNITY</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
           {/* Video Section */}
           <div className="relative h-[400px] bg-cover bg-center group cursor-pointer" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop")' }}>
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white pl-1 shadow-lg transform transition-transform group-hover:scale-110">
                 <FaPlay />
               </div>
             </div>
           </div>

           {/* Testimonial Section */}
           <div className="bg-white p-10 h-[400px] flex flex-col justify-center items-center text-center shadow-sm">
             <h3 className="text-2xl font-bold mb-6 text-gray-800 uppercase tracking-widest"><span className="text-red-500">THEY'RE</span> HAPPY</h3>
             <FaQuoteLeft className="text-4xl text-gray-300 mb-6" />
             <p className="text-gray-600 italic mb-6 max-w-md">
               "I absolutely love the quality and style of 69 Clothing. The pieces are unique, comfortable, and always garner compliments. Truly my favorite fashion destination!"
             </p>
             <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="User" className="w-12 h-12 rounded-full object-cover" />
                <div className="text-left">
                  <h4 className="font-bold text-sm">Sarah Mitchell</h4>
                  <p className="text-xs text-gray-500">Fashion Blogger</p>
                </div>
             </div>
           </div>
        </div>
        
        {/* Blog Posts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {[1, 2, 3, 4].map((item) => (
             <div key={item} className="group cursor-pointer">
               <div className="h-64 bg-gray-200 overflow-hidden mb-4">
                  <img 
                    src={`https://images.unsplash.com/photo-${item === 1 ? '1485230946404-61db27525d63' : item === 2 ? '1532453288672-3a27e9be9efd' : item === 3 ? '1483985988355-763728e1935b' : '1515886657613-9f3515b0c78f'}?auto=format&fit=crop&w=500&q=80`} 
                    alt="Blog" 
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  />
               </div>
               <h3 className="text-sm font-bold uppercase tracking-wide mb-2 group-hover:text-red-500 transition-colors">Green is the new black</h3>
               <div className="flex items-center text-xs text-gray-500 space-x-4">
                 <span><i className="far fa-comment"></i> 3</span>
                 <span className="text-red-400">Read More {'>'}</span>
               </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Community;
