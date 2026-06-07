import { useState, useEffect } from 'react';
import { categories } from '../data';

export default function Categories() {
  const [highlightedCategory, setHighlightedCategory] = useState<string | null>(null);

  useEffect(() => {
    const handleHighlight = (e: Event) => {
      const catName = (e as CustomEvent).detail?.category;
      if (catName) {
        setHighlightedCategory(catName);
        const timer = setTimeout(() => {
          setHighlightedCategory(null);
        }, 3200); // highlight visual flare for 3.2 seconds
        return () => clearTimeout(timer);
      }
    };
    window.addEventListener('highlight-category', handleHighlight);
    return () => window.removeEventListener('highlight-category', handleHighlight);
  }, []);

  return (
    <section id="categories" className="py-20 bg-soft-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-luxury-black mb-4">Shop by Category</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const isHighlighted = highlightedCategory?.toLowerCase() === category.name.toLowerCase();
            return (
              <div 
                key={category.id} 
                id={`category-card-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { category: category.name } }))}
                className={`relative group cursor-pointer overflow-hidden bg-white shadow-xl rounded-xl transition-all duration-500 ${
                  isHighlighted 
                    ? 'ring-4 ring-premium-gold scale-105 shadow-[0_0_30px_rgba(206,163,53,0.85)] z-10 border-2 border-premium-gold translate-y-[-8px]' 
                    : 'hover:shadow-2xl hover:translate-y-[-4px]'
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors duration-300"></div>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center justify-end h-2/3">
                  <h3 className="text-pure-white font-heading text-lg md:text-xl font-semibold tracking-wide flex flex-col items-center group-hover:text-premium-gold transition-colors duration-300 text-center">
                    {category.name}
                    <span className="w-6 h-px bg-pure-white mt-1.5 group-hover:bg-premium-gold group-hover:w-12 transition-all duration-300"></span>
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
