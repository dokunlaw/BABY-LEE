import { Product } from '../types';
import { products } from '../data';

export interface CartItem {
  product: Product;
  quantity: number;
}

// Read current cart from local storage
export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('baby_lee_cart');
    if (!raw) return [];
    
    const items = JSON.parse(raw) as { id: string; quantity: number }[];
    return items.map(item => {
      const product = products.find(p => p.id === item.id);
      return product ? { product, quantity: item.quantity } : null;
    }).filter((item): item is CartItem => item !== null);
  } catch (e) {
    console.error('Failed to read cart', e);
    return [];
  }
}

// Add item to cart
export function addToCart(productId: string) {
  try {
    const raw = localStorage.getItem('baby_lee_cart');
    let items: { id: string; quantity: number }[] = raw ? JSON.parse(raw) : [];
    
    const existing = items.find(item => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ id: productId, quantity: 1 });
    }
    
    localStorage.setItem('baby_lee_cart', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('cart-updated'));
    
    // Trigger notification
    showToast(`Added item to cart!`);
  } catch (e) {
    console.error('Failed to add to cart', e);
  }
}

// Remove item or decrement quantity
export function removeFromCart(productId: string) {
  try {
    const raw = localStorage.getItem('baby_lee_cart');
    if (!raw) return;
    let items: { id: string; quantity: number }[] = JSON.parse(raw);
    items = items.filter(item => item.id !== productId);
    localStorage.setItem('baby_lee_cart', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('cart-updated'));
  } catch (e) {
    console.error('Failed to remove from cart', e);
  }
}

// Update quantity directly
export function updateCartQuantity(productId: string, quantity: number) {
  try {
    const raw = localStorage.getItem('baby_lee_cart');
    if (!raw) return;
    let items: { id: string; quantity: number }[] = JSON.parse(raw);
    if (quantity <= 0) {
      items = items.filter(item => item.id !== productId);
    } else {
      const existing = items.find(item => item.id === productId);
      if (existing) existing.quantity = quantity;
    }
    localStorage.setItem('baby_lee_cart', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('cart-updated'));
  } catch (e) {
    console.error('Failed to update cart quantity', e);
  }
}

// Get wishlist items
export function getWishlist(): string[] {
  try {
    const raw = localStorage.getItem('baby_lee_wishlist');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to read wishlist', e);
    return [];
  }
}

// Toggle wishlist status
export function toggleWishlist(productId: string): boolean {
  try {
    const raw = localStorage.getItem('baby_lee_wishlist');
    let items: string[] = raw ? JSON.parse(raw) : [];
    
    let added = false;
    if (items.includes(productId)) {
      items = items.filter(id => id !== productId);
    } else {
      items.push(productId);
      added = true;
    }
    
    localStorage.setItem('baby_lee_wishlist', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('wishlist-updated'));
    
    const prod = products.find(p => p.id === productId);
    if (prod) {
      showToast(added ? `"${prod.name}" added to Wishlist!` : `"${prod.name}" removed from Wishlist!`);
    }
    
    return added;
  } catch (e) {
    console.error('Failed to toggle wishlist', e);
    return false;
  }
}

// Toast notification helper
function showToast(message: string) {
  const toastId = 'baby-lee-toast';
  let container = document.getElementById(toastId);
  if (!container) {
    container = document.createElement('div');
    container.id = toastId;
    container.className = 'fixed bottom-5 right-5 z-[500] flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'bg-luxury-black text-white px-5 py-3 rounded-lg shadow-2xl border-l-4 border-premium-gold text-xs font-bold tracking-wider uppercase flex items-center gap-3 animate-slide-in pointer-events-auto transition-all duration-300 transform translate-y-0 opacity-100';
  toast.innerHTML = `
    <span>${message}</span>
    <button class="text-premium-gold hover:text-white ml-2 focus:outline-none" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 320);
  }, 4000);
}

// Clear the cart on successful checkout
export function clearCart() {
  try {
    localStorage.removeItem('baby_lee_cart');
    window.dispatchEvent(new CustomEvent('cart-updated'));
  } catch (e) {
    console.error('Failed to clear cart', e);
  }
}
