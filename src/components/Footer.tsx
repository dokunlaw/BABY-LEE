import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const handleNav = (target: string, filter?: string) => {
    if (filter) {
      window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { filter } }));
    } else if (['home', 'shop', 'categories', 'offers', 'about-us', 'contact'].includes(target)) {
      window.dispatchEvent(new CustomEvent('navigate-store-section', { detail: { target } }));
    }
  };

  return (
    <footer id="contact" className="bg-luxury-black text-white pt-20 pb-10 border-t-4 border-premium-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Column 1 - Brand INFO */}
          <div className="space-y-6 lg:col-span-2">
            <h3 className="font-heading text-3xl font-bold tracking-wider text-premium-gold mb-4">
              BABY LEE
            </h3>
            <p className="font-body text-gray-400 text-sm leading-relaxed max-w-sm">
              BABY LEE Lusxries is committed to providing premium-quality products with elegance, luxury, trust, and exceptional customer satisfaction.
            </p>
          </div>

          {/* Column 2 - Links & Collections */}
          <div>
            <h4 className="font-heading text-lg font-bold text-pure-white mb-6 uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute bottom-[-8px] left-0 w-12 h-0.5 bg-electric-blue"></span>
            </h4>
            <ul className="space-y-3 font-body text-sm text-gray-400 flex flex-col items-start xl:flex-row xl:gap-8">
              <div className="space-y-3">
                <li><button onClick={() => handleNav('home')} className="hover-electric transition-colors">Home</button></li>
                <li><button onClick={() => handleNav('shop')} className="hover-electric transition-colors">Shop</button></li>
                <li><button onClick={() => handleNav('categories')} className="hover-electric transition-colors">Categories</button></li>
                <li><button onClick={() => handleNav('offers')} className="hover-electric transition-colors font-medium">Special Offers</button></li>
                <li>
                  <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('open-checkout'))} 
                    className="flex items-center gap-1.5 hover-electric text-green-400 font-bold transition-colors uppercase tracking-wider text-xs"
                    title="Pay Securely via Paystack"
                  >
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>Pay Securely</span>
                  </button>
                </li>
                <li><button onClick={() => handleNav('trust')} className="hover-electric transition-colors">About Us</button></li>
                <li><button onClick={() => handleNav('', 'New Arrivals')} className="hover-electric text-premium-gold font-bold transition-colors">New Arrivals</button></li>
                <li><button onClick={() => handleNav('', 'Trending')} className="hover-electric text-premium-gold font-bold transition-colors">Trending</button></li>
                <li><button onClick={() => handleNav('', 'Recently Viewed')} className="hover-electric text-premium-gold font-bold transition-colors">Recently Viewed</button></li>
              </div>
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold text-pure-white mb-6 uppercase tracking-wider relative inline-block">
              Contact Us
              <span className="absolute bottom-[-8px] left-0 w-12 h-0.5 bg-electric-blue"></span>
            </h4>
            <ul className="space-y-4 font-body text-sm text-gray-400">
              <li>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover-electric group">
                  <MapPin className="w-5 h-5 text-premium-gold group-hover:text-electric-blue transition-colors flex-shrink-0" />
                  <span>Lagos, Nigeria</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/2347030043428" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover-electric group">
                  <Phone className="w-5 h-5 text-premium-gold group-hover:text-electric-blue transition-colors flex-shrink-0" />
                  <span>07030043428</span>
                </a>
              </li>
              <li>
                <a href="mailto:dokunlaw@gmail.com" className="flex items-center gap-3 hover-electric group">
                  <Mail className="w-5 h-5 text-premium-gold group-hover:text-electric-blue transition-colors flex-shrink-0" />
                  <span>dokunlaw@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Follow Us */}
          <div>
            <h4 className="font-heading text-lg font-bold text-pure-white mb-6 uppercase tracking-wider relative inline-block">
              Follow Us
              <span className="absolute bottom-[-8px] left-0 w-12 h-0.5 bg-electric-blue"></span>
            </h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-premium-gold bg-hover-electric transition-all" target="_blank" rel="noreferrer">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-premium-gold bg-hover-electric transition-all" target="_blank" rel="noreferrer">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-premium-gold bg-hover-electric transition-all" target="_blank" rel="noreferrer">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            
            {/* Payment Icons Mockup */}
            <div className="mt-8">
               <p className="text-gray-500 text-xs uppercase mb-3 font-button tracking-wider">Secured By</p>
               <div className="flex bg-white px-4 py-2 rounded max-w-[fit-content]">
                  <span className="font-bold text-[#092C4C] text-sm tracking-tight flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#00C3F7]"/> Paystack
                  </span>
               </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-body gap-4 md:gap-0">
          <p>© 2026 BABY LEE Lusxries. All Rights Reserved. Designed for luxury shopping experiences in Nigeria.</p>
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <a href="#" className="hover-electric">Privacy Policy</a>
            <a href="#" className="hover-electric">Terms & Conditions</a>
            <a href="#" className="hover-electric">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
