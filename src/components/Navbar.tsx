import { ShoppingBag, Search, Menu, User, ShieldCheck, X, ArrowRight, Heart, Lock, Facebook, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import AnnouncementBar from './AnnouncementBar';
import { getCart, getWishlist } from '../lib/cart';

export default function Navbar({ onCheckout }: { onCheckout: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const updateCounts = () => {
      const cartItems = getCart();
      const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(totalQty);
      
      const wishlistItems = getWishlist();
      setWishlistCount(wishlistItems.length);
    };

    updateCounts();

    window.addEventListener('cart-updated', updateCounts);
    window.addEventListener('wishlist-updated', updateCounts);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cart-updated', updateCounts);
      window.removeEventListener('wishlist-updated', updateCounts);
    };
  }, []);

  return (
    <div className="fixed w-full z-50 transition-all duration-300">
      {/* Announcement Bar */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden' : 'h-8'}`}>
        <AnnouncementBar />
      </div>

      <nav className="w-full transition-all duration-300 text-pure-white bg-black border-b-2 border-premium-gold shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="font-heading text-2xl font-bold tracking-wider text-premium-gold">
                BABY LEE
              </a>
            </div>

            {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8 items-center h-full">
              <button onClick={() => window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'home' } }))} className="text-sm font-bold uppercase tracking-wider text-pure-white hover-electric h-full flex items-center">Home</button>
              
              {/* Mega Menu Trigger */}
              <div className="group h-full flex items-center cursor-pointer">
                <button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop'))} className="text-sm font-bold uppercase tracking-wider text-pure-white hover-electric h-full">Shop</button>
                
                {/* Mega Menu Dropdown */}
                <div className="absolute top-20 left-0 w-full bg-white shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border-t border-gray-100 flex">
                  <div className="w-1/4 bg-gray-50 p-8 border-r border-gray-100 text-luxury-black">
                     <h3 className="font-heading font-bold text-xl mb-6">Collections</h3>
                     <ul className="space-y-4 font-body text-sm font-medium">
                        <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: { category: 'Fashion' } }))} className="hover-electric flex items-center justify-between w-full group/link">Fashion <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"/></button></li>
                        <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: { category: 'Electronics' } }))} className="hover-electric flex items-center justify-between w-full group/link">Electronics <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"/></button></li>
                        <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: { category: 'Beauty' } }))} className="hover-electric flex items-center justify-between w-full group/link">Beauty <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"/></button></li>
                        <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: { category: 'Accessories' } }))} className="hover-electric flex items-center justify-between w-full group/link">Accessories <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"/></button></li>
                        <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-category', { detail: { category: 'VIP Services' } }))} className="hover-electric flex items-center justify-between w-full group/link">VIP Services <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"/></button></li>
                     </ul>
                  </div>
                  <div className="w-3/4 p-8 grid grid-cols-3 gap-6 bg-pure-white text-luxury-black">
                     <div className="group/item cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Gown' } }))}>
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3 rounded-lg shadow-inner">
                           <img src="https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg" alt="Gowns" loading="lazy" className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700"/>
                        </div>
                        <h4 className="font-heading font-semibold group-hover/item:text-electric-blue transition-colors">Silk Evening Gowns</h4>
                        <p className="text-xs text-gray-400 font-button uppercase tracking-wider mt-1 font-bold">Shop Now</p>
                     </div>
                     <div className="group/item cursor-pointer" onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Handbag' } }))}>
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3 rounded-lg shadow-inner">
                           <img src="https://i.ibb.co/PZnYBkYn/Luxury-designer-handbags-crafted-in-Spain.jpg" alt="Bags" loading="lazy" className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700"/>
                        </div>
                        <h4 className="font-heading font-semibold group-hover/item:text-electric-blue transition-colors">Designer Handbags</h4>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Trending</p>
                     </div>
                     <div className="group/item cursor-pointer" onClick={() => { window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Clutch' } })); }}>
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3 rounded-lg shadow-inner">
                           <img src="https://i.ibb.co/przhDFBS/710513278752110834.jpg" alt="Watches" loading="lazy" className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700"/>
                        </div>
                        <h4 className="font-heading font-semibold group-hover/item:text-electric-blue transition-colors">Velvet Evening Clutches</h4>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">New Arrivals</p>
                     </div>
                  </div>
                </div>
              </div>

              {/* Product Info Menu */}
              <div className="group h-full flex items-center cursor-pointer">
                <button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop'))} className="text-sm font-bold uppercase tracking-wider text-pure-white hover-electric h-full">Product</button>
                
                {/* Products & Services Mega Menu */}
                <div className="absolute top-20 left-0 w-full bg-white shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border-t border-gray-100 flex p-8 text-luxury-black gap-12">
                  <div className="flex-1">
                    <h3 className="font-button text-xs font-bold uppercase tracking-widest text-premium-gold mb-4 border-b border-gray-100 pb-2">Fashion & Apparel</h3>
                    <ul className="space-y-3 font-body text-sm">
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Gown' } }))} className="hover-electric text-gray-600 transition-colors">Silk Evening Gowns</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Handbag' } }))} className="hover-electric text-gray-600 transition-colors">Designer Handbags</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Clutch' } }))} className="hover-electric text-gray-600 transition-colors">Velvet Evening Clutches</button></li>
                    </ul>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-button text-xs font-bold uppercase tracking-widest text-premium-gold mb-4 border-b border-gray-100 pb-2">Beauty & Care</h3>
                    <ul className="space-y-3 font-body text-sm">
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Skincare' } }))} className="hover-electric text-gray-600 transition-colors">Premium Skincare Sets</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Fragrance' } }))} className="hover-electric text-gray-600 transition-colors">Designer Fragrances</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Cosmetics' } }))} className="hover-electric text-gray-600 transition-colors">Luxury Cosmetics</button></li>
                    </ul>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-button text-xs font-bold uppercase tracking-widest text-premium-gold mb-4 border-b border-gray-100 pb-2">Tech & Electronics</h3>
                    <ul className="space-y-3 font-body text-sm">
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Audio' } }))} className="hover-electric text-gray-600 transition-colors">Premium Wireless Audio</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Watch' } }))} className="hover-electric text-gray-600 transition-colors">Smart Watch Series</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Accessories' } }))} className="hover-electric text-gray-600 transition-colors">High-end Tech Accessories</button></li>
                    </ul>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-button text-xs font-bold uppercase tracking-widest text-premium-gold mb-4 border-b border-gray-100 pb-2">VIP Services</h3>
                    <ul className="space-y-3 font-body text-sm">
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Styling' } }))} className="hover-electric text-gray-600 transition-colors">Personal Styling Session</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Concierge' } }))} className="hover-electric text-gray-600 transition-colors">24/7 Client Concierge</button></li>
                      <li><button onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Diamond' } }))} className="hover-electric text-gray-600 transition-colors">Bespoke Diamond Sourcing</button></li>
                    </ul>
                  </div>
                </div>
              </div>

              <button onClick={() => window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories' } }))} className="text-sm font-bold uppercase tracking-wider text-pure-white hover-electric h-full flex items-center">Categories</button>
              <button onClick={() => window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'offers' } }))} className="text-sm font-bold uppercase tracking-wider text-premium-gold hover-electric h-full flex items-center">Special Offers</button>
              
              <button 
                onClick={onCheckout}
                className="flex items-center space-x-1 text-sm font-medium text-pure-white hover-electric border border-gray-700 rounded-full px-4 py-2 hover:border-electric-blue transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>Pay Securely</span>
              </button>
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => setIsSearchOpen(true)} className="hover-electric text-gray-300 hover:text-white" title="Search"><Search className="w-5 h-5" /></button>
              
              {/* Wishlist */}
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { filter: 'Trending' } }))} 
                className="hover-electric relative text-gray-300 hover:text-white"
                title="Wishlist / Favorites"
              >
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'text-red-500 fill-red-500' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* WhatsApp (Immediate Chat Link) */}
              <a 
                href="https://wa.me/2347030043428" 
                target="_blank" 
                rel="noreferrer" 
                className="hover-electric text-green-500 hover:text-white transition-colors"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              {/* Facebook Connection */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="hover-electric text-blue-500 hover:text-white transition-colors"
                title="Visit our Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>

              {/* Shopping Bag / Cart */}
              <button onClick={onCheckout} className="hover-electric relative text-gray-300 hover:text-white" title="Secure Cart">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-premium-gold text-luxury-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-luxury-black">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <button onClick={() => setIsSearchOpen(true)} className="hover-electric text-gray-300"><Search className="w-5 h-5" /></button>
              
              {/* WhatsApp Callout Mobile */}
              <a 
                href="https://wa.me/2347030043428" 
                target="_blank" 
                rel="noreferrer"
                className="hover-electric text-green-500"
                title="Chat with BABY LEE"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <button onClick={onCheckout} className="hover-electric relative text-gray-300">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-premium-gold text-luxury-black text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="hover-electric text-gray-300">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-luxury-black px-4 pt-2 pb-6 space-y-4 border-t border-gray-800 absolute w-full left-0 top-full shadow-xl z-50">
            <button onClick={() => { window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'home' } })); setIsMobileMenuOpen(false); }} className="block w-full text-left text-pure-white hover-electric font-medium tracking-wide">Home</button>
            <button onClick={() => { window.dispatchEvent(new CustomEvent('navigate-shop')); setIsMobileMenuOpen(false); }} className="block w-full text-left text-pure-white hover-electric font-medium tracking-wide">Shop</button>
            <button onClick={() => { window.dispatchEvent(new CustomEvent('navigate-shop')); setIsMobileMenuOpen(false); }} className="block w-full text-left text-pure-white hover-electric font-medium tracking-wide">Product</button>
            <button onClick={() => { window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories' } })); setIsMobileMenuOpen(false); }} className="block w-full text-left text-pure-white hover-electric font-medium tracking-wide">Categories</button>
            <button onClick={() => { window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'offers' } })); setIsMobileMenuOpen(false); }} className="block w-full text-left text-premium-gold hover-electric font-medium tracking-wide">Special Offers</button>
            
            {/* WhatsApp Chat Link Mobile Menu */}
            <a 
              href="https://wa.me/2347030043428" 
              target="_blank" 
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-2 text-[#25D366] font-medium tracking-wide"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>

            {/* Facebook Link Mobile Menu */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-2 text-[#1877F2] font-medium tracking-wide"
            >
              <Facebook className="w-5 h-5 text-[#1877F2]" />
              <span>Facebook Connection</span>
            </a>

            <button onClick={() => { onCheckout(); setIsMobileMenuOpen(false); }} className="flex items-center space-x-2 text-pure-white hover-electric mt-4 pt-4 border-t border-gray-800 w-full font-bold">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              <span>Pay Securely</span>
            </button>
          </div>
        )}
      </nav>

      {/* Advanced Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-luxury-black/95 z-[100] backdrop-blur-sm animate-fade-in flex flex-col">
          <div className="max-w-4xl mx-auto w-full px-4 pt-20">
            <div className="flex justify-between items-center mb-8">
              <span className="font-heading text-premium-gold uppercase tracking-widest text-sm">What are you looking for?</span>
              <button onClick={() => setIsSearchOpen(false)} className="text-white hover:text-electric-blue transition-colors">
                <X className="w-10 h-10" />
              </button>
            </div>
            
            <div className="relative mb-12">
              <form onSubmit={(e) => {
                e.preventDefault();
                const v = (e.currentTarget.elements.namedItem('search') as HTMLInputElement).value;
                window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: v } }));
                setIsSearchOpen(false);
              }}>
                <input 
                  type="text" 
                  name="search"
                  placeholder="Search products, brands, or categories..." 
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white text-3xl font-heading py-4 focus:outline-none focus:border-electric-blue placeholder-gray-600 transition-colors"
                  autoFocus
                />
                <button type="submit" className="absolute right-0 top-6 hover:text-electric-blue">
                  <Search className="w-8 h-8 text-gray-500 hover:text-white transition-colors" />
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-white">
              <div>
                <h4 className="font-button text-xs uppercase tracking-widest text-gray-400 mb-4">Popular Searches</h4>
                <ul className="space-y-3 font-body text-lg">
                  <li><button onClick={() => {window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Watches' } })); setIsSearchOpen(false); }} className="hover-electric text-gray-200">Luxury Watches</button></li>
                  <li><button onClick={() => {window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Handbags' } })); setIsSearchOpen(false); }} className="hover-electric text-gray-200">Designer Handbags</button></li>
                  <li><button onClick={() => {window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Gown' } })); setIsSearchOpen(false); }} className="hover-electric text-gray-200">Silk Evening Gowns</button></li>
                  <li><button onClick={() => {window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { search: 'Audio' } })); setIsSearchOpen(false); }} className="hover-electric text-gray-200">Wireless Headphones</button></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-button text-xs uppercase tracking-widest text-gray-400 mb-4">Trending Categories</h4>
                <div className="flex flex-wrap gap-3">
                  <span onClick={() => {window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories'} })); setIsSearchOpen(false); }} className="px-4 py-2 border border-gray-700 rounded-full text-sm hover:border-electric-blue hover:text-electric-blue cursor-pointer transition-colors bg-white/5">Fashion</span>
                  <span onClick={() => {window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories'} })); setIsSearchOpen(false); }} className="px-4 py-2 border border-gray-700 rounded-full text-sm hover:border-electric-blue hover:text-electric-blue cursor-pointer transition-colors bg-white/5">Electronics</span>
                  <span onClick={() => {window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories'} })); setIsSearchOpen(false); }} className="px-4 py-2 border border-gray-700 rounded-full text-sm hover:border-electric-blue hover:text-electric-blue cursor-pointer transition-colors bg-white/5">Beauty</span>
                  <span onClick={() => {window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target: 'categories'} })); setIsSearchOpen(false); }} className="px-4 py-2 border border-gray-700 rounded-full text-sm hover:border-electric-blue hover:text-electric-blue cursor-pointer transition-colors bg-white/5">Home Essentials</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
