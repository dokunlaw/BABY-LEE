export default function Newsletter() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-luxury-black mb-6">
          Join the BABY LEE Luxury Community
        </h2>
        <p className="text-gray-600 font-body text-lg mb-10 max-w-2xl mx-auto">
          Subscribe to receive exclusive offers, early access to new collections, and the latest trends delivered directly to your inbox.
        </p>

        <form className="flex flex-col md:flex-row gap-4 justify-center max-w-3xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="text" 
            placeholder="Your Name" 
            className="px-6 py-4 border border-gray-300 font-body focus:outline-none focus:border-electric-blue transition-colors flex-1 w-full"
            required
          />
          <input 
            type="email" 
            placeholder="Your Email Address" 
            className="px-6 py-4 border border-gray-300 font-body focus:outline-none focus:border-electric-blue transition-colors flex-1 w-full"
            required
          />
          <button type="submit" className="bg-luxury-black text-pure-white font-button px-10 py-4 uppercase tracking-wider text-sm transition-all hover:bg-electric-blue w-full md:w-auto">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
