import { ShieldCheck, Truck, Star, RefreshCcw, Headset, X } from 'lucide-react';
import { useState } from 'react';

export default function TrustSection() {
  const [activeFeature, setActiveFeature] = useState<any>(null);

  const features = [
    { 
       icon: Star, 
       title: "Premium Quality", 
       desc: "Curated luxury items",
       content: "Every item in the BABY LEE Luxuries collection undergoes rigorous quality control. We source directly from premium global artisans and luxury fashion houses to ensure uncompromising standards.",
       image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800"
    },
    { 
       icon: ShieldCheck, 
       title: "Secure Payments", 
       desc: "Protected by Paystack",
       content: "Your financial security is our top priority. All transactions are securely processed through Paystack with end-to-end encryption. No card details are ever stored on our servers.",
       image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800"
    },
    { 
       icon: Truck, 
       title: "Fast Delivery", 
       desc: "Nationwide shipping",
       content: "Experience luxury delivered to your doorstep. We offer fully insured, expedited shipping across all 36 states in Nigeria, ensuring your items arrive in perfect condition.",
       image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=800"
    },
    { 
       icon: Headset, 
       title: "Premium Support", 
       desc: "24/7 client concierge",
       content: "Our VIP client concierge team is available around the clock. Whether you need styling advice, order tracking, or bespoke sourcing, we are here to assist.",
       image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800"
    },
    { 
       icon: RefreshCcw, 
       title: "Easy Returns", 
       desc: "Hassle-free policy",
       content: "Shop with peace of mind. Our straightforward luxury return policy ensures that if an item doesn't meet your expectations, returning it is smooth and discreet.",
       image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <>
      <section id="trust" className="py-16 bg-luxury-black text-pure-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Why Shop With Us?</h2>
            <div className="w-16 h-1 bg-premium-gold mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center text-center group cursor-pointer"
                  onClick={() => setActiveFeature(feature)}
                >
                  <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-4 text-premium-gold group-hover:bg-electric-blue group-hover:text-pure-white group-hover:border-electric-blue transition-all duration-300 transform group-hover:scale-110">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading font-bold text-sm tracking-widest uppercase mb-2 group-hover:text-electric-blue transition-colors">
                    {feature.title}
                  </h4>
                  <p className="font-body text-gray-400 text-xs">
                    {feature.desc}
                  </p>
                  <p className="text-[10px] text-premium-gold mt-2 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest font-bold">Read More</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Modal */}
      {activeFeature && (
        <div className="fixed inset-0 z-[100] flex justify-end p-3 sm:p-6 bg-black/40 backdrop-blur-[2px] animate-fade-in">
          <div className="bg-white text-luxury-black h-[82vh] max-h-[680px] mt-2 sm:mt-6 mb-auto w-full max-w-md shadow-2xl flex flex-col relative border-l-[6px] border-premium-gold rounded-[30px] sm:rounded-[40px] overflow-hidden animate-fade-in-up">
            
            {/* Top Area with Gold Bangle Circular Image */}
            <div className="p-8 flex flex-col items-center bg-soft-ivory border-b border-gray-100 relative">
              <button 
                onClick={() => setActiveFeature(null)}
                className="absolute top-6 right-6 bg-white hover:bg-premium-gold hover:text-luxury-black rounded-full text-luxury-black z-10 p-2 shadow-md transition-all duration-300 transform hover:rotate-90"
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Premium Bangle gold ring wrapping the image */}
              <div className="relative w-40 h-40 rounded-full p-1.5 bg-gradient-to-tr from-premium-gold via-yellow-200 to-premium-gold shadow-xl mb-4 mt-4">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-soft-ivory">
                  <img src={activeFeature.image} alt={activeFeature.title} className="w-full h-full object-cover object-[center_6%] scale-[1.35] transition-transform duration-500" />
                </div>
              </div>

              <span className="text-[10px] font-bold tracking-[0.2em] text-premium-gold uppercase mb-1">Guaranteed Benefit</span>
              <h3 className="font-heading text-2xl font-bold text-luxury-black tracking-wide">{activeFeature.title}</h3>
            </div>

            {/* Content Area with centered elegant text */}
            <div className="p-8 flex-1 flex flex-col justify-between overflow-y-auto bg-white">
              <div className="my-auto flex flex-col items-center">
                {/* Elegant Decorative Quotes wrapper */}
                <span className="font-heading text-4xl text-premium-gold/30 select-none leading-none -mb-3">“</span>
                <p className="font-body text-gray-600 text-sm sm:text-[15px] leading-relaxed text-center italic max-w-xs px-2">
                  {activeFeature.content}
                </p>
                <span className="font-heading text-4xl text-premium-gold/30 select-none leading-none -mt-1">”</span>
                
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-premium-gold to-transparent mx-auto mt-4"></div>
              </div>
              
              <button 
                onClick={() => setActiveFeature(null)}
                className="mt-6 w-full bg-luxury-black hover:bg-premium-gold text-white hover:text-luxury-black font-button text-[11px] py-4 uppercase tracking-[0.25em] font-extrabold transition-all duration-300 shadow-md rounded-xl hover:-translate-y-0.5 hover:shadow-lg"
              >
                DISMISS DETAILS
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
