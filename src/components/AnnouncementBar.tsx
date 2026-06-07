import { useState, useEffect } from 'react';

export default function AnnouncementBar() {
  const messages = [
    "🚚 Free Delivery on Orders Above ₦50,000",
    "🎁 Exclusive Luxury Deals Available Today",
    "🔒 100% Secure Checkout with Paystack"
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-premium-gold text-luxury-black text-center text-xs font-bold py-2 font-button tracking-wider overflow-hidden relative h-8 flex items-center justify-center">
      <div className="absolute w-full transition-all duration-500 animate-pulse">
        {messages[currentIndex]}
      </div>
    </div>
  );
}
