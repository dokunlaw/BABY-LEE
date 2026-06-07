import { Heart, Search, ShoppingBag, Star, Share2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { products } from '../data';
import { getWishlist, toggleWishlist, addToCart } from '../lib/cart';

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState('Best Sellers');
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const updateWishlist = () => {
      setWishlist(getWishlist());
    };
    updateWishlist();
    window.addEventListener('wishlist-updated', updateWishlist);
    return () => window.removeEventListener('wishlist-updated', updateWishlist);
  }, []);

  const tabs = ['Best Sellers', 'New Arrivals', 'Trending', 'Recently Viewed'];

  const filteredProducts = products.filter(product => {
    if (activeTab === 'Best Sellers') return product.isBestSeller;
    if (activeTab === 'New Arrivals') return product.isNewArrival;
    if (activeTab === 'Trending') return product.isTrending;
    if (activeTab === 'Recently Viewed') return product.isRecentlyViewed;
    return true;
  });

  return (
    <section id="shop" className="py-20 bg-pure-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-luxury-black mb-4">Featured Collections</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm font-button uppercase tracking-wider mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-1 transition-colors ${
                  activeTab === tab
                    ? 'text-luxury-black border-b-2 border-premium-gold font-bold'
                    : 'text-gray-400 hover:text-electric-blue'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col bg-white relative border border-gray-100 hover:border-electric-blue transition-colors shadow-sm hover:shadow-xl">
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 shadow-lg">
                {product.isFlashSale && (
                  <span className="bg-red-600 text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider animate-pulse">Flash Sale</span>
                )}
                {product.isLimitedEdition && (
                  <span className="bg-indigo-900 text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Limited Edition</span>
                )}
                {product.isNewArrival && !product.isLimitedEdition && (
                  <span className="bg-luxury-black text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">New</span>
                )}
                {product.isBestSeller && !product.isFlashSale && (
                  <span className="bg-premium-gold text-luxury-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Hot</span>
                )}
              </div>

              {/* Share */}
              <button className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur text-luxury-black p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-electric-blue hover:text-white transition-all shadow-sm">
                <Share2 className="w-4 h-4" />
              </button>

              {/* Image & Actions */}
              <div 
                 className="relative aspect-[3/4] overflow-hidden bg-white flex-shrink-0 cursor-pointer"
                 onClick={() => window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } }))}
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-center gap-3 bg-gradient-to-t from-black/70 to-transparent">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }} 
                    className="bg-white text-luxury-black p-2.5 rounded-full hover:bg-electric-blue hover:text-white transition-colors" 
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'text-red-500 fill-red-500' : ''}`} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } })); }} className="bg-white text-luxury-black p-2.5 rounded-full hover:bg-electric-blue hover:text-white transition-colors" title="Quick View (Zoom)">
                    <Search className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product.id); }} 
                    className="bg-luxury-black text-white p-2.5 rounded-full hover:bg-electric-blue transition-colors" 
                    title="Add to Cart"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 text-center flex-1 flex flex-col justify-between">
                <div>
                   <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5 font-button">{product.category}</p>
                   <h3 onClick={() => window.dispatchEvent(new CustomEvent('view-product', { detail: { productId: product.id } }))} className="font-heading text-sm text-luxury-black font-semibold mb-2 line-clamp-2 hover:text-electric-blue transition-colors cursor-pointer">{product.name}</h3>
                </div>
                
                <div>
                   <div className="flex justify-center items-center gap-1 mb-2">
                     {[...Array(5)].map((_, i) => (
                       <Star 
                         key={i} 
                         className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-premium-gold fill-premium-gold' : 'text-gray-300'}`} 
                       />
                     ))}
                   </div>
                   
                   <p className="font-body font-bold text-base text-luxury-black">₦{product.price.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
