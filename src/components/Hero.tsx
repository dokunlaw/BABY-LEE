import { ArrowRight, ChevronDown, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [showServices, setShowServices] = useState(false);

  const services = [
    "Personal Shopping & Styling",
    "VIP Concierge Support",
    "Bespoke & Custom Orders",
    "Premium Gift Wrapping",
    "Secure Worldwide Shipping",
    "Exclusive Sourcing"
  ];

  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-luxury-black overflow-hidden border-b-4 border-premium-gold transition-all duration-500">
      {/* Background with overlay */}
      <link rel="preload" as="image" href="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2000" />
      
      <div 
        className="absolute inset-0 bg-cover opacity-95 scale-100 animate-pulse-subtle"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2000")', backgroundPosition: 'center 18%' }}
      ></div>
      
       {/* Golden Glowing Showcase Radial Overlays */}
       <div className="absolute inset-0 bg-radial-glow opacity-60 z-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(212,175,55,0.25) 0%, rgba(17,17,17,0.7) 70%, rgba(17,17,17,0.9) 100%)' }}></div>
       <div className="absolute bottom-0 inset-x-0 h-[58%] bg-gradient-to-t from-luxury-black via-luxury-black/95 to-transparent z-10 pointer-events-none"></div>
       <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-luxury-black/80 to-transparent z-10 pointer-events-none"></div>
 
       <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
         <span className="text-premium-gold font-button tracking-[0.2em] text-sm uppercase mb-4 animate-fade-in-up">
           Welcome to Baby Lee
         </span>
         <h1 className="text-5xl md:text-7xl font-heading font-bold text-pure-white mb-6 max-w-4xl leading-tight">
           Luxury Redefined for <br/> Every Lifestyle
         </h1>
         <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 font-light">
           Discover premium products crafted for those who appreciate quality, elegance, and sophistication.
         </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('navigate-shop'))}
            className="bg-premium-gold text-luxury-black font-button px-8 py-4 uppercase tracking-wider text-sm transition-all hover:bg-white flex items-center gap-2 group"
          >
            Shop Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a href="#offers" className="text-pure-white font-button px-8 py-4 uppercase tracking-wider text-sm border border-gray-600 hover:border-electric-blue hover:text-electric-blue transition-all">
            Special Offers
          </a>
        </div>

        {/* Services Section with Dropdown */}
        <div className="mt-12 relative flex flex-col items-center">
          <button
            onClick={() => setShowServices(!showServices)}
            className="text-white hover:text-premium-gold flex items-center gap-2 uppercase tracking-[0.25em] text-[11px] font-bold font-button transition-all duration-300 border-b border-premium-gold/30 hover:border-premium-gold pb-1.5 px-3 hover:scale-105"
          >
            Explore Our Premium Services
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showServices ? 'rotate-180' : ''}`} />
          </button>

          {showServices && (
            <div className="absolute top-14 w-80 bg-luxury-black/95 backdrop-blur-xl border-2 border-premium-gold/50 p-6 rounded-2xl shadow-[0_10px_50px_rgba(212,175,55,0.15)] text-left animate-fade-in z-50">
              <h4 className="font-heading text-premium-gold text-lg mb-4 border-b border-gray-800 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-premium-gold animate-ping"></span>
                Exclusive Services
              </h4>
              <ul className="space-y-3">
                {services.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 font-body group cursor-pointer hover:text-electric-blue transition-colors">
                    <CheckCircle className="w-4 h-4 text-premium-gold group-hover:text-electric-blue shrink-0 mt-0.5 transition-colors" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
