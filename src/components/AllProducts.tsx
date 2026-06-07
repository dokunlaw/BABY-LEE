import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Search, Filter, X } from 'lucide-react';
import { products, categories } from '../data';
import { Star, Heart, ShoppingBag, Share2 } from 'lucide-react';
import { getWishlist, toggleWishlist, addToCart } from '../lib/cart';

export default function AllProducts({ initialFilter = null, initialSearch = '', initialCategory = null }: { initialFilter?: 'New Arrivals' | 'Trending' | 'Recently Viewed' | null, initialSearch?: string, initialCategory?: string | null }) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);
  const [specialFilter, setSpecialFilter] = useState<'New Arrivals' | 'Trending' | 'Recently Viewed' | null>(initialFilter);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    setSearchTerm(initialSearch);
    setSelectedCategory(initialCategory);
    setSpecialFilter(initialFilter);
  }, [initialSearch, initialCategory, initialFilter]);

  useEffect(() => {
    const updateWishlist = () => {
      setWishlist(getWishlist());
    };
    updateWishlist();
    window.addEventListener('wishlist-updated', updateWishlist);
    return () => window.removeEventListener('wishlist-updated', updateWishlist);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = selectedCategory ? p.category === selectedCategory : true;
      const matchSearch = searchTerm ? p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase()) : true;
      let matchSpecial = true;
      if (specialFilter === 'New Arrivals') matchSpecial = !!p.isNewArrival;
      if (specialFilter === 'Trending') matchSpecial = !!p.isTrending;
      if (specialFilter === 'Recently Viewed') matchSpecial = !!p.isRecentlyViewed;

      return matchCat && matchSearch && matchSpecial;
    });
  }, [searchTerm, selectedCategory, specialFilter]);

  const suggestions = useMemo(() => {
     if (!searchTerm) return [];
     return products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
     ).slice(0, 5);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-soft-ivory flex flex-col pt-4">
       {/* Yellow/Black Nav */}
        <header className="bg-premium-gold text-luxury-black h-20 flex items-center px-4 md:px-8 shadow-md rounded-xl mx-4 sticky top-28 z-40">
          <button 
             onClick={() => window.dispatchEvent(new CustomEvent('navigate-home'))}
             className="flex items-center gap-2 font-button font-bold text-sm tracking-widest bg-luxury-black text-premium-gold hover:bg-white hover:text-luxury-black px-5 py-2.5 rounded transition-all shadow-sm"
          >
             <ArrowLeft className="w-5 h-5" />
             GO BACK
          </button>
          <div className="flex-1 text-center font-heading text-xl md:text-3xl font-bold tracking-wider mr-24 md:mr-32">
             ALL COLLECTIONS
          </div>
       </header>

       <div className="flex flex-1 flex-col md:flex-row max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 gap-8 h-full">
          {/* Sidebar / Filters */}
          <aside className="w-full md:w-72 shrink-0 bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-fit sticky top-32 z-40">
             <div className="flex items-center justify-between mb-8">
                <h3 className="font-heading font-bold text-2xl flex items-center gap-2 text-luxury-black">
                <Filter className="w-6 h-6 text-premium-gold"/> Filters
                </h3>
             </div>
             
             <div className="mb-8">
               <h4 className="font-button text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 bg-gray-50 p-2 rounded">Search Products</h4>
               <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                       setSearchTerm(e.target.value);
                       setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    placeholder="E.g., Diamond, Velvet..."
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-premium-gold focus:ring-1 focus:ring-premium-gold transition-all"
                  />
                  <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  
                  {showSuggestions && suggestions.length > 0 && (
                     <div className="absolute top-full left-0 w-full bg-white border border-gray-200 mt-2 rounded-lg shadow-2xl z-50 overflow-hidden">
                        {suggestions.map(s => (
                           <button 
                              key={s.id} 
                              className="w-full text-left px-4 py-3 hover:bg-soft-ivory text-sm font-body border-b border-gray-100 last:border-0 flex items-center gap-3 transition-colors"
                              onClick={() => {
                                 setSearchTerm(s.name);
                                 setShowSuggestions(false);
                              }}
                           >
                              <img src={s.image} alt={s.name} className="w-12 h-12 object-cover rounded shadow-sm" />
                              <div className="truncate flex-1">
                                 <p className="font-bold text-luxury-black truncate">{s.name}</p>
                                 <p className="text-[10px] uppercase font-button tracking-wider text-gray-500 mt-1">{s.category}</p>
                              </div>
                           </button>
                        ))}
                     </div>
                  )}
               </div>
             </div>

             <div className="mb-8">
               <h4 className="font-button text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 bg-gray-50 p-2 rounded">Categories</h4>
               <ul className="space-y-2 font-body text-sm text-gray-600">
                 <li>
                   <button 
                     onClick={() => setSelectedCategory(null)}
                     className={`hover:text-electric-blue hover:bg-gray-50 p-2 rounded-md transition-colors flex items-center justify-between w-full ${!selectedCategory ? 'text-luxury-black font-bold bg-soft-ivory' : ''}`}
                   >
                     All Collections
                     <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{products.length}</span>
                   </button>
                 </li>
                 {categories.map(c => {
                   const count = products.filter(p => p.category === c.name).length;
                   return (
                      <li key={c.id}>
                        <button 
                          onClick={() => setSelectedCategory(c.name)}
                          className={`hover:text-electric-blue hover:bg-gray-50 p-2 rounded-md transition-colors flex items-center justify-between w-full ${selectedCategory === c.name ? 'text-luxury-black font-bold bg-soft-ivory' : ''}`}
                        >
                          {c.name}
                          <span className={`text-xs px-2 py-0.5 rounded-full ${selectedCategory === c.name ? 'bg-premium-gold text-luxury-black' : 'bg-gray-100 text-gray-500'}`}>{count}</span>
                        </button>
                      </li>
                   );
                 })}
               </ul>
             </div>

             <div className="mb-8">
               <h4 className="font-button text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 bg-gray-50 p-2 rounded">Special Collections</h4>
               <ul className="space-y-2 font-body text-sm text-gray-600">
                  {['New Arrivals', 'Trending', 'Recently Viewed'].map(filter => (
                     <li key={filter}>
                        <button 
                          onClick={() => setSpecialFilter(specialFilter === filter ? null : filter as any)}
                          className={`hover:text-electric-blue hover:bg-gray-50 p-2 rounded-md transition-colors flex items-center justify-between w-full ${specialFilter === filter ? 'text-luxury-black font-bold bg-soft-ivory' : ''}`}
                        >
                          {filter}
                          {specialFilter === filter && <X className="w-4 h-4 text-gray-400" />}
                        </button>
                     </li>
                  ))}
               </ul>
             </div>
             
             {selectedCategory || searchTerm || specialFilter ? (
                <button 
                  onClick={() => {
                     setSearchTerm('');
                     setSelectedCategory(null);
                     setSpecialFilter(null);
                  }}
                  className="w-full border-2 border-luxury-black text-luxury-black py-3 text-sm font-bold uppercase tracking-widest hover:bg-luxury-black hover:text-white transition-colors rounded flex justify-center items-center gap-2"
                >
                  <X className="w-5 h-5"/> Clear Filters
                </button>
             ) : null}
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
             <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm font-medium">Showing <span className="font-bold text-luxury-black">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'result' : 'results'}</p>
             </div>
             
             {filteredProducts.length === 0 ? (
                <div className="bg-white p-16 text-center rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                   <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
                      <Search className="w-10 h-10" />
                   </div>
                   <h3 className="font-heading text-2xl font-bold text-luxury-black mb-2">No matching products</h3>
                   <p className="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find any items matching your current filters. Try adjusting your search term or category selection.</p>
                   <button 
                      onClick={() => { setSearchTerm(''); setSelectedCategory(null); setSpecialFilter(null); }} 
                      className="bg-premium-gold text-luxury-black font-button px-8 py-3 rounded text-sm uppercase tracking-wider font-bold hover:bg-luxury-black hover:text-white transition-all shadow-lg"
                   >
                      Reset All Filters
                   </button>
                </div>
             ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                   {filteredProducts.map(product => (
                      <div key={product.id} className="group flex flex-col bg-white relative border border-gray-100 hover:border-premium-gold transition-colors shadow-sm hover:shadow-xl rounded-xl overflow-hidden">
                        {/* Badges */}
                        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 shadow-lg">
                          {product.isFlashSale && (
                            <span className="bg-red-600 text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider animate-pulse rounded-r">Flash Sale</span>
                          )}
                          {product.isLimitedEdition && (
                            <span className="bg-indigo-900 text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-r">Limited Edition</span>
                          )}
                          {product.isNewArrival && !product.isLimitedEdition && (
                            <span className="bg-luxury-black text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-r">New</span>
                          )}
                        </div>

                        {/* Share */}
                        <button className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur text-luxury-black p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-electric-blue hover:text-white transition-all shadow-sm">
                          <Share2 className="w-4 h-4" />
                        </button>

                        <div 
                           className="relative aspect-[4/5] overflow-hidden bg-gray-100 flex-shrink-0 cursor-pointer"
                           onClick={() => window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } }))}
                        >
                          <img 
                            src={product.image} 
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-center gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                            <button 
                              onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }} 
                              className="bg-white text-luxury-black p-3 rounded-full hover:bg-electric-blue hover:text-white transition-colors shadow-lg" 
                              title="Add to Wishlist"
                            >
                              <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'text-red-500 fill-red-500' : ''}`} />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } })); }} className="bg-white text-luxury-black p-3 rounded-full hover:bg-premium-gold hover:text-luxury-black transition-colors shadow-lg" title="Quick View">
                              <Search className="w-4 h-4" />
                            </button>
                            <button 
                               onClick={(e) => { e.stopPropagation(); addToCart(product.id); }}
                               className="bg-luxury-black text-premium-gold p-3 rounded-full hover:bg-white hover:text-luxury-black transition-colors shadow-lg" 
                               title="Add to Cart"
                            >
                              <ShoppingBag className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                             <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5 font-button">{product.category}</p>
                             <h3 onClick={() => window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } }))} className="font-heading text-base text-luxury-black font-semibold mb-2 line-clamp-2 hover:text-electric-blue transition-colors cursor-pointer">{product.name}</h3>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-gray-100">
                             <div className="flex justify-between items-center">
                               <div className="flex items-center gap-1">
                                 {[...Array(5)].map((_, i) => (
                                   <Star 
                                     key={i} 
                                     className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-premium-gold fill-premium-gold' : 'text-gray-300'}`} 
                                   />
                                 ))}
                               </div>
                               <p className="font-body font-bold text-lg text-luxury-black">₦{product.price.toLocaleString()}</p>
                             </div>
                          </div>
                        </div>
                      </div>
                   ))}
                </div>
             )}
          </main>
       </div>
    </div>
  );
}
