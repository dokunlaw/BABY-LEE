import { useState, useEffect } from 'react';
import { ArrowLeft, Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { products } from '../data';
import { getWishlist, toggleWishlist, addToCart } from '../lib/cart';

export default function ProductDetails({ productId, onBack }: { productId: string, onBack: () => void }) {
  const product = products.find(p => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const updateWishlist = () => {
      setWishlist(getWishlist());
    };
    updateWishlist();
    window.addEventListener('wishlist-updated', updateWishlist);
    return () => window.removeEventListener('wishlist-updated', updateWishlist);
  }, []);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-soft-ivory">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-luxury-black mb-4">Product Not Found</h2>
        <button onClick={onBack} className="text-electric-blue font-bold flex items-center gap-2 justify-center hover:underline">
          <ArrowLeft className="w-5 h-5"/> Go Back
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-soft-ivory pt-4 pb-20">
      {/* Header */}
      <header className="bg-white flex items-center px-4 md:px-8 h-20 shadow-sm sticky top-28 z-40">
          <button 
             onClick={onBack}
             className="flex items-center gap-2 font-button font-bold text-sm tracking-widest text-gray-500 hover:text-luxury-black transition-colors"
          >
             <ArrowLeft className="w-5 h-5" />
             BACK TO STORE
          </button>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Image Section */}
          <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-100">
            <div className="w-full aspect-square bg-gray-50 rounded-xl overflow-hidden mb-6 relative">
               {product.isFlashSale && (
                  <span className="absolute top-4 left-4 bg-red-600 text-pure-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider animate-pulse rounded-r shadow-md z-10">Flash Sale</span>
               )}
               {product.isNewArrival && !product.isFlashSale && (
                 <span className="absolute top-4 left-4 bg-luxury-black text-pure-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-r z-10">New</span>
               )}
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
            {/* Mock thumbnails */}
            <div className="flex gap-4 w-full overflow-x-auto pb-2">
               {[product.image, product.image, product.image].map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-electric-blue' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                     <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx}`} />
                  </button>
               ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col">
            <div className="mb-2 uppercase text-xs tracking-widest text-gray-500 font-button">{product.category}</div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-luxury-black mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? 'text-premium-gold fill-premium-gold' : 'text-gray-300'}`} 
                    />
                  ))}
               </div>
               <span className="text-sm font-button text-gray-400 uppercase tracking-widest">({Math.floor(Math.random() * 50) + 10} Reviews)</span>
            </div>

            <div className="text-3xl font-body font-bold text-luxury-black mb-8 flex items-end gap-3">
               ₦{product.price.toLocaleString()}
               {product.isFlashSale && (
                  <span className="text-lg text-gray-400 line-through mb-1">₦{Math.floor(product.price * 1.3).toLocaleString()}</span>
               )}
            </div>

            <div className="prose prose-sm text-gray-600 mb-10">
               <p>{product.description || "Experience the quintessential luxury with this exceptional piece. Crafted with impeccable attention to detail, this item embodies the signature elegance and premium quality synonymous with the BABY LEE collection. Designed for the discerning individual."}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
               <button 
                 onClick={() => addToCart(product.id)}
                 className="flex-1 bg-luxury-black text-pure-white font-button uppercase tracking-widest text-sm font-bold py-4 px-8 rounded flex items-center justify-center gap-3 hover:bg-electric-blue transition-colors shadow-lg"
               >
                 <ShoppingBag className="w-5 h-5"/> Secure Checkout
               </button>
               <button 
                 onClick={() => toggleWishlist(product.id)}
                 className="bg-gray-100 text-luxury-black p-4 rounded hover:bg-premium-gold transition-colors flex items-center justify-center"
                 title="Add to Wishlist"
               >
                 <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'text-red-500 fill-red-500' : ''}`} />
               </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-gray-100">
               <div className="flex flex-col items-center text-center gap-2">
                 <ShieldCheck className="w-6 h-6 text-green-600" />
                 <span className="text-xs font-bold text-luxury-black font-body">Authenticity<br/>Guaranteed</span>
               </div>
               <div className="flex flex-col items-center text-center gap-2">
                 <Truck className="w-6 h-6 text-electric-blue" />
                 <span className="text-xs font-bold text-luxury-black font-body">Insured<br/>Shipping</span>
               </div>
               <div className="flex flex-col items-center text-center gap-2">
                 <RefreshCcw className="w-6 h-6 text-premium-gold" />
                 <span className="text-xs font-bold text-luxury-black font-body">Discreet<br/>Returns</span>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
