import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section className="py-20 bg-soft-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-luxury-black mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative bg-white p-10 border border-gray-100 shadow-sm hover:border-premium-gold transition-colors duration-300">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-100" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? 'text-premium-gold fill-premium-gold' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-gray-600 font-body italic mb-8 relative z-10 leading-relaxed text-lg">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  loading="lazy"
                  className="w-14 h-14 rounded-full object-cover border-2 border-electric-blue flex-shrink-0"
                />
                <div>
                  <h4 className="font-heading font-bold text-luxury-black">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
