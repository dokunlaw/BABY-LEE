/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import SpecialOffers from './components/SpecialOffers';
import DiscountMarquee from './components/DiscountMarquee';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CheckoutModal from './components/CheckoutModal';
import AdminDashboard from './components/AdminDashboard';
import AllProducts from './components/AllProducts';
import ProductDetails from './components/ProductDetails';
import ConversionHub from './components/ConversionHub';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'store' | 'admin' | 'shop_all' | 'product_detail'>('store');
  const [shopFilter, setShopFilter] = useState<'New Arrivals' | 'Trending' | 'Recently Viewed' | null>(null);
  const [shopSearch, setShopSearch] = useState('');
  const [shopCategory, setShopCategory] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const isParamAdmin = urlParams.get('appParams') === 'admin';
      
      if (window.location.hash === '#admin' || isParamAdmin) {
        setCurrentView('admin');
      } else if (currentView === 'admin' && window.location.hash !== '#admin' && !isParamAdmin) {
        setCurrentView('store');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    // Also support popstate changes
    window.addEventListener('popstate', handleHashChange);
    handleHashChange();

    const handleToggleAdmin = () => {
      window.location.hash = '#admin';
    };
    const handleToggleShop = (e: Event) => {
      const customEvent = e as CustomEvent;
      setShopFilter(customEvent.detail?.filter || null);
      setShopSearch(customEvent.detail?.search || '');
      setShopCategory(customEvent.detail?.category || null);
      setCurrentView('shop_all');
      setSelectedProductId(null);
    };
    const handleGoHome = () => {
      setCurrentView('store');
      setSelectedProductId(null);
    };
    const handleNavigateCategory = (e: Event) => {
      const categoryName = (e as CustomEvent).detail?.category;
      if (!categoryName) return;
      setCurrentView('store');
      setSelectedProductId(null);
      setTimeout(() => {
        const formattedId = `category-card-${categoryName.toLowerCase().replace(/\s+/g, '-')}`;
        const el = document.getElementById(formattedId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.dispatchEvent(new CustomEvent('highlight-category', { detail: { category: categoryName } }));
        } else {
          const sec = document.getElementById('categories');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    };
    const handleOpenCheckout = () => setIsCheckoutOpen(true);
    const handleStoreSection = (e: Event) => {
      const target = (e as CustomEvent).detail?.target;
      setCurrentView('store');
      setSelectedProductId(null);
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    };
    const handleViewProduct = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.productId) {
        setSelectedProductId(customEvent.detail.productId);
        setCurrentView('product_detail');
      }
    };

    window.addEventListener('toggle-admin', handleToggleAdmin);
    window.addEventListener('navigate-shop', handleToggleShop);
    window.addEventListener('navigate-home', handleGoHome);
    window.addEventListener('navigate-category', handleNavigateCategory);
    window.addEventListener('open-checkout', handleOpenCheckout);
    window.addEventListener('navigate-store-section', handleStoreSection);
    window.addEventListener('view-product', handleViewProduct);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
      window.removeEventListener('toggle-admin', handleToggleAdmin);
      window.removeEventListener('navigate-shop', handleToggleShop);
      window.removeEventListener('navigate-home', handleGoHome);
      window.removeEventListener('navigate-category', handleNavigateCategory);
      window.removeEventListener('open-checkout', handleOpenCheckout);
      window.removeEventListener('navigate-store-section', handleStoreSection);
      window.removeEventListener('view-product', handleViewProduct);
    };
  }, [currentView]);

  const handleApplyDiscount = (percent: number, code: string) => {
    localStorage.setItem('babylee_active_coupon', code);
    localStorage.setItem('babylee_active_discount', percent.toString());
    window.dispatchEvent(new CustomEvent('apply-coupon', { detail: { percent, code } }));
  };

  if (currentView === 'admin') {
    return <AdminDashboard onBack={() => { window.location.hash = ''; setCurrentView('store'); }} />;
  }

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-electric-blue selection:text-white">
      <Navbar onCheckout={() => setIsCheckoutOpen(true)} />
      
      <main className="flex-grow pt-28">
        {currentView === 'store' && (
          <>
            <Hero />
            <TrustSection />
            <Categories />
            <FeaturedProducts />
            <SpecialOffers />
            <DiscountMarquee />
            <Testimonials />
            <Newsletter />
          </>
        )}

        {currentView === 'shop_all' && (
          <AllProducts initialFilter={shopFilter} initialSearch={shopSearch} initialCategory={shopCategory} />
        )}

        {currentView === 'product_detail' && selectedProductId && (
          <ProductDetails 
            productId={selectedProductId} 
            onBack={() => {
              if (shopFilter !== null) {
                setCurrentView('shop_all');
              } else {
                setCurrentView('store');
              }
            }} 
          />
        )}
      </main>

      <Footer />
      <WhatsAppButton />
      <ConversionHub onApplyDiscount={handleApplyDiscount} />
      
      {isCheckoutOpen && (
        <CheckoutModal onClose={() => setIsCheckoutOpen(false)} />
      )}
    </div>
  );
}
