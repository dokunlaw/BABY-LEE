import React, { useState, useEffect } from 'react';
import { X, Gift, Bell, RefreshCw, ShoppingBag, Clock } from 'lucide-react';
import { getCart } from '../lib/cart';

export default function ConversionHub({ onApplyDiscount }: { onApplyDiscount: (percent: number, code: string) => void }) {
  // Exit Intent States
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [exitIntentDismissed, setExitIntentDismissed] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Abandoned Cart States
  const [showCartReminder, setShowCartReminder] = useState(false);
  const [cartReminderDismissed, setCartReminderDismissed] = useState(false);

  // Flash Sale States
  const [showFlashSaleToast, setShowFlashSaleToast] = useState(false);
  const [flashSaleTime, setFlashSaleTime] = useState(419); // 6 mins 59 secs

  // Load state on start
  useEffect(() => {
    // 1. Exit Intent detector
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20 && !exitIntentDismissed && !showExitIntent) {
        setShowExitIntent(true);
      }
    };

    // Mobile Exit Intent fallback (trigger after 25 seconds of activity or scrolling up fast)
    let lastScrollY = window.scrollY;
    const handleMobileScroll = () => {
      const currentScrollY = window.scrollY;
      if (lastScrollY - currentScrollY > 80 && currentScrollY > 500 && !exitIntentDismissed && !showExitIntent) {
        setShowExitIntent(true);
      }
      lastScrollY = currentScrollY;
    };

    const timer = setTimeout(() => {
      if (!exitIntentDismissed && !showExitIntent) {
        setShowExitIntent(true);
      }
    }, 45000); // 45s fallback

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleMobileScroll, { passive: true });

    // 2. Abandoned Cart Checker
    const cartInterval = setInterval(() => {
      const cart = getCart();
      if (cart.length > 0 && !cartReminderDismissed && !showCartReminder && !showExitIntent) {
        setShowCartReminder(true);
      }
    }, 30000); // Trigger a reminder after 30 seconds if items are left in cart

    // 3. Flash Sale Toast (slide in after 10s)
    const flashTimer = setTimeout(() => {
      setShowFlashSaleToast(true);
    }, 12000);

    // Flash Sale Countdown Ticker (1Hz)
    const ticker = setInterval(() => {
      setFlashSaleTime((prev) => (prev > 0 ? prev - 1 : 419));
    }, 1000);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleMobileScroll);
      clearTimeout(timer);
      clearTimeout(flashTimer);
      clearInterval(cartInterval);
      clearInterval(ticker);
    };
  }, [exitIntentDismissed, showExitIntent, cartReminderDismissed, showCartReminder]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      // Automatically apply the 10% discount to checkout
      onApplyDiscount(10, 'FIRST10');
      
      // Save subscriber in localStorage list for Admin Dashboard synchronization
      const currentSubs = JSON.parse(localStorage.getItem('babylee_admin_subscribers') || '[]');
      if (!currentSubs.includes(emailInput.trim())) {
        currentSubs.push(emailInput.trim());
        localStorage.setItem('babylee_admin_subscribers', JSON.stringify(currentSubs));
        window.dispatchEvent(new CustomEvent('subscribers-updated'));
      }
    }
  };

  const closeExitIntent = () => {
    setShowExitIntent(false);
    setExitIntentDismissed(true);
  };

  const closeCartReminder = () => {
    setShowCartReminder(false);
    setCartReminderDismissed(true);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* EXIT INTENT DIALOG POPUP */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-luxury-black/95 backdrop-blur-sm animate-fade-in text-luxury-black">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden relative border-t-4 border-premium-gold animate-scale-up">
            <button 
              onClick={closeExitIntent}
              className="absolute top-4 right-4 text-gray-400 hover:text-luxury-black z-10 p-2"
              id="exit-intent-close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 text-center bg-soft-ivory">
              <div className="w-16 h-16 bg-premium-gold/10 text-premium-gold rounded-full flex items-center justify-center mx-auto mb-4 border border-premium-gold/20">
                <Gift className="w-8 h-8 animate-bounce" />
              </div>
              
              <span className="font-button text-[10px] tracking-widest text-[#E0B252] font-bold uppercase block mb-1">
                Wait! Before You Leave...
              </span>
              <h3 className="font-heading text-2xl font-bold text-luxury-black leading-tight mb-2">
                Get 10% Off Your First Purchase
              </h3>
              <p className="font-body text-xs text-gray-500 mb-6 max-w-sm mx-auto">
                Join BABY LEE Luxuries VIP newsletter and secure exclusive discounts, styling vouchers & priority nationwide delivery notifications.
              </p>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input 
                    type="email" 
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your VIP email address" 
                    className="w-full bg-white border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold focus:ring-1 focus:ring-premium-gold transition-all"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-luxury-black hover:bg-premium-gold hover:text-luxury-black py-3.5 rounded text-white font-button uppercase tracking-wider text-xs font-bold transition-all shadow-md"
                  >
                    Claim 10% Discount
                  </button>
                </form>
              ) : (
                <div className="bg-green-50 text-green-800 p-4 border border-green-200 rounded animate-fade-in text-center">
                  <p className="text-xs font-bold font-button uppercase tracking-wider mb-2">🎉 VIP Code Secured!</p>
                  <p className="text-sm font-semibold text-luxury-black font-mono bg-white inline-block py-1.5 px-3 rounded border border-gray-200 mt-1 mb-2">
                    FIRST10LUXE (10% Applied)
                  </p>
                  <p className="text-[10px] text-gray-500 tracking-wide">
                    Discount coupon applied successfully. Happy shopping with BABY LEE!
                  </p>
                  <button
                    onClick={closeExitIntent}
                    className="mt-4 bg-luxury-black text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 hover:bg-gray-800 rounded mx-auto"
                  >
                    Explore Shop
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ABANDONED CART RECOVERY MODAL/TOAST */}
      {showCartReminder && (
        <div className="fixed bottom-24 left-6 z-[100] max-w-sm w-full bg-white hover:bg-soft-ivory text-luxury-black border border-gray-100 rounded-xl shadow-2xl p-5 flex items-start gap-4 animate-slide-in-right transition-colors border-l-4 border-electric-blue">
          <div className="w-10 h-10 bg-electric-blue/15 text-electric-blue rounded-full flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-grow min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-button text-[9px] tracking-wider text-electric-blue font-bold uppercase">
                Active Shopping Cart
              </span>
              <button onClick={closeCartReminder} className="text-gray-400 hover:text-luxury-black">
                <X className="w-4 h-4" />
              </button>
            </div>
            <h4 className="font-heading font-bold text-sm text-luxury-black mb-1">
              Your items are waiting for you!
            </h4>
            <p className="font-body text-xs text-gray-500 mb-3">
              Don't miss out on premium artisan pieces. Complete your purchase now.
            </p>
            <div className="flex gap-2.5">
              <button 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-checkout'));
                  closeCartReminder();
                }}
                className="bg-electric-blue hover:bg-luxury-black text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-2 rounded transition-colors"
                id="cart-reminder-checkout"
              >
                Checkout Securely
              </button>
              <button 
                onClick={() => {
                  onApplyDiscount(5, 'CARTHAVEN');
                  closeCartReminder();
                  alert('Extra 5% discount applied for secure checkout!');
                }}
                className="border border-gray-300 hover:border-luxury-black text-luxury-black text-[9px] font-bold uppercase tracking-widest px-2 py-2 rounded transition-all"
              >
                Claim Free Shipping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CORNER FLASH SALE TIMED TOAST */}
      {showFlashSaleToast && (
        <div className="fixed bottom-6 left-6 z-[100] max-w-sm w-full bg-luxury-black text-pure-white border border-gray-800 rounded-xl shadow-2xl p-4 flex items-center gap-3 animate-slide-in-right">
          <div className="w-8 h-8 bg-red-600/20 text-red-500 rounded-full flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 animate-spin-slow" />
          </div>
          <div className="flex-grow min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-red-500 text-[9px] font-bold uppercase tracking-widest font-button animate-pulse flex items-center gap-1">
                ● Live Flash Sale
              </span>
              <button onClick={() => setShowFlashSaleToast(false)} className="text-gray-500 hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs font-body font-medium truncate text-gray-200">
              Get <strong>15% OFF</strong> Evening Silk Gowns
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-gray-400 font-button tracking-wider uppercase">Closes In:</span>
              <span className="font-mono text-red-500 font-bold text-xs">{formatTime(flashSaleTime)}</span>
            </div>
          </div>
          <button 
            onClick={() => {
              window.dispatchEvent(new CustomEvent('navigate-shop', { detail: { filter: 'Trending' } }));
              setShowFlashSaleToast(false);
            }}
            className="bg-red-600 hover:bg-white hover:text-luxury-black text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded transition-all shrink-0"
          >
            Claim
          </button>
        </div>
      )}
    </>
  );
}
