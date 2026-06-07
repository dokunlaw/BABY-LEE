import { Clock } from 'lucide-react';

export default function SpecialOffers() {
  return (
    <section id="offers" className="py-20 bg-luxury-black text-pure-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-[4/3] overflow-hidden border-4 border-premium-gold relative">
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Shoes"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-luxury-black text-white px-4 py-2 font-button uppercase tracking-wider text-sm">
                Flash Sale
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-start z-10">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-pure-white">Exclusive Weekend Event</h2>
            <p className="text-gray-300 font-body mb-8 text-lg">
              Elevate your style with our premium collection. Enjoy up to 40% off on selected luxury fashion and accessories for a limited time only.
            </p>

            {/* Countdown (Static visually for demo) */}
            <div className="flex gap-4 mb-10">
              <div className="flex flex-col items-center bg-white/10 p-4 min-w-[80px]">
                <span className="text-3xl font-heading font-bold text-premium-gold">02</span>
                <span className="text-xs uppercase tracking-widest text-gray-400">Days</span>
              </div>
              <div className="flex flex-col items-center bg-white/10 p-4 min-w-[80px]">
                <span className="text-3xl font-heading font-bold text-premium-gold">14</span>
                <span className="text-xs uppercase tracking-widest text-gray-400">Hours</span>
              </div>
              <div className="flex flex-col items-center bg-white/10 p-4 min-w-[80px]">
                <span className="text-3xl font-heading font-bold text-premium-gold">45</span>
                <span className="text-xs uppercase tracking-widest text-gray-400">Mins</span>
              </div>
            </div>

            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-checkout'))}
              className="bg-electric-blue text-white font-button px-8 py-4 uppercase tracking-wider text-sm transition-all hover:bg-white hover:text-luxury-black flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Claim Offer Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
