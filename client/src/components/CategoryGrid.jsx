import React from 'react';

const categories = [
  {
    id: 1,
    title: 'BASICS',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'DRESSES',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'GLOSSY',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'OUTERWEAR',
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=800&q=80',
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="relative group overflow-hidden cursor-pointer h-[400px]">
            {/* Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${category.image})` }}
            ></div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
            
            {/* Button/Label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-3 transform transition-transform duration-300 hover:scale-105">
                <div className="bg-black text-white px-8 py-3 uppercase tracking-widest font-bold text-sm border border-black">
                  {category.title}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
