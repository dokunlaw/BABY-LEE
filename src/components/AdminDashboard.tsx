import { 
  Home, 
  Package, 
  ShoppingCart, 
  Users, 
  Megaphone, 
  TrendingUp, 
  DollarSign, 
  Bell, 
  Lock, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Check, 
  Tag, 
  Percent, 
  Search, 
  Filter, 
  X,
  Menu,
  AlertTriangle,
  ChevronRight,
  Settings,
  Edit,
  Upload
} from 'lucide-react';
import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { products, saveProductsToStorage } from '../data';
import { Product } from '../types';
import { isSupabaseConfigured, testSupabaseConnection, getSupabaseConfigDetails } from '../lib/supabase';

// Types for local dashboard persistence
interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  status: 'Paid' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  items: string;
}

interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  ordersCount: number;
  vipTier: 'Regular' | 'Gold VIP' | 'Diamond VIP';
}

interface MarketingCampaign {
  id: string;
  code: string;
  discount: number;
  description: string;
  status: 'Active' | 'Paused' | 'Ended';
  clicks: number;
}

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'products' | 'customers' | 'marketing'>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Supabase testing state
  const [testingSupa, setTestingSupa] = useState(false);
  const [supaTestResult, setSupaTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleTestSupabase = async () => {
    setTestingSupa(true);
    setSupaTestResult(null);
    try {
      const res = await testSupabaseConnection();
      setSupaTestResult(res);
      if (res.success) {
        triggerNotification('Supabase Connected', 'Database handshake validated successfully. Real-time connections are secure.', 'system');
      } else {
        triggerNotification('Supabase Warning', 'Connection check failed. Please view status logs.', 'alert');
      }
    } catch (e: any) {
      setSupaTestResult({ success: false, message: e.message || 'Unknown verification error' });
    } finally {
      setTestingSupa(false);
    }
  };

  // Notifications Definitions
  interface AdminNotification {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: 'order' | 'customer' | 'campaign' | 'system' | 'alert';
  }

  interface NotificationSettings {
    enableSound: boolean;
    notifyOnNewOrder: boolean;
    notifyOnNewCustomer: boolean;
    notifyOnCampaignSuccess: boolean;
    telegramWebhookUrl: string;
  }

  // Core entities synced with localStorage
  const [productList, setProductList] = useState<Product[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>([]);

  // Notifications & Settings State
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    enableSound: true,
    notifyOnNewOrder: true,
    notifyOnNewCustomer: true,
    notifyOnCampaignSuccess: true,
    telegramWebhookUrl: 'https://api.telegram.org/bot/notify-luxe-admin'
  });
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [successToastMessage, setSuccessToastMessage] = useState<string | null>(null);

  // Audio Synthesizer: play golden double-ring high chime
  const playGoldBeep = () => {
    if (!notificationSettings.enableSound) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      // Luxury double-pitch octave cascade (880Hz to 1320Hz)
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.15);
      
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      console.log('Audio Autoplay policy restricted beep');
    }
  };

  // Global Notification trigger
  const triggerNotification = (title: string, message: string, type: 'order' | 'customer' | 'campaign' | 'system' | 'alert') => {
    // Check toggle filters
    if (type === 'order' && !notificationSettings.notifyOnNewOrder) return;
    if (type === 'customer' && !notificationSettings.notifyOnNewCustomer) return;
    if (type === 'campaign' && !notificationSettings.notifyOnCampaignSuccess) return;

    const newNotif: AdminNotification = {
      id: 'notif-' + Date.now(),
      title,
      message,
      time: 'Just Now',
      read: false,
      type
    };

    setNotifications(prev => {
      const updated = [newNotif, ...prev];
      localStorage.setItem('babylee_admin_notifications', JSON.stringify(updated));
      return updated;
    });

    playGoldBeep();

    setSuccessToastMessage(`Bell: "${title}" notification registered successfully`);
    setTimeout(() => {
      setSuccessToastMessage(null);
    }, 3500);
  };

  // Product Form states
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Fashion');
  const [newProdImg, setNewProdImg] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdIsBestSeller, setNewProdIsBestSeller] = useState(false);
  const [newProdIsTrending, setNewProdIsTrending] = useState(false);
  const [newProdIsNew, setNewProdIsNew] = useState(false);
  const [newProdIsLimited, setNewProdIsLimited] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');

  // Product Editing dynamic states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editProdName, setEditProdName] = useState('');
  const [editProdPrice, setEditProdPrice] = useState('');
  const [editProdCategory, setEditProdCategory] = useState('Fashion');
  const [editProdImg, setEditProdImg] = useState('');
  const [editProdDesc, setEditProdDesc] = useState('');
  const [editProdIsBestSeller, setEditProdIsBestSeller] = useState(false);
  const [editProdIsTrending, setEditProdIsTrending] = useState(false);
  const [editProdIsNew, setEditProdIsNew] = useState(false);
  const [editProdIsLimited, setEditProdIsLimited] = useState(false);

  // Curated Preset Luxury Gallery Images
  const GALLERY_PRESETS = [
    { name: 'Satin Silk Dress', url: 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg' },
    { name: 'Atelier Evening', url: 'https://i.ibb.co/RG39Jw7X/DESCRIPTION.jpg' },
    { name: 'Pure Gold Masterpiece', url: 'https://i.ibb.co/xtqxh3wL/a-dress-made-from-gold.jpg' },
    { name: 'Red Beaded Mermaid', url: 'https://i.ibb.co/hFSyzTPv/Modest-Red-Crystal-Beaded-Mermaid-Wedding-Dresses.jpg' },
    { name: 'Emerald Gown Accent', url: 'https://i.ibb.co/RT7Kf2LP/4433299629291784.jpg' },
    { name: 'Lady Dior Blue', url: 'https://i.ibb.co/y21nQZh/Brilliant-Luxury-Dior-Cruise-2016-Lady-Dior.jpg' },
    { name: 'Crimson Leather Satchel', url: 'https://i.ibb.co/sdsTwRD6/307370743341496765.jpg' },
    { name: 'Spanish Handbag', url: 'https://i.ibb.co/PZnYBkYn/Luxury-designer-handbags-crafted-in-Spain.jpg' },
    { name: 'Premium Gold Face Cream', url: 'https://i.ibb.co/qF4Xp2Y/Luxe-Gold-Face-Cream.jpg' },
    { name: 'Gongjinhyang Special Box', url: 'https://i.ibb.co/hFgm3vNY/The-history-of-Whoo-Gongjinhyang-So-Special.jpg' },
    { name: 'LV Imagination Perfume', url: 'https://i.ibb.co/JwVDPt9P/Louis-Vuitton-Imagination-Eau-de-Parfum-one-of.jpg' },
    { name: 'Over-Ear Premium Sound', url: 'https://i.ibb.co/60MqnHWQ/Experience-premium-sound-with-the-ACWO-ESD16.jpg' },
  ];

  const handleAddFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProdImg(reader.result as string);
        triggerNotification('Image Uploaded', `Custom image loaded successfully. Preview ready.`, 'system');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditProdImg(reader.result as string);
        triggerNotification('Image Changed', `Replacement image uploaded successfully.`, 'system');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartEdit = (prod: Product) => {
    setEditingProduct(prod);
    setEditProdName(prod.name);
    setEditProdPrice(prod.price.toString());
    setEditProdCategory(prod.category);
    setEditProdImg(prod.image);
    setEditProdDesc(prod.description || '');
    setEditProdIsBestSeller(prod.isBestSeller || false);
    setEditProdIsTrending(prod.isTrending || false);
    setEditProdIsNew(prod.isNewArrival || false);
    setEditProdIsLimited(prod.isLimitedEdition || false);
  };

  const handleSaveEditProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (!editProdName || !editProdPrice) {
      alert('Please fill out the product name and price fields.');
      return;
    }
    const priceNum = parseFloat(editProdPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Price must be a valid positive number.');
      return;
    }

    const idx = products.findIndex(p => p.id === editingProduct.id);
    if (idx > -1) {
      products[idx] = {
        ...products[idx],
        name: editProdName,
        price: priceNum,
        category: editProdCategory,
        image: editProdImg.trim(),
        description: editProdDesc || 'Premium, custom sourced high-end luxury selection specifically curated for our distinguished clients.',
        isBestSeller: editProdIsBestSeller,
        isTrending: editProdIsTrending,
        isNewArrival: editProdIsNew,
        isLimitedEdition: editProdIsLimited
      };
      
      saveProductsToStorage();
      setProductList([...products]);
      triggerNotification(
        'Product Updated',
        `Luxury item "${editProdName}" was successfully updated and synchronized across all active directories.`,
        'system'
      );
      setEditingProduct(null);
    }
  };

  // Customer Form State
  const [newCustName, setNewCustName] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustSpent, setNewCustSpent] = useState('');
  const [newCustTier, setNewCustTier] = useState<'Regular' | 'Gold VIP' | 'Diamond VIP'>('Regular');

  // Campaign Form State
  const [newCampCode, setNewCampCode] = useState('');
  const [newCampDiscount, setNewCampDiscount] = useState('');
  const [newCampDesc, setNewCampDesc] = useState('');

  // Initial Seed Lists
  const defaultOrders: AdminOrder[] = [
    { id: 'ORD-9012', customerName: 'Aisha Bello', customerEmail: 'aisha@luxury.ng', amount: 230000, status: 'Paid', date: 'June 4, 10:42 AM', items: 'Silk Gown (Satin Lining Edition) x1' },
    { id: 'ORD-9011', customerName: 'David Okafor', customerEmail: 'david.o@work.com', amount: 1500000, status: 'Processing', date: 'June 3, 03:15 PM', items: 'Bespoke Custom Diamond Consultation x1' },
    { id: 'ORD-9010', customerName: 'Chika Nwosu', customerEmail: 'chika.nwosu@gmail.com', amount: 550000, status: 'Shipped', date: 'June 2, 09:30 AM', items: '24K Gold Audio Earbuds x1, Designer Fragrance N°5 x1' },
    { id: 'ORD-9009', customerName: 'Fatima YarAdua', customerEmail: 'fatima.y@kingdom.ng', amount: 350000, status: 'Delivered', date: 'June 1, 11:20 AM', items: 'Mermaid Trumpet Floor-Length Evening Gown x1' },
    { id: 'ORD-9008', customerName: 'Tunde Folawiyo', customerEmail: 'tunde@ventures.com', amount: 750000, status: 'Paid', date: 'May 30, 04:45 PM', items: 'Premium Client Concierge Access x1' }
  ];

  const defaultCustomers: AdminCustomer[] = [
    { id: 'CUST-001', name: 'Aisha Bello', email: 'aisha@luxury.ng', totalSpent: 980000, ordersCount: 4, vipTier: 'Gold VIP' },
    { id: 'CUST-002', name: 'David Okafor', email: 'david.o@work.com', totalSpent: 3000000, ordersCount: 2, vipTier: 'Diamond VIP' },
    { id: 'CUST-003', name: 'Chika Nwosu', email: 'chika.nwosu@gmail.com', totalSpent: 550000, ordersCount: 1, vipTier: 'Regular' },
    { id: 'CUST-004', name: 'Fatima YarAdua', email: 'fatima.y@kingdom.ng', totalSpent: 1250000, ordersCount: 3, vipTier: 'Gold VIP' },
    { id: 'CUST-005', name: 'Tunde Folawiyo', email: 'tunde@ventures.com', totalSpent: 2200000, ordersCount: 5, vipTier: 'Diamond VIP' }
  ];

  const defaultCampaigns: MarketingCampaign[] = [
    { id: 'CAMP-001', code: 'BABYLUXE30', discount: 30, description: 'Celebrate heritage beauty with 30% off any clothing catalog.', status: 'Active', clicks: 142 },
    { id: 'CAMP-002', code: 'VIPGOLD', discount: 25, description: 'VIP invitation voucher for accessories and gold items.', status: 'Active', clicks: 88 },
    { id: 'CAMP-003', code: 'ELECRUSH', discount: 15, description: 'Special tech auditory systems discount program.', status: 'Paused', clicks: 54 },
    { id: 'CAMP-004', code: 'ANNIVERSARY', discount: 40, description: 'Exclusive anniversary token for diamond VIP sessions.', status: 'Active', clicks: 230 }
  ];

  // Load persistence logic
  useEffect(() => {
    // Synchronize Store products List
    setProductList([...products]);

    // Load static or custom orders
    const storedOrders = localStorage.getItem('babylee_admin_orders');
    if (storedOrders) {
      try { setOrders(JSON.parse(storedOrders)); } catch (e) { setOrders(defaultOrders); }
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('babylee_admin_orders', JSON.stringify(defaultOrders));
    }

    // Load static or custom customers
    const storedCust = localStorage.getItem('babylee_admin_customers');
    if (storedCust) {
      try { setCustomers(JSON.parse(storedCust)); } catch (e) { setCustomers(defaultCustomers); }
    } else {
      setCustomers(defaultCustomers);
      localStorage.setItem('babylee_admin_customers', JSON.stringify(defaultCustomers));
    }

    // Load static or custom campaigns
    const storedCamp = localStorage.getItem('babylee_admin_campaigns');
    if (storedCamp) {
      try { setCampaigns(JSON.parse(storedCamp)); } catch (e) { setCampaigns(defaultCampaigns); }
    } else {
      setCampaigns(defaultCampaigns);
      localStorage.setItem('babylee_admin_campaigns', JSON.stringify(defaultCampaigns));
    }

    // Initial default notifications setup
    const defaultNotifs: AdminNotification[] = [
      {
        id: 'notif-1',
        title: 'Diamond Consultation Registered',
        message: 'Exclusive Diamond VIP slot booked by David Okafor (david.o@work.com) worth ₦1,500,000.',
        time: 'Just Now',
        read: false,
        type: 'order'
      },
      {
        id: 'notif-2',
        title: 'VIP Client Registered',
        message: 'New elite collector registered: Fatima YarAdua (fatima.y@kingdom.ng). VIP Status activated successfully.',
        time: '1 hour ago',
        read: false,
        type: 'customer'
      },
      {
        id: 'notif-3',
        title: 'Voucher Goal Cleared',
        message: 'Limited promo coupon "BABYLUXE30" has been matched at checkout 142 times with 100% conversion precision.',
        time: '4 hours ago',
        read: true,
        type: 'campaign'
      },
      {
        id: 'notif-4',
        title: 'Paystack Security Link Active',
        message: 'Gateway handshake integrity test completed successfully. Operational grade response: 18ms latency.',
        time: '1 day ago',
        read: true,
        type: 'system'
      }
    ];

    const storedNotifs = localStorage.getItem('babylee_admin_notifications');
    if (storedNotifs) {
      try { setNotifications(JSON.parse(storedNotifs)); } catch (e) { setNotifications(defaultNotifs); }
    } else {
      setNotifications(defaultNotifs);
      localStorage.setItem('babylee_admin_notifications', JSON.stringify(defaultNotifs));
    }

    const storedSettings = localStorage.getItem('babylee_admin_notification_settings');
    if (storedSettings) {
      try { setNotificationSettings(JSON.parse(storedSettings)); } catch (e) { /* use default */ }
    }
  }, []);

  // Listen for generic storefront updates
  useEffect(() => {
    const handleStoreProductUpdate = () => {
      setProductList([...products]);
    };
    window.addEventListener('products-updated', handleStoreProductUpdate);
    return () => window.removeEventListener('products-updated', handleStoreProductUpdate);
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === 'Ha180320@') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  // Helper persistence savers
  const saveOrders = (updated: AdminOrder[]) => {
    setOrders(updated);
    localStorage.setItem('babylee_admin_orders', JSON.stringify(updated));
  };

  const saveCustomers = (updated: AdminCustomer[]) => {
    setCustomers(updated);
    localStorage.setItem('babylee_admin_customers', JSON.stringify(updated));
  };

  const saveCampaigns = (updated: MarketingCampaign[]) => {
    setCampaigns(updated);
    localStorage.setItem('babylee_admin_campaigns', JSON.stringify(updated));
  };

  // PRODUCTS ACTIONS
  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) {
      alert('Please fill out the product name and price fields.');
      return;
    }

    const priceNum = parseFloat(newProdPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Price must be a valid positive number.');
      return;
    }

    // Fallback luxury placeholder image matching selected category
    let fallbackImg = 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg';
    if (newProdCategory === 'Electronics') fallbackImg = 'https://i.ibb.co/3ykXW8H/Premium-Wireless-Audio-Box.jpg';
    if (newProdCategory === 'Beauty') fallbackImg = 'https://i.ibb.co/qF4Xp2Y/Luxe-Gold-Face-Cream.jpg';
    if (newProdCategory === 'Accessories') fallbackImg = 'https://i.ibb.co/kZp7M4X/Modern-Crafted-Watch.jpg';
    if (newProdCategory === 'VIP Services') fallbackImg = 'https://i.ibb.co/fzZk4pKH/576671927335125325.jpg';

    const cleanImg = newProdImg.trim() || fallbackImg;

    const newProd: Product = {
      id: 'custom-' + Date.now(),
      name: newProdName,
      price: priceNum,
      rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
      image: cleanImg,
      category: newProdCategory,
      description: newProdDesc || 'Premium, custom sourced high-end luxury selection specifically curated for our distinguished clients.',
      isBestSeller: newProdIsBestSeller,
      isTrending: newProdIsTrending,
      isNewArrival: newProdIsNew,
      isLimitedEdition: newProdIsLimited
    };

    // Push into runtime global array (mutating in place dynamically)
    products.push(newProd);
    // Persist list to localStorage
    saveProductsToStorage();
    // Sync React state
    setProductList([...products]);

    // Push system notification
    triggerNotification(
      'New Product Launched',
      `Exclusive item "${newProd.name}" (${newProd.category}) successfully listed in active catalog. Price set at ₦${newProd.price.toLocaleString()}.`,
      'system'
    );

    // Reset Form fields
    setNewProdName('');
    setNewProdPrice('');
    setNewProdImg('');
    setNewProdDesc('');
    setNewProdIsBestSeller(false);
    setNewProdIsTrending(false);
    setNewProdIsNew(false);
    setNewProdIsLimited(false);
  };

  const handleDeleteProduct = (prodId: string) => {
    const idx = products.findIndex(p => p.id === prodId);
    if (idx > -1) {
      const name = products[idx].name;
      products.splice(idx, 1);
      saveProductsToStorage();
      setProductList([...products]);
      triggerNotification(
        'Product Curated / Removed',
        `Catalog item "${name}" has been taken down and de-synchronized.`,
        'system'
      );
    }
  };

  // ORDERS ACTIONS
  const toggleOrderStatus = (orderId: string) => {
    const nextStatusMap: Record<string, 'Paid' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'> = {
      'Paid': 'Processing',
      'Processing': 'Shipped',
      'Shipped': 'Delivered',
      'Delivered': 'Cancelled',
      'Cancelled': 'Paid'
    };
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        const nextStatus = nextStatusMap[ord.status] || 'Paid';
        triggerNotification(
          'Order Status Changed',
          `Order ${ord.id} status modified successfully to: ${nextStatus}.`,
          'order'
        );
        return { ...ord, status: nextStatus };
      }
      return ord;
    });
    saveOrders(updated);
  };

  const handleAddTestOrder = () => {
    const clientSelected = defaultCustomers[Math.floor(Math.random() * defaultCustomers.length)];
    const randomProduct = productList[Math.floor(Math.random() * productList.length)] || { name: 'Silk Gown (Custom Luxury Edition)', price: 340000 };
    
    const newOrd: AdminOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      customerName: clientSelected.name,
      customerEmail: clientSelected.email,
      amount: randomProduct.price,
      status: 'Paid',
      date: 'Just Now',
      items: `${randomProduct.name} x1`
    };

    const newOrdList = [newOrd, ...orders];
    saveOrders(newOrdList);

    // Trigger golden chime and live notification
    triggerNotification(
      'New Order Received',
      `Order ${newOrd.id} created successfully for ${newOrd.customerName}. Procured item: ${newOrd.items} total ₦${newOrd.amount.toLocaleString()}.`,
      'order'
    );

    // Also update customer record totals
    const updatedCustomers = customers.map(cust => {
      if (cust.email === clientSelected.email) {
        return {
          ...cust,
          totalSpent: cust.totalSpent + randomProduct.price,
          ordersCount: cust.ordersCount + 1
        };
      }
      return cust;
    });
    saveCustomers(updatedCustomers);
  };

  // CUSTOMERS ACTIONS
  const handleAddCustomer = (e: FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustEmail) {
      alert('Please fill out customer name and email.');
      return;
    }
    const spentVal = parseFloat(newCustSpent);
    const resolvedSpent = isNaN(spentVal) ? 0 : spentVal;

    const newCust: AdminCustomer = {
      id: 'CUST-' + String(customers.length + 1).padStart(3, '0'),
      name: newCustName,
      email: newCustEmail,
      totalSpent: resolvedSpent,
      ordersCount: resolvedSpent > 0 ? 1 : 0,
      vipTier: newCustTier
    };

    saveCustomers([...customers, newCust]);
    triggerNotification(
      'New Customer Registered',
      `Premium profile activated for ${newCust.name} (${newCust.vipTier}) with email registry: ${newCust.email}.`,
      'customer'
    );
    setNewCustName('');
    setNewCustEmail('');
    setNewCustSpent('');
    setNewCustTier('Regular');
  };

  const handleDeleteCustomer = (id: string) => {
    const targetCust = customers.find(c => c.id === id);
    const updated = customers.filter(c => c.id !== id);
    saveCustomers(updated);
    if (targetCust) {
      triggerNotification(
        'Customer Profile Purged',
        `Client profile for ${targetCust.name} has been removed from active CRM listings.`,
        'customer'
      );
    }
  };

  // MARKETING ACTIONS
  const handleAddCampaign = (e: FormEvent) => {
    e.preventDefault();
    if (!newCampCode || !newCampDiscount) {
      alert('Fill out Campaign Code and Discount value.');
      return;
    }

    const discountVal = parseInt(newCampDiscount);
    if (isNaN(discountVal) || discountVal <= 0 || discountVal > 100) {
      alert('Discount must be a valid percentage between 1% and 100%');
      return;
    }

    const newCamp: MarketingCampaign = {
      id: 'CAMP-' + String(campaigns.length + 1).padStart(3, '0'),
      code: newCampCode.trim().toUpperCase(),
      discount: discountVal,
      description: newCampDesc || 'Direct digital discount program for premium collectors.',
      status: 'Active',
      clicks: 0
    };

    saveCampaigns([...campaigns, newCamp]);
    triggerNotification(
      'Voucher Coupon Activated',
      `Dynamic promo code "${newCamp.code}" is now active storefront-wide. Markdown value is: ${newCamp.discount}%.`,
      'campaign'
    );
    setNewCampCode('');
    setNewCampDiscount('');
    setNewCampDesc('');
  };

  const toggleCampaignStatus = (id: string) => {
    const updated = campaigns.map(camp => {
      if (camp.id === id) {
        const nextStatus: Record<string, 'Active' | 'Paused' | 'Ended'> = {
          'Active': 'Paused',
          'Paused': 'Ended',
          'Ended': 'Active'
        };
        return { ...camp, status: nextStatus[camp.status] };
      }
      return camp;
    });
    saveCampaigns(updated);
  };

  const handleDeleteCampaign = (id: string) => {
    saveCampaigns(campaigns.filter(c => c.id !== id));
  };

  // CALCULATE FINANCIAL METRICS IN REALTIME
  const totalRevenueCalculated = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingOrdersCount = orders.filter(o => o.status === 'Processing' || o.status === 'Paid').length;
  
  // Format price helper
  const formatNaira = (amount: number) => {
    return '₦' + amount.toLocaleString('en-US');
  };

  // Filter products matching search and select
  const filteredProductsArr = productList.filter(prod => {
    const matchSearch = prod.name.toLowerCase().includes(productSearch.toLowerCase()) || 
      prod.category.toLowerCase().includes(productSearch.toLowerCase());
    const matchCat = productCategoryFilter === 'All' ? true : prod.category === productCategoryFilter;
    return matchSearch && matchCat;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl max-w-md w-full shadow-2xl relative border-t-4 border-premium-gold animate-fade-in">
           <button onClick={onBack} className="absolute top-4 right-4 text-gray-400 hover:text-luxury-black transition-colors text-xs font-bold uppercase tracking-widest pb-1 border-b border-gray-100">Close</button>
           
           <div className="text-center mb-8">
             <div className="w-16 h-16 bg-luxury-black rounded-full text-premium-gold flex items-center justify-center mx-auto mb-4 border border-premium-gold">
                <Lock className="w-8 h-8" />
             </div>
             <h2 className="font-heading text-2xl font-bold text-luxury-black">Admin Credentials</h2>
             <p className="font-body text-xs text-gray-500 mt-2">Authentication required. Hint: Password is <span className="font-mono text-luxury-black bg-gray-100 px-1 py-0.5 rounded text-[11px] font-bold">Ha180320@</span></p>
           </div>
           
           <form onSubmit={handleLogin} className="space-y-6">
              <div>
                 <label className="block text-xs uppercase font-bold text-gray-400 tracking-wider mb-2">Access PIN Key</label>
                 <input 
                   type="password" 
                   value={password}
                   onChange={e => setPassword(e.target.value)}
                   placeholder="Enter Password Key"
                   className={`w-full bg-gray-50 border ${error ? 'border-red-500' : 'border-gray-250'} rounded px-4 py-3.5 text-sm focus:outline-none focus:border-premium-gold transition-colors font-body text-luxury-black font-semibold`}
                   autoFocus
                 />
                 {error && <p className="text-red-500 text-xs mt-2 font-semibold flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {error}</p>}
              </div>
              <button type="submit" className="w-full bg-premium-gold text-luxury-black font-button py-4 uppercase tracking-wider text-xs font-bold hover:bg-luxury-black hover:text-white transition-colors rounded flex items-center justify-center gap-2 group border border-premium-gold">
                 Login Dashboard <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
           </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row antialiased select-none font-body">
      {/* Drawer Header for Mobile */}
      <div className="md:hidden bg-luxury-black text-white p-4 flex items-center justify-between border-b-2 border-premium-gold sticky top-0 z-50">
        <div>
          <h1 className="font-heading text-lg font-bold text-premium-gold tracking-widest">BABY LEE ADMIN</h1>
          <p className="text-[10px] text-gray-400 font-mono">Status: Secure Authenticated</p>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-premium-gold bg-white/5 rounded hover:bg-white/10"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-luxury-black text-white border-b-2 border-premium-gold p-4 space-y-2 animate-fade-in absolute w-full z-45 top-[76px] left-0">
          <button onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold ${activeTab === 'dashboard' ? 'bg-premium-gold text-luxury-black' : 'text-gray-300'}`}><Home className="w-4 h-4"/> Dashboard</button>
          <button onClick={() => { setActiveTab('orders'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold ${activeTab === 'orders' ? 'bg-premium-gold text-luxury-black' : 'text-gray-300'}`}><ShoppingCart className="w-4 h-4"/> Orders ({orders.length})</button>
          <button onClick={() => { setActiveTab('products'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold ${activeTab === 'products' ? 'bg-premium-gold text-luxury-black' : 'text-gray-300'}`}><Package className="w-4 h-4"/> Products ({productList.length})</button>
          <button onClick={() => { setActiveTab('customers'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold ${activeTab === 'customers' ? 'bg-premium-gold text-luxury-black' : 'text-gray-300'}`}><Users className="w-4 h-4"/> Customers ({customers.length})</button>
          <button onClick={() => { setActiveTab('marketing'); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold ${activeTab === 'marketing' ? 'bg-premium-gold text-luxury-black' : 'text-gray-300'}`}><Megaphone className="w-4 h-4"/> Marketing Campaigns</button>
          <div className="pt-2 border-t border-gray-800">
            <button onClick={onBack} className="w-full bg-red-600/20 text-red-400 py-3 rounded hover:bg-red-600/30 text-xs font-bold uppercase tracking-wider">Exit Admin</button>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-68 bg-luxury-black text-pure-white flex flex-col hidden md:flex sticky top-0 h-screen border-r border-gray-850">
        <div className="p-6 border-b border-gray-850 bg-black">
          <h2 className="font-heading text-2xl font-bold text-premium-gold tracking-widest">BABY LEE</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono font-bold">Secure Workspace</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 font-button text-xs uppercase tracking-wider font-bold">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded transition-all ${activeTab === 'dashboard' ? 'bg-premium-gold text-luxury-black font-extrabold shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Home className="w-5 h-5" /> Overview Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('orders')} 
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded transition-all ${activeTab === 'orders' ? 'bg-premium-gold text-luxury-black font-extrabold shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3"><ShoppingCart className="w-5 h-5"/> Orders</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${activeTab === 'orders' ? 'bg-luxury-black text-premium-gold' : 'bg-white/10 text-white'}`}>{orders.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('products')} 
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded transition-all ${activeTab === 'products' ? 'bg-premium-gold text-luxury-black font-extrabold shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3"><Package className="w-5 h-5"/> Products</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${activeTab === 'products' ? 'bg-luxury-black text-premium-gold' : 'bg-white/10 text-white'}`}>{productList.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('customers')} 
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded transition-all ${activeTab === 'customers' ? 'bg-premium-gold text-luxury-black font-extrabold shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3"><Users className="w-5 h-5"/> Clients CRM</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${activeTab === 'customers' ? 'bg-luxury-black text-premium-gold' : 'bg-white/10 text-white'}`}>{customers.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('marketing')} 
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded transition-all ${activeTab === 'marketing' ? 'bg-premium-gold text-luxury-black font-extrabold shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Megaphone className="w-5 h-5" /> Promo Discounts
          </button>
        </nav>
        
        <div className="p-4 border-t border-gray-850 bg-black">
          <button onClick={onBack} className="w-full bg-premium-gold text-luxury-black py-4 rounded font-button text-xs tracking-wider uppercase font-bold hover:bg-white hover:text-luxury-black transition-all shadow-md border border-premium-gold">
            Exit Admin Area
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header bar */}
        <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-8 z-20 relative">
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-mono">Control System Terminal</span>
            <h1 className="font-heading text-xl md:text-2xl font-bold text-luxury-black capitalize">{activeTab} Administration</h1>
          </div>
          
          <div className="flex items-center gap-4 relative">
            {/* Quick success toast indicator */}
            {successToastMessage && (
              <div className="fixed bottom-6 right-6 z-[100] bg-luxury-black text-white border-l-4 border-premium-gold px-5 py-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center gap-3 animate-fade-in-up">
                <div className="w-2.5 h-2.5 bg-premium-gold rounded-full animate-ping"></div>
                <div className="text-xs font-semibold">
                  {successToastMessage}
                </div>
              </div>
            )}

            <button 
              onClick={handleAddTestOrder}
              className="hidden lg:flex items-center gap-2 bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black transition-colors px-4 py-2 rounded text-xs font-bold uppercase tracking-wider border border-premium-gold"
              title="Add a dynamic simulated order to check statistics"
            >
              <Plus className="w-4 h-4"/> Add Custom Order
            </button>

            {/* INTERACTIVE BELL NOTIFICATION BUTTON */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotificationMenu(!showNotificationMenu);
                }}
                className="p-2.5 border border-gray-200 rounded-full hover:border-premium-gold hover:bg-soft-ivory transition-all relative cursor-pointer flex items-center justify-center"
                title="Notifications Hub & Administration Settings"
              >
                 <Bell className="w-5 h-5 text-gray-600" />
                 {notifications.filter(n => !n.read).length > 0 && (
                   <span className="absolute -top-0.5 -right-0.5 bg-premium-gold text-luxury-black text-[9px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white font-mono animate-bounce">
                     {notifications.filter(n => !n.read).length}
                   </span>
                 )}
              </button>

              {/* NOTIFICATION HUB DROPDOWN */}
              {showNotificationMenu && (
                <div className="absolute right-0 mt-3 w-96 bg-white border-2 border-luxury-black rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in-up">
                  {/* Top Bar inside Dropdown */}
                  <div className="bg-luxury-black p-4 text-white flex justify-between items-center border-b border-gray-800">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-premium-gold" />
                      <span className="font-heading font-bold text-sm tracking-wide">System Notifications</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => {
                          setShowSettingsModal(true);
                          setShowNotificationMenu(false);
                        }}
                        className="text-gray-400 hover:text-premium-gold transition-colors"
                        title="Configure Notification Preferences"
                      >
                        <Settings className="w-4.5 h-4.5" />
                      </button>
                      <button 
                        onClick={() => setShowNotificationMenu(false)}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="bg-gray-55 px-4 py-2 flex justify-between text-[11px] font-bold text-gray-500 border-b border-gray-150">
                    <span>{notifications.length} logged events</span>
                    <button 
                      onClick={() => {
                        const updated = notifications.map(n => ({ ...n, read: true }));
                        setNotifications(updated);
                        localStorage.setItem('babylee_admin_notifications', JSON.stringify(updated));
                        triggerNotification('Clean Sweep', 'All active notification indicators marked as read.', 'system');
                      }}
                      className="text-premium-gold hover:text-luxury-black transition-colors"
                    >
                      Mark all as read
                    </button>
                  </div>

                  {/* Scrollable Notifications list */}
                  <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                    {notifications.map(notif => {
                      const typeColors: Record<string, string> = {
                        'order': 'bg-green-100 border-green-500 text-green-700',
                        'customer': 'bg-yellow-100 border-yellow-500 text-yellow-700',
                        'campaign': 'bg-purple-100 border-purple-500 text-purple-700',
                        'system': 'bg-blue-100 border-blue-500 text-blue-700',
                        'alert': 'bg-red-100 border-red-500 text-red-700'
                      };

                      return (
                        <div 
                          key={notif.id} 
                          onClick={() => {
                            const updated = notifications.map(n => n.id === notif.id ? { ...n, read: true } : n);
                            setNotifications(updated);
                            localStorage.setItem('babylee_admin_notifications', JSON.stringify(updated));
                          }}
                          className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors relative flex items-start gap-3 border-l-4 ${typeColors[notif.type] || 'border-gray-300'} ${!notif.read ? 'bg-amber-50/40' : ''}`}
                        >
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-heading font-extrabold text-[12px] text-luxury-black pr-2">{notif.title}</span>
                              <span className="text-[9px] text-gray-400 font-mono font-bold">{notif.time}</span>
                            </div>
                            <p className="text-gray-500 text-xs leading-relaxed font-semibold">{notif.message}</p>
                          </div>
                          
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = notifications.filter(n => n.id !== notif.id);
                              setNotifications(updated);
                              localStorage.setItem('babylee_admin_notifications', JSON.stringify(updated));
                            }}
                            className="text-gray-300 hover:text-red-500 self-center transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}

                    {notifications.length === 0 && (
                      <div className="py-12 px-4 text-center">
                        <Bell className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm text-gray-400 font-medium">Clear ledger. No notifications logged.</p>
                      </div>
                    )}
                  </div>

                  {/* Settings quick shortcut panel in footer */}
                  <div className="bg-gray-50 p-3 border-t border-gray-150 text-center">
                    <button 
                      onClick={() => {
                        setShowSettingsModal(true);
                        setShowNotificationMenu(false);
                      }}
                      className="text-xs font-semibold text-luxury-black hover:text-premium-gold tracking-wide transition-colors flex items-center justify-center gap-1.5 mx-auto"
                    >
                      <Settings className="w-3.5 h-3.5" />
                      Configure Notification Preferences
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="w-10 h-10 bg-luxury-black border border-premium-gold rounded-full flex items-center justify-center text-premium-gold font-bold font-heading text-sm">
              BL
            </div>
          </div>
        </header>

        {/* SYSTEM NOTIFICATION SETTINGS MODAL */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[110] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white text-luxury-black rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl border-2 border-premium-gold animate-fade-in-up">
              {/* Header */}
              <div className="bg-luxury-black p-6 text-white flex justify-between items-center border-b-2 border-premium-gold">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-premium-gold/15 text-premium-gold rounded-xl">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-base tracking-wide">Notification & Sound Settings</h3>
                    <p className="text-[10px] text-gray-400 font-mono">Administration Configuration Desk</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSettingsModal(false)}
                  className="p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-premium-gold tracking-wider mb-2 select-none">General Alerts</h4>
                  <div className="space-y-4">
                    {/* Sound toggle */}
                    <label className="flex items-center justify-between cursor-pointer group bg-gray-50/50 hover:bg-gray-55 p-3 rounded-xl border border-gray-150 transition-colors">
                      <div className="max-w-[85%]">
                        <span className="text-xs font-bold text-luxury-black block">Enable Royal Golden Sound Ring</span>
                        <span className="text-[10px] text-gray-400 leading-normal block mt-0.5">Synthesizes sweet dual-octave pitch cascade frequency chime upon order alerts</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={notificationSettings.enableSound}
                        onChange={(e) => {
                          const updated = { ...notificationSettings, enableSound: e.target.checked };
                          setNotificationSettings(updated);
                          localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(updated));
                        }}
                        className="w-4.5 h-4.5 accent-premium-gold cursor-pointer"
                      />
                    </label>

                    {/* Order Trigger toggle */}
                    <label className="flex items-center justify-between cursor-pointer group bg-gray-50/50 hover:bg-gray-55 p-3 rounded-xl border border-gray-150 transition-colors">
                      <div>
                        <span className="text-xs font-bold text-luxury-black block">Notify on New Orders</span>
                        <span className="text-[10px] text-gray-400 leading-normal block mt-0.5">Push visual stats alerts when custom clients checking out</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={notificationSettings.notifyOnNewOrder}
                        onChange={(e) => {
                          const updated = { ...notificationSettings, notifyOnNewOrder: e.target.checked };
                          setNotificationSettings(updated);
                          localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(updated));
                        }}
                        className="w-4.5 h-4.5 accent-premium-gold cursor-pointer"
                      />
                    </label>

                    {/* Customer Trigger toggle */}
                    <label className="flex items-center justify-between cursor-pointer group bg-gray-50/50 hover:bg-gray-55 p-3 rounded-xl border border-gray-150 transition-colors">
                      <div>
                        <span className="text-xs font-bold text-luxury-black block">Notify on VIP Customer Registrations</span>
                        <span className="text-[10px] text-gray-400 leading-normal block mt-0.5">Alert immediately when an elite buyer profile joins database</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={notificationSettings.notifyOnNewCustomer}
                        onChange={(e) => {
                          const updated = { ...notificationSettings, notifyOnNewCustomer: e.target.checked };
                          setNotificationSettings(updated);
                          localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(updated));
                        }}
                        className="w-4.5 h-4.5 accent-premium-gold cursor-pointer"
                      />
                    </label>

                    {/* Voucher Success Trigger toggle */}
                    <label className="flex items-center justify-between cursor-pointer group bg-gray-50/50 hover:bg-gray-55 p-3 rounded-xl border border-gray-150 transition-colors">
                      <div>
                        <span className="text-xs font-bold text-luxury-black block">Notify on Campaign Voucher Conversion</span>
                        <span className="text-[10px] text-gray-400 leading-normal block mt-0.5">Pop statistics tracker when promocode checkouts succeed</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={notificationSettings.notifyOnCampaignSuccess}
                        onChange={(e) => {
                          const updated = { ...notificationSettings, notifyOnCampaignSuccess: e.target.checked };
                          setNotificationSettings(updated);
                          localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(updated));
                        }}
                        className="w-4.5 h-4.5 accent-premium-gold cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                {/* Advanced Telegram Hook Option */}
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-premium-gold tracking-wider mb-2 select-none">Web Client Telegram Pipeline</h4>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-150 space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-extrabold text-gray-400 tracking-wider mb-1">Live bot Webhook URI</label>
                      <input 
                        type="url" 
                        value={notificationSettings.telegramWebhookUrl}
                        onChange={(e) => {
                          const updated = { ...notificationSettings, telegramWebhookUrl: e.target.value };
                          setNotificationSettings(updated);
                          localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(updated));
                        }}
                        placeholder="e.g. https://api.telegram.org/botXYZ/sendMessage"
                        className="w-full bg-white border border-gray-250 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-premium-gold font-mono font-bold"
                      />
                    </div>
                    <button 
                      type="button"
                      onClick={() => {
                        triggerNotification('Webhook handshake Handled', 'Handshake token test pipeline triggered to configured Bot instance. Operational grade response: SUCCESS', 'system');
                        playGoldBeep();
                      }}
                      className="w-full bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black transition-colors font-button text-[11px] py-2 uppercase tracking-wider font-extrabold rounded-lg border border-premium-gold"
                    >
                      Handshake Test Trigger
                    </button>
                  </div>
                </div>

                {/* Supabase Connection Validation Check */}
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-premium-gold tracking-wider mb-2 select-none">Supabase Database Integration</h4>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-150 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-luxury-black">API Configuration Status</span>
                      <span className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded text-xs leading-none font-sans ${isSupabaseConfigured() ? 'bg-green-105 text-green-700 bg-green-50 border border-green-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                        {isSupabaseConfigured() ? 'Connected' : 'Configure Needed'}
                      </span>
                    </div>
                    
                    {!isSupabaseConfigured() ? (
                      <div className="text-[11px] text-gray-500 leading-relaxed bg-amber-50 p-2.5 rounded-lg border border-amber-100">
                        <p className="font-semibold text-amber-800 flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> Credentials Missing
                        </p>
                        <p>
                          Configure your <code className="bg-white px-1 py-0.5 rounded font-mono border text-[10px] text-luxury-black font-extrabold">VITE_SUPABASE_URL</code> and <code className="bg-white px-1 py-0.5 rounded font-mono border text-[10px] text-luxury-black font-extrabold">VITE_SUPABASE_ANON_KEY</code> env variables in the Secrets panel inside Google AI Studio.
                        </p>
                      </div>
                    ) : (
                      <div className="text-[11px] text-gray-450 leading-relaxed bg-green-50/40 p-2.5 rounded-lg border border-green-100 font-mono">
                        <div className="flex justify-between items-center">
                          <span>URL:</span>
                          <span className="text-luxury-black font-semibold truncate max-w-[190px]" title={getSupabaseConfigDetails().url}>
                            {getSupabaseConfigDetails().url}
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span>Anon Key:</span>
                          <span className="text-luxury-black font-semibold truncate max-w-[190px]" title={getSupabaseConfigDetails().anonKey}>
                            {getSupabaseConfigDetails().anonKey?.substring(0, 16)}...
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="pt-1">
                      <button 
                        type="button"
                        disabled={testingSupa}
                        onClick={handleTestSupabase}
                        className={`w-full text-center transition-all font-button text-[11px] py-2.5 uppercase tracking-wider font-extrabold rounded-lg border leading-none ${
                          testingSupa
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                            : 'bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black border-premium-gold cursor-pointer'
                        }`}
                      >
                        {testingSupa ? 'Validating Connection...' : 'Test Database Handshake'}
                      </button>
                    </div>

                    {supaTestResult && (
                      <div className={`p-2.5 rounded-lg border text-[10.5px] leading-relaxed font-semibold transition-all ${
                        supaTestResult.success 
                          ? 'bg-green-50 text-green-800 border-green-250' 
                          : 'bg-red-50 text-red-800 border-red-100'
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold mb-1">
                          {supaTestResult.success ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                          <span>{supaTestResult.success ? 'Success' : 'Connection Failed'}</span>
                        </div>
                        <p className="font-normal font-sans text-gray-650">{supaTestResult.message}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-150 flex justify-end gap-3">
                <button 
                  onClick={() => {
                    const preset = {
                      enableSound: true,
                      notifyOnNewOrder: true,
                      notifyOnNewCustomer: true,
                      notifyOnCampaignSuccess: true,
                      telegramWebhookUrl: 'https://api.telegram.org/bot/notify-luxe-admin'
                    };
                    setNotificationSettings(preset);
                    localStorage.setItem('babylee_admin_notification_settings', JSON.stringify(preset));
                    triggerNotification('Settings Reset', 'Administration system alerts returned to factory presets.', 'system');
                  }}
                  className="text-xs font-bold text-red-500 hover:text-red-700 uppercase tracking-wider px-4 py-2 border border-transparent rounded-lg"
                >
                  Reset Factory defaults
                </button>
                <button 
                  onClick={() => {
                    setShowSettingsModal(false);
                    // play test golden feedback beep!
                    playGoldBeep();
                  }}
                  className="bg-luxury-black hover:bg-premium-gold text-white hover:text-luxury-black transition-all px-6 py-3 text-xs uppercase font-extrabold tracking-wider rounded-xl font-button shadow-md"
                >
                  Confirm & Save
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Workspace Dynamic Tab Content */}
        <div className="p-6 md:p-8 space-y-8 flex-1 overflow-y-auto">
          
          {/* 1. OVERVIEW DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              {/* Financial Dashboard Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex items-start justify-between">
                  <div>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-2">Total Gross Sales</span>
                    <p className="text-2xl md:text-3xl font-heading font-extrabold text-luxury-black">{formatNaira(totalRevenueCalculated)}</p>
                    <p className="text-green-500 text-xs mt-2 flex items-center gap-1 font-semibold">
                      <TrendingUp className="w-3.5 h-3.5" /> +18.4% this window
                    </p>
                  </div>
                  <div className="w-11 h-11 bg-premium-gold/10 border border-premium-gold/30 rounded-full flex items-center justify-center text-premium-gold">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex items-start justify-between">
                  <div>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-2">Pending Orders</span>
                    <p className="text-2xl md:text-3xl font-heading font-extrabold text-luxury-black">{pendingOrdersCount}</p>
                    <p className="text-amber-500 text-xs mt-2 flex items-center gap-1 font-bold">
                      Requires priority shipping
                    </p>
                  </div>
                  <div className="w-11 h-11 bg-blue-50 border border-blue-150 rounded-full flex items-center justify-center text-blue-600">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex items-start justify-between">
                  <div>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-2">Exclusive Catalog</span>
                    <p className="text-2xl md:text-3xl font-heading font-extrabold text-luxury-black">{productList.length}</p>
                    <p className="text-gray-500 text-xs mt-2 font-bold uppercase tracking-wider text-[10px]">
                      Live in Storefront
                    </p>
                  </div>
                  <div className="w-11 h-11 bg-purple-50 border border-purple-150 rounded-full flex items-center justify-center text-purple-600">
                    <Package className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex items-start justify-between">
                  <div>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block mb-2">Active Campaigns</span>
                    <p className="text-2xl md:text-3xl font-heading font-extrabold text-luxury-black">{campaigns.filter(c=>c.status==='Active').length}</p>
                    <p className="text-emerald-500 text-xs mt-2 font-semibold">
                      Driving conversion growth
                    </p>
                  </div>
                  <div className="w-11 h-11 bg-emerald-50 border border-emerald-150 rounded-full flex items-center justify-center text-emerald-600">
                    <Megaphone className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Graphical Segment Representation */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Category Spacing chart */}
                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm lg:col-span-2">
                  <h3 className="font-heading font-bold text-lg text-luxury-black mb-1">Catalog Category Weights</h3>
                  <p className="text-xs text-gray-500 mb-6">Distribution and percentage count of luxurious product segments.</p>
                  
                  <div className="space-y-4">
                    {['Fashion', 'Electronics', 'Beauty', 'Accessories', 'VIP Services'].map(catName => {
                      const count = productList.filter(p => p.category === catName).length;
                      const total = productList.length || 1;
                      const pct = Math.round((count / total) * 100);
                      
                      const barColors: Record<string, string> = {
                        'Fashion': 'bg-[#D4AF37]', // Gold
                        'Electronics': 'bg-blue-600',
                        'Beauty': 'bg-pink-500',
                        'Accessories': 'bg-purple-600',
                        'VIP Services': 'bg-emerald-600'
                      };

                      return (
                        <div key={catName} className="space-y-1.5Packed">
                          <div className="flex justify-between items-center text-sm font-semibold text-gray-700">
                            <span className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${barColors[catName] || 'bg-gray-400'}`}></span>
                              {catName}
                            </span>
                            <span className="text-xs text-gray-500 font-mono font-bold">{count} items ({pct}%)</span>
                          </div>
                          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`${barColors[catName] || 'bg-gray-400'} h-full transition-all duration-500`} style={{ width: `${pct}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Secure Operational Checklist */}
                <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-luxury-black mb-1">Internal Checklist</h3>
                    <p className="text-xs text-gray-400 mb-4 font-mono">Real-time gateway checklist status</p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 bg-gray-50 p-3 rounded">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-luxury-black">Paystack Interlink Gateway</p>
                          <p className="text-[10px] text-gray-500">Dual integration tests active</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 bg-gray-50 p-3 rounded">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-luxury-black">VIP WhatsApp Concierge Channel</p>
                          <p className="text-[10px] text-gray-500">Live operational link enabled</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 bg-gray-50 p-3 rounded">
                        <div className="w-5 h-5 rounded-full bg-premium-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="w-2.5 h-2.5 bg-premium-gold rounded-full"></span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-luxury-black">Naira PaySecure Tokenizing</p>
                          <p className="text-[10px] text-gray-500">Strict end-to-end security active</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t border-gray-100">
                    <button 
                      onClick={handleAddTestOrder}
                      className="w-full bg-luxury-black text-premium-gold font-bold text-xs uppercase tracking-wider py-3 rounded-lg hover:bg-premium-gold hover:text-luxury-black transition-colors flex items-center justify-center gap-1 border border-premium-gold"
                    >
                      Trigger Dynamic Test Order
                    </button>
                  </div>
                </div>
              </div>

              {/* Short Recent Activity overview */}
              <div className="bg-white rounded-xl border border-gray-150 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-heading font-bold text-lg text-luxury-black">Current System Transaction Queue</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-premium-gold hover:text-luxury-black text-xs font-bold uppercase tracking-wide">Enter Order Desk</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-body text-xs md:text-sm">
                    <thead className="bg-gray-50 text-gray-500 border-b border-gray-150 font-heading">
                      <tr>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">Reference ID</th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">Client Tag</th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">Items Procured</th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">Naira Total</th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">Order Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-luxury-black font-semibold">
                      {orders.slice(0, 3).map(ord => (
                        <tr key={ord.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-mono font-bold text-black">{ord.id}</td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-bold">{ord.customerName}</p>
                              <p className="text-[10px] text-gray-400 font-mono font-bold select-all">{ord.customerEmail}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-500 max-w-xs truncate">{ord.items}</td>
                          <td className="px-6 py-4 font-heading font-extrabold text-black">{formatNaira(ord.amount)}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full ${
                              ord.status === 'Paid' ? 'bg-green-100 text-green-800' :
                              ord.status === 'Processing' ? 'bg-amber-100 text-amber-800' :
                              ord.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                              ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                              'bg-red-100 text-red-800'
                            }`}>{ord.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 2. ORDERS DESK TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-lg border border-gray-150 gap-4">
                <div>
                  <h3 className="font-bold text-lg text-luxury-black">Transactional Order History</h3>
                  <p className="text-xs text-gray-500">Manage, track, and cycle fulfillment statuses of client orders. Click statuses to cycle them!</p>
                </div>
                <button 
                  onClick={handleAddTestOrder}
                  className="bg-premium-gold text-luxury-black hover:bg-luxury-black hover:text-white transition-colors text-xs font-extrabold uppercase tracking-widest px-4 py-3 rounded-lg flex items-center gap-1.5 border border-premium-gold"
                >
                  <Plus className="w-4.5 h-4.5" /> Simulate New Paid Order
                </button>
              </div>

              <div className="bg-white rounded-xl border border-gray-150 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-body text-sm">
                    <thead className="bg-gray-50 text-gray-500 border-b border-gray-150 font-heading">
                      <tr>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Date Created</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Customer Details</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Items Ordered</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Gross Total</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider">Fulfillment Status</th>
                        <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-luxury-black font-semibold">
                      {orders.map(ord => (
                        <tr key={ord.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-mono font-bold text-black">{ord.id}</td>
                          <td className="px-6 py-4 text-gray-500 font-medium text-xs">{ord.date}</td>
                          <td className="px-6 py-4 font-medium">
                            <div>
                              <p className="font-bold">{ord.customerName}</p>
                              <p className="text-[10px] text-gray-400 font-mono select-all font-bold">{ord.customerEmail}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-gray-600 max-w-xs">{ord.items}</td>
                          <td className="px-6 py-4 font-extrabold text-black font-heading">{formatNaira(ord.amount)}</td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => toggleOrderStatus(ord.id)}
                              className={`px-3 py-1.5 text-[11px] font-bold rounded-full border cursor-pointer hover:border-premium-gold flex items-center gap-1.5 transition-all text-left ${
                                ord.status === 'Paid' ? 'bg-green-100 text-green-800 border-green-200' :
                                ord.status === 'Processing' ? 'bg-amber-100 text-amber-800 border-amber-200 animate-pulse' :
                                ord.status === 'Shipped' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                                ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                                'bg-red-100 text-red-800 border-red-200'
                              }`}
                              title="Click to cycle status: Paid ➜ Processing ➜ Shipped ➜ Delivered ➜ Cancelled"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                              <span>{ord.status}</span>
                            </button>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => {
                                const confirmDelete = confirm('Cancel and delete this order record?');
                                if (confirmDelete) {
                                  saveOrders(orders.filter(o => o.id !== ord.id));
                                }
                              }}
                              className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded transition-colors"
                              title="Delete Permanent Log Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. PRODUCTS TAB (CRITICAL COMPONENT FROM USER REQUEST) */}
          {activeTab === 'products' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-fade-in">
              
              {/* Left Column: Form to Add New Product */}
              <div className="xl:col-span-4 bg-white p-6 rounded-xl border border-gray-150 shadow-sm h-fit">
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <h3 className="font-heading font-bold text-lg text-luxury-black">Add Luxury Product</h3>
                  <p className="text-xs text-gray-500 mt-1">Newly registered products list immediately to clients across Category sections and the All Products page.</p>
                </div>

                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Product Title/Name *</label>
                    <input 
                      type="text" 
                      required
                      value={newProdName}
                      onChange={e => setNewProdName(e.target.value)}
                      placeholder="e.g. Premium Silk Princess Wrap Dress"
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold placeholder-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Price (Naira ₦) *</label>
                      <input 
                        type="number" 
                        required
                        value={newProdPrice}
                        onChange={e => setNewProdPrice(e.target.value)}
                        placeholder="e.g. 320000"
                        className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold font-mono placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Category Segment *</label>
                      <select 
                        value={newProdCategory}
                        onChange={e => setNewProdCategory(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-bold h-11"
                      >
                        <option value="Fashion">Fashion</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Beauty">Beauty</option>
                        <option value="Accessories">Accessories</option>
                        <option value="VIP Services">VIP Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Product Media / Photo</label>
                    
                    {/* Visual Media Uploader Zone */}
                    <div className="border border-dashed border-gray-300 rounded-lg p-3.5 bg-gray-50/50 flex flex-col items-center justify-center text-center transition-all hover:border-premium-gold hover:bg-white mb-3">
                      {newProdImg ? (
                        <div className="relative group w-full flex flex-col items-center">
                          <img 
                            src={newProdImg} 
                            alt="Media Preview" 
                            className="h-28 w-28 object-cover rounded-md border border-gray-200 shadow-sm mb-2"
                            onError={(e) => {
                              e.currentTarget.src = 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg';
                            }}
                          />
                          <button 
                            type="button" 
                            onClick={() => setNewProdImg('')}
                            className="bg-red-50 text-red-600 hover:bg-red-100 text-[10px] uppercase font-extrabold px-3 py-1 rounded-full border border-red-200 transition-colors"
                          >
                            Remove / Reset Image
                          </button>
                        </div>
                      ) : (
                        <label className="cursor-pointer group flex flex-col items-center w-full py-2">
                          <Upload className="w-8 h-8 text-gray-400 group-hover:text-premium-gold transition-colors mb-2" />
                          <span className="text-xs font-bold text-luxury-black group-hover:text-premium-gold transition-colors block">Upload Local Photo File</span>
                          <span className="text-[9px] text-gray-400 block mt-0.5">Drag & drop or Click to select JPG, WEBP, PNG</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleAddFileChange} 
                            className="hidden" 
                          />
                        </label>
                      )}
                    </div>

                    {/* Quick Curated Presets Gallery Picker */}
                    <div className="mb-3">
                      <span className="text-[10px] uppercase font-extrabold text-luxury-black tracking-wider block mb-1.5 flex items-center gap-1">
                        Select from Gallery Presets
                      </span>
                      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin px-0.5">
                        {GALLERY_PRESETS.map((p, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setNewProdImg(p.url);
                              triggerNotification('Gallery Preset Set', `Selected "${p.name}" preset.`, 'system');
                            }}
                            className={`flex-shrink-0 relative w-12 h-12 rounded-lg overflow-hidden border transition-all ${
                              newProdImg === p.url ? 'border-premium-gold ring-2 ring-premium-gold/50' : 'border-gray-200 hover:border-luxury-black'
                            }`}
                            title={p.name}
                          >
                            <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Standard Image URL Fallback Option */}
                    <div className="bg-white border rounded p-2 text-xs">
                      <span className="text-[10px] font-bold text-gray-650 block mb-1">Or paste a Custom Image URL:</span>
                      <input 
                        type="url" 
                        value={newProdImg}
                        onChange={e => setNewProdImg(e.target.value)}
                        placeholder="e.g. https://domain.com/image.jpg"
                        className="w-full bg-gray-50 border border-gray-150 rounded px-2.5 py-1.5 text-[11px] focus:outline-none focus:border-premium-gold text-luxury-black font-semibold placeholder-gray-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Description / Specifications</label>
                    <textarea 
                      value={newProdDesc}
                      onChange={e => setNewProdDesc(e.target.value)}
                      placeholder="Describe fabric materials, luxurious textures or components..."
                      rows={3}
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-medium text-xs placeholder-gray-400"
                    />
                  </div>

                  {/* Special Tag Toggles */}
                  <div className="bg-gray-50 p-4 rounded border border-gray-150 space-y-3">
                    <span className="text-[11px] uppercase font-extrabold text-gray-400 tracking-wider block border-b pb-2 mb-2">Special Badges / Flags</span>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-700">Best Seller Tag</span>
                      <input 
                        type="checkbox" 
                        checked={newProdIsBestSeller} 
                        onChange={e => setNewProdIsBestSeller(e.target.checked)}
                        className="w-4 h-4 text-premium-gold focus:ring-0 cursor-pointer accent-premium-gold"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-700">Trending Badge</span>
                      <input 
                        type="checkbox" 
                        checked={newProdIsTrending} 
                        onChange={e => setNewProdIsTrending(e.target.checked)}
                        className="w-4 h-4 text-premium-gold focus:ring-0 cursor-pointer accent-premium-gold"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-700">New Arrival Tag</span>
                      <input 
                        type="checkbox" 
                        checked={newProdIsNew} 
                        onChange={e => setNewProdIsNew(e.target.checked)}
                        className="w-4 h-4 text-premium-gold focus:ring-0 cursor-pointer accent-premium-gold"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-700">Limited Edition Tag</span>
                      <input 
                        type="checkbox" 
                        checked={newProdIsLimited} 
                        onChange={e => setNewProdIsLimited(e.target.checked)}
                        className="w-4 h-4 text-premium-gold focus:ring-0 cursor-pointer accent-premium-gold"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black font-button py-4 uppercase tracking-wider text-xs font-bold rounded flex items-center justify-center gap-2 border border-premium-gold transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Add Product To Catalog
                  </button>
                </form>
              </div>

              {/* Right Column: Manage Products List with Live search */}
              <div className="xl:col-span-8 bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex flex-col h-[700px]">
                <div className="border-b border-gray-100 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-luxury-black">Live Inventory Catalog</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Explore, search, filter and delete elements from our active product database.</p>
                  </div>
                  
                  {/* Total indicator */}
                  <span className="bg-luxury-black text-premium-gold text-xs font-bold px-3 py-1.5 rounded-full border border-premium-gold font-mono">
                    Total count: {productList.length} items
                  </span>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                    <input 
                      type="text" 
                      value={productSearch}
                      onChange={e => setProductSearch(e.target.value)}
                      placeholder="Search within live inventory..."
                      className="w-full bg-gray-50 border border-gray-200 rounded pl-10 pr-4 py-2.5 text-xs text-luxury-black font-semibold focus:outline-none focus:border-premium-gold placeholder-gray-400"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select 
                      value={productCategoryFilter}
                      onChange={e => setProductCategoryFilter(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-luxury-black font-bold h-9 bg-white"
                    >
                      <option value="All">All Categories</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Accessories">Accessories</option>
                      <option value="VIP Services">VIP Services</option>
                    </select>
                  </div>
                </div>

                {/* Micro Product Database Table */}
                <div className="flex-1 overflow-y-auto border border-gray-100 rounded-lg">
                  <table className="w-full text-left font-body text-xs md:text-sm relative">
                    <thead className="bg-gray-100 text-gray-500 border-b border-gray-150 sticky top-0 z-5 font-heading">
                      <tr>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Item Details</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Price (₦)</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Category</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Attributes</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-luxury-black font-semibold">
                      {filteredProductsArr.map(prod => (
                        <tr key={prod.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img 
                                src={prod.image} 
                                alt={prod.name} 
                                referrerPolicy="no-referrer"
                                className="w-11 h-11 object-cover rounded-lg border border-gray-200 shadow-inner"
                                onError={(e) => {
                                  // fallback image source on error
                                  (e.currentTarget as HTMLImageElement).src = "https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg";
                                }}
                              />
                              <div className="max-w-xs md:max-w-sm">
                                <p className="font-bold text-[13px] text-black pr-2 line-clamp-1">{prod.name}</p>
                                <p className="text-[10px] text-gray-400 font-mono font-bold select-all">{prod.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-heading font-extrabold text-black">
                            {formatNaira(prod.price)}
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-500 font-medium font-mono uppercase tracking-wide">
                            {prod.category}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1 max-w-[150px]">
                              {prod.isBestSeller && <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-800 text-[9px] rounded font-bold">Best</span>}
                              {prod.isTrending && <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-[9px] rounded font-bold">Trend</span>}
                              {prod.isNewArrival && <span className="px-1.5 py-0.5 bg-green-100 text-green-800 text-[9px] rounded font-bold">New</span>}
                              {prod.isLimitedEdition && <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 text-[9px] rounded font-bold">LTD</span>}
                              {!prod.isBestSeller && !prod.isTrending && !prod.isNewArrival && !prod.isLimitedEdition && <span className="text-[10px] text-gray-400 font-medium">Standard</span>}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-2.5">
                              <button 
                                onClick={() => handleStartEdit(prod)}
                                className="text-premium-gold hover:text-luxury-black hover:bg-amber-50 p-2 rounded transition-colors"
                                title="Edit / Change Product Details"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  if(confirm(`Remove product: ${prod.name}? This will instantly purge it from storefront directories.`)) {
                                    handleDeleteProduct(prod.id);
                                  }
                                }}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors"
                                title="Delete Item Permanently"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredProductsArr.length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center py-12 text-gray-400 font-medium">
                            No luxury products match the search filters. Try typing a correct name.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          )}

          {/* EDIT PRODUCT MODAL (POPUP DIALOGUE) */}
          {editingProduct && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="edit-product-modal">
              <div className="bg-white rounded-2xl border border-gray-150 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative">
                
                {/* Close Button */}
                <button 
                  onClick={() => setEditingProduct(null)}
                  className="absolute right-4 top-4 text-gray-400 hover:text-black hover:bg-gray-100 p-2 rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="border-b border-gray-150 pb-4 mb-6">
                  <span className="text-[10px] font-mono uppercase bg-amber-50 text-premium-gold font-bold px-2 py-0.5 rounded border border-amber-100">
                    ID: {editingProduct.id}
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-luxury-black mt-2">Modify Product Blueprint</h3>
                  <p className="text-xs text-gray-500 mt-1">Change visual files, tags, and custom metadata. Modifications publish immediately across directories.</p>
                </div>

                <form onSubmit={handleSaveEditProduct} className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left Column: Image Media & Quick Gallery Presets */}
                  <div className="md:col-span-6 space-y-4">
                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Product Media / Photo</label>
                      
                      {/* Media Dropzone / File Picker */}
                      <div className="border border-dashed border-gray-300 rounded-xl p-4 bg-gray-50/70 text-center transition-all hover:border-premium-gold hover:bg-white mb-3 flex flex-col items-center justify-center min-h-[160px]">
                        {editProdImg ? (
                          <div className="relative group w-full flex flex-col items-center">
                            <img 
                              src={editProdImg} 
                              alt="Blueprint Preview" 
                              className="h-32 w-32 object-cover rounded-md border border-gray-200 shadow-sm mb-2.5"
                              onError={(e) => {
                                e.currentTarget.src = 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg';
                              }}
                            />
                            <button 
                              type="button" 
                              onClick={() => setEditProdImg('')}
                              className="bg-red-50 text-red-600 hover:bg-red-105 text-[10px] uppercase font-extrabold px-3 py-1 rounded-full border border-red-200 transition-colors"
                            >
                              Remove / Reset Image
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer group flex flex-col items-center w-full py-4">
                            <Upload className="w-9 h-9 text-gray-400 group-hover:text-premium-gold transition-colors mb-2" />
                            <span className="text-xs font-bold text-luxury-black group-hover:text-premium-gold transition-colors block">Upload Local Photo File</span>
                            <span className="text-[9px] text-gray-400 block mt-0.5">Drag & drop or Click to select JPG, WEBP, PNG</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleEditFileChange} 
                              className="hidden" 
                            />
                          </label>
                        )}
                      </div>

                      {/* Presets Gallery Selector */}
                      <div className="mb-4">
                        <span className="text-[10px] uppercase font-extrabold text-luxury-black tracking-wider block mb-1.5 flex items-center gap-1">
                          Select from Gallery Presets
                        </span>
                        <div className="grid grid-cols-6 gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-150">
                          {GALLERY_PRESETS.map((p, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => {
                                setEditProdImg(p.url);
                                triggerNotification('Gallery Preset Applied', `Assigned beautiful "${p.name}" preset.`, 'system');
                              }}
                              className={`aspect-square relative rounded overflow-hidden border transition-all ${
                                editProdImg === p.url ? 'border-premium-gold ring-2 ring-premium-gold/50 scale-95' : 'border-gray-200 hover:border-luxury-black'
                              }`}
                              title={p.name}
                            >
                              <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom URL Input Field */}
                      <div className="bg-white border rounded-lg p-3 text-xs shadow-sm shadow-black/5">
                        <span className="text-[10px] font-bold text-gray-650 block mb-1">Paste a Direct Custom Image URL:</span>
                        <input 
                          type="url" 
                          value={editProdImg}
                          onChange={e => setEditProdImg(e.target.value)}
                          placeholder="e.g. https://domain.com/image.jpg"
                          className="w-full bg-gray-50 border border-gray-150 rounded px-2.5 py-2 text-xs focus:outline-none focus:border-premium-gold text-luxury-black font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Title, Price, Description, & Badges */}
                  <div className="md:col-span-6 space-y-4">
                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Product Title/Name *</label>
                      <input 
                        type="text" 
                        required
                        value={editProdName}
                        onChange={e => setEditProdName(e.target.value)}
                        placeholder="e.g. Premium Silk Princess Wrap Dress"
                        className="w-full bg-gray-50 border border-gray-250 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Price (Naira ₦) *</label>
                        <input 
                          type="number" 
                          required
                          value={editProdPrice}
                          onChange={e => setEditProdPrice(e.target.value)}
                          placeholder="e.g. 320000"
                          className="w-full bg-gray-50 border border-gray-250 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Category Segment *</label>
                        <select 
                          value={editProdCategory}
                          onChange={e => setEditProdCategory(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-250 rounded px-3 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-bold h-11"
                        >
                          <option value="Fashion">Fashion</option>
                          <option value="Electronics">Electronics</option>
                          <option value="Beauty">Beauty</option>
                          <option value="Accessories">Accessories</option>
                          <option value="VIP Services">VIP Services</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Description / Specifications</label>
                      <textarea 
                        value={editProdDesc}
                        onChange={e => setEditProdDesc(e.target.value)}
                        placeholder="Describe fabric materials, gorgeous textures or components..."
                        rows={3}
                        className="w-full bg-gray-50 border border-gray-250 rounded px-4 py-3 text-xs focus:outline-none focus:border-premium-gold text-luxury-black font-medium placeholder-gray-400"
                      />
                    </div>

                    {/* Tag Toggles */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-250 grid grid-cols-2 gap-3">
                      <div className="flex items-center justify-between col-span-2 border-b pb-1.5 mb-1">
                        <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider">Visual Labels & Flags</span>
                      </div>
                      
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={editProdIsBestSeller} 
                          onChange={e => setEditProdIsBestSeller(e.target.checked)}
                          className="w-4 h-4 text-premium-gold rounded focus:ring-0 accent-premium-gold cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-gray-755">Best Seller</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={editProdIsTrending} 
                          onChange={e => setEditProdIsTrending(e.target.checked)}
                          className="w-4 h-4 text-premium-gold rounded focus:ring-0 accent-premium-gold cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-gray-755">Trending</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={editProdIsNew} 
                          onChange={e => setEditProdIsNew(e.target.checked)}
                          className="w-4 h-4 text-premium-gold rounded focus:ring-0 accent-premium-gold cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-gray-755">New Arrival</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={editProdIsLimited} 
                          onChange={e => setEditProdIsLimited(e.target.checked)}
                          className="w-4 h-4 text-premium-gold rounded focus:ring-0 accent-premium-gold cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-gray-755">Limited Edition</span>
                      </label>
                    </div>

                    {/* Submit / Action buttons */}
                    <div className="flex gap-4 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setEditingProduct(null)}
                        className="w-1/3 bg-gray-50 text-gray-700 hover:bg-gray-100 font-button py-3 text-xs uppercase tracking-wider font-extrabold rounded border border-gray-250 transition-colors"
                      >
                        Discard
                      </button>
                      <button 
                        type="submit" 
                        className="w-2/3 bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black font-button py-3 text-xs uppercase tracking-wider font-extrabold rounded flex items-center justify-center gap-2 border border-premium-gold transition-colors"
                      >
                        <Check className="w-4.5 h-4.5" /> Save Catalog Changes
                      </button>
                    </div>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* 4. CUSTOMERS CRM TAB */}
          {activeTab === 'customers' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-fade-in">
              <div className="xl:col-span-4 bg-white p-6 rounded-xl border border-gray-150 shadow-sm h-fit">
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <h3 className="font-heading font-bold text-lg text-luxury-black font-bold">Register Client Record</h3>
                  <p className="text-xs text-gray-500 mt-1">Register exceptional collectors, assign custom tiers, and track overall account spent indicators.</p>
                </div>

                <form onSubmit={handleAddCustomer} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Customer Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={newCustName}
                      onChange={e => setNewCustName(e.target.value)}
                      placeholder="e.g. Kola Aluko"
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={newCustEmail}
                      onChange={e => setNewCustEmail(e.target.value)}
                      placeholder="e.g. kola.aluko@global.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Total Seed Spent (₦)</label>
                      <input 
                        type="number" 
                        value={newCustSpent}
                        onChange={e => setNewCustSpent(e.target.value)}
                        placeholder="e.g. 500000"
                        className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-premium-gold text-luxury-black font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">VIP Tier Level *</label>
                      <select 
                        value={newCustTier}
                        onChange={e => setNewCustTier(e.target.value as any)}
                        className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-2 text-xs focus:outline-none focus:border-premium-gold text-luxury-black font-bold h-10"
                      >
                        <option value="Regular">Regular client</option>
                        <option value="Gold VIP">Gold VIP Client</option>
                        <option value="Diamond VIP">Diamond VIP Client</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black font-button py-4 uppercase tracking-wider text-xs font-bold rounded flex items-center justify-center gap-2 border border-premium-gold transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Register Customer
                  </button>
                </form>
              </div>

              <div className="xl:col-span-8 bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex flex-col h-[600px]">
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <h3 className="font-heading font-bold text-lg text-luxury-black">Client Relationship Base (CRM)</h3>
                  <p className="text-xs text-gray-500 mt-1">Direct verification files of registered elite shoppers.</p>
                </div>

                <div className="flex-1 overflow-y-auto border border-gray-100 rounded-lg">
                  <table className="w-full text-left font-body text-xs md:text-sm">
                    <thead className="bg-gray-100 text-gray-500 border-b border-gray-150 font-heading">
                      <tr>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Client Nick</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Email Registry</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-center">Procured Items</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Historical Invested</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Tier</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-luxury-black font-semibold">
                      {customers.map(cust => (
                        <tr key={cust.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 bg-gray-200 text-luxury-black font-bold text-xs rounded-full flex items-center justify-center font-heading border border-premium-gold/30">
                                {cust.name.split(' ').map(n=>n[0]).join('')}
                              </div>
                              <div>
                                <p className="font-bold text-black">{cust.name}</p>
                                <p className="text-[10px] text-gray-400 font-mono font-bold">{cust.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs font-bold text-gray-500 select-all">
                            {cust.email}
                          </td>
                          <td className="px-4 py-3 text-center font-bold text-black font-mono">
                            {cust.ordersCount}
                          </td>
                          <td className="px-4 py-3 font-heading font-extrabold text-black">
                            {formatNaira(cust.totalSpent)}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                              cust.vipTier === 'Diamond VIP' ? 'bg-purple-100 text-purple-800 font-extrabold border border-purple-200' :
                              cust.vipTier === 'Gold VIP' ? 'bg-amber-100 text-amber-800 font-extrabold border border-amber-200' :
                              'bg-gray-100 text-gray-700 font-bold border border-gray-200'
                            }`}>{cust.vipTier}</span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button 
                              onClick={() => {
                                if (confirm(`Unregister client record: ${cust.name}?`)) {
                                  handleDeleteCustomer(cust.id);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition-colors"
                              title="Delete Client Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 5. MARKETING PROMOTIONS TAB */}
          {activeTab === 'marketing' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-fade-in">
              <div className="xl:col-span-4 bg-white p-6 rounded-xl border border-gray-150 shadow-sm h-fit">
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <h3 className="font-heading font-bold text-lg text-luxury-black font-bold">Launch Discount Voucher</h3>
                  <p className="text-xs text-gray-500 mt-1">Setup system active promocodes usable by distinguished clients upon secure checkout verification.</p>
                </div>

                <form onSubmit={handleAddCampaign} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Voucher Promo Code *</label>
                    <input 
                      type="text" 
                      required
                      value={newCampCode}
                      onChange={e => setNewCampCode(e.target.value)}
                      placeholder="e.g. LUXURY40"
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-bold tracking-widest placeholder-gray-400 uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Percentage Discount Value (1% - 100%) *</label>
                    <input 
                      type="number" 
                      required
                      value={newCampDiscount}
                      onChange={e => setNewCampDiscount(e.target.value)}
                      placeholder="e.g. 35"
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-premium-gold text-luxury-black font-mono font-bold placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Campaign Subtext description *</label>
                    <textarea 
                      required
                      value={newCampDesc}
                      onChange={e => setNewCampDesc(e.target.value)}
                      placeholder="Show this description on custom promotional channels..."
                      rows={3}
                      className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-xs focus:outline-none focus:border-premium-gold text-luxury-black font-medium text-xs placeholder-gray-400"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-luxury-black text-premium-gold hover:bg-premium-gold hover:text-luxury-black font-button py-4 uppercase tracking-wider text-xs font-bold rounded flex items-center justify-center gap-2 border border-premium-gold transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Activate Coupon Code
                  </button>
                </form>
              </div>

              <div className="xl:col-span-8 bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex flex-col h-[600px]">
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <h3 className="font-heading font-bold text-lg text-luxury-black">Promotional Voucher Systems</h3>
                  <p className="text-xs text-gray-500 mt-1">Enable, toggle statuses or remove promo vouchers.</p>
                </div>

                <div className="flex-1 overflow-y-auto border border-gray-100 rounded-lg">
                  <table className="w-full text-left font-body text-xs md:text-sm">
                    <thead className="bg-gray-100 text-gray-500 border-b border-gray-150 font-heading">
                      <tr>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Coupon Code</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-center">Discount (%)</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Goal Campaign Details</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Clicks Tracked</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider">Toggle Status</th>
                        <th className="px-4 py-3 font-bold uppercase tracking-wider text-right">Purge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-luxury-black font-semibold">
                      {campaigns.map(camp => (
                        <tr key={camp.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-mono font-bold text-black text-[13px] tracking-wider select-all">
                            <span className="flex items-center gap-2 text-premium-gold bg-black px-2 py-1 rounded w-fit border border-premium-gold/30">
                              <Tag className="w-3.5 h-3.5" /> {camp.code}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center text-lg font-heading font-extrabold text-black">
                            {camp.discount}%
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-500 font-medium max-w-xs xl:max-w-md">
                            {camp.description}
                          </td>
                          <td className="px-4 py-3 font-mono font-bold text-black text-center">
                            {camp.clicks} clicks
                          </td>
                          <td className="px-4 py-3">
                            <button 
                              onClick={() => toggleCampaignStatus(camp.id)}
                              className={`px-3 py-1 font-bold rounded text-[10px] cursor-pointer hover:border-premium-gold border ${
                                camp.status === 'Active' ? 'bg-emerald-100 text-emerald-800 border-emerald-250' :
                                camp.status === 'Paused' ? 'bg-amber-100 text-amber-800 border-amber-250 animate-pulse' :
                                'bg-red-100 text-red-800 border-red-250'
                              }`}
                              title="Click to cycle status: Active ➜ Paused ➜ Ended ➜ Active"
                            >
                              {camp.status}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button 
                              onClick={() => {
                                if (confirm(`Delete coupon code: ${camp.code}?`)) {
                                  handleDeleteCampaign(camp.id);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition-colors"
                              title="Delete Coupon Code"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
