import { ArrowRight } from 'lucide-react';

export default function DiscountMarquee() {
  const images = [
    "https://i.ibb.co/Qj7pQnxp/BLACK-FRIDAY-SALE-has-started-The-only-sale.jpg",
    "https://i.ibb.co/23MyDLcp/Last-Day-Of-Sale-Today-40-Off-Today-is.jpg",
    "https://i.ibb.co/4whmzy0q/Black-Friday-Sale-Banners-Luxury-Gold-Template.jpg",
    "https://i.ibb.co/Fcw3GrL/Your-Perfect-Mini-Companion-Compact-chic.jpg"
  ];

  return (
    <section className="py-20 bg-luxury-black overflow-hidden relative border-y-4 border-premium-gold">
      <div className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1550684376-efdb6e01c225?auto=format&fit=crop&q=80&w=1200")' }}></div>
      <div className="text-center mb-10 relative z-10">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-premium-gold mb-3 uppercase tracking-widest drop-shadow-lg">Discount At Now</h2>
        <div className="flex items-center justify-center gap-2 text-pure-white font-button tracking-widest text-sm mb-6">
          <span>Hurry While Stocks Last</span>
          <ArrowRight className="w-5 h-5 text-electric-blue" />
        </div>
        <div className="w-24 h-1 bg-electric-blue mx-auto shadow-[0_0_10px_#00BFFF]"></div>
      </div>
      
      {/* Marquee Wrapper */}
      <div className="flex w-full overflow-hidden relative z-10 mt-12 mb-4 group">
        <div className="flex gap-6 animate-marquee flex-nowrap shrink-0 group-hover:paused">
          {/* We duplicate the images multiple times to ensure seamless infinite scroll */}
          {[...images, ...images, ...images, ...images].map((img, idx) => (
            <div key={idx} className="flex-shrink-0 w-72 sm:w-96 rounded-xl aspect-[4/3] overflow-hidden border-2 border-gray-800 hover:border-premium-gold transition-colors duration-300 shadow-2xl relative">
              <img src={img} alt="Discount Offer Banner" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
