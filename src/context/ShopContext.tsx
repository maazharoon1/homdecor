import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, WishlistItem, Coupon, Order, PageView, BlogPost } from '../types';
import { products } from '../data/products';
import { coupons, pakistaniCities } from '../data/content';

interface ToastNotification {
  id: string;
  title?: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  // Navigation & Page State
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  selectedBlogPost: BlogPost | null;
  setSelectedBlogPost: (post: BlogPost | null) => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (category: string) => void;
  selectedRoomFilter: string;
  setSelectedRoomFilter: (room: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  navigateToProduct: (product: Product) => void;
  navigateToCategory: (categoryName: string) => void;
  navigateToRoom: (roomName: string) => void;
  navigateToShopWithFilter: (filter?: { category?: string; room?: string; onSale?: boolean; search?: string }) => void;

  // Cart Management
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, quantity?: number, color?: string, material?: string, openDrawer?: boolean) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Pricing & Calculations
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  appliedCoupon: Coupon | null;
  couponCodeInput: string;
  setCouponCodeInput: (code: string) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  freeDeliveryThreshold: number;
  amountNeededForFreeDelivery: number;

  // Wishlist
  wishlist: WishlistItem[];
  wishlistCount: number;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  moveWishlistToCart: (product: Product) => void;

  // Recently Viewed
  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;

  // Location / City
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cityDetails: typeof pakistaniCities[0];

  // Modals & Drawers
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isBulkModalOpen: boolean;
  setIsBulkModalOpen: (open: boolean) => void;

  // Orders
  lastPlacedOrder: Order | null;
  setLastPlacedOrder: (order: Order | null) => void;
  ordersList: Order[];
  placeOrder: (orderData: Omit<Order, 'orderId' | 'orderNumber' | 'createdAt' | 'trackingNumber'>) => Order;

  // Toasts
  toasts: ToastNotification[];
  showToast: (message: string, type?: 'success' | 'info' | 'error', title?: string) => void;
  dismissToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const FREE_DELIVERY_THRESHOLD = 15000;

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [selectedRoomFilter, setSelectedRoomFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (Persisted in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gharhaus_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist State (Persisted in localStorage)
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('gharhaus_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Recently Viewed State
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('gharhaus_recent');
      if (saved) {
        const ids: string[] = JSON.parse(saved);
        return ids.map(id => products.find(p => p.id === id)).filter(Boolean) as Product[];
      }
      return products.slice(0, 4);
    } catch {
      return products.slice(0, 4);
    }
  });

  // Orders State
  const [ordersList, setOrdersList] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('gharhaus_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Selected City (Default Lahore)
  const [selectedCity, setSelectedCity] = useState<string>(() => {
    try {
      return localStorage.getItem('gharhaus_city') || 'Lahore';
    } catch {
      return 'Lahore';
    }
  });

  // UI Drawers & Modals
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Coupon State
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponCodeInput, setCouponCodeInput] = useState<string>('');

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('gharhaus_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('gharhaus_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('gharhaus_orders', JSON.stringify(ordersList));
    } catch (e) {
      console.error(e);
    }
  }, [ordersList]);

  useEffect(() => {
    try {
      localStorage.setItem('gharhaus_city', selectedCity);
    } catch (e) {
      console.error(e);
    }
  }, [selectedCity]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // City details
  const cityDetails = pakistaniCities.find(c => c.name.toLowerCase() === selectedCity.toLowerCase()) || pakistaniCities[0];

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success', title?: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, message, type, title }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Navigation Helpers
  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    addRecentlyViewed(product);
    setCurrentPage('product-detail');
    setIsSearchModalOpen(false);
  };

  const navigateToCategory = (categoryName: string) => {
    setSelectedCategoryFilter(categoryName);
    setSelectedRoomFilter('All');
    setCurrentPage('shop');
    setIsMobileNavOpen(false);
  };

  const navigateToRoom = (roomName: string) => {
    setSelectedRoomFilter(roomName);
    setSelectedCategoryFilter('All');
    setCurrentPage('shop');
    setIsMobileNavOpen(false);
  };

  const navigateToShopWithFilter = (filter?: { category?: string; room?: string; onSale?: boolean; search?: string }) => {
    if (filter?.category) setSelectedCategoryFilter(filter.category);
    else setSelectedCategoryFilter('All');

    if (filter?.room) setSelectedRoomFilter(filter.room);
    else setSelectedRoomFilter('All');

    if (filter?.search !== undefined) setSearchQuery(filter.search);

    setCurrentPage('shop');
    setIsMobileNavOpen(false);
  };

  // Cart Operations
  const addToCart = (product: Product, quantity = 1, color?: string, material?: string, openDrawer = true) => {
    const selectedColorName = color || product.colorOptions[0]?.name || 'Standard';
    const selectedMaterialName = material || product.materialOptions?.[0] || 'Standard';
    const itemUniqueId = `${product.id}-${selectedColorName}-${selectedMaterialName}`;

    setCart(prev => {
      const existing = prev.find(item => item.id === itemUniqueId);
      if (existing) {
        return prev.map(item =>
          item.id === itemUniqueId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemUniqueId,
          product,
          quantity,
          selectedColor: selectedColorName,
          selectedMaterial: selectedMaterialName
        }
      ];
    });

    showToast(`Added ${quantity}x ${product.name} to your cart`, 'success', 'Cart Updated');
    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const removeFromCart = (cartItemId: string) => {
    const item = cart.find(i => i.id === cartItemId);
    setCart(prev => prev.filter(i => i.id !== cartItemId));
    if (item) {
      showToast(`Removed ${item.product.name} from cart`, 'info');
    }
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist Operations
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(w => w.productId === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(w => w.productId !== product.id));
      showToast(`Removed ${product.name} from Wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, { productId: product.id, product, addedAt: new Date().toISOString() }]);
      showToast(`Added ${product.name} to Wishlist`, 'success', 'Saved for Later');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(w => w.productId === productId);
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(w => w.productId !== productId));
    showToast('Item removed from wishlist', 'info');
  };

  const moveWishlistToCart = (product: Product) => {
    addToCart(product, 1, undefined, undefined, true);
    removeFromWishlist(product.id);
  };

  // Recently Viewed Operations
  const addRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 8);
      try {
        localStorage.setItem('gharhaus_recent', JSON.stringify(updated.map(p => p.id)));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  // Calculation Values
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const subtotal = cart.reduce((sum, item) => sum + item.product.currentPrice * item.quantity, 0);

  // Delivery calculation: Free above Rs. 15,000, otherwise Rs. 990 (or city special fee)
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : (990 + (cityDetails.fee || 0));

  let discountAmount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrderValue) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const amountNeededForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const formatted = code.trim().toUpperCase();
    const found = coupons.find(c => c.code.toUpperCase() === formatted);
    if (!found) {
      return { success: false, message: 'Invalid coupon code. Try GHAR10 or WELCOME1000.' };
    }
    if (subtotal < found.minOrderValue) {
      return {
        success: false,
        message: `Minimum order of Rs. ${found.minOrderValue.toLocaleString()} required for this coupon.`
      };
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied! Saved Rs. ${found.discountType === 'percentage' ? `${found.discountValue}%` : found.discountValue.toLocaleString()}`, 'success', 'Discount Applied');
    return { success: true, message: `Coupon applied: ${found.description}` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCodeInput('');
    showToast('Coupon removed', 'info');
  };

  // Place Order
  const placeOrder = (orderData: Omit<Order, 'orderId' | 'orderNumber' | 'createdAt' | 'trackingNumber'>): Order => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `GH-${randomNum}`;
    const trackingNumber = `TRX-PK-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newOrder: Order = {
      ...orderData,
      orderId: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      trackingNumber,
      status: 'placed'
    };

    setOrdersList(prev => [newOrder, ...prev]);
    setLastPlacedOrder(newOrder);
    clearCart();
    setCurrentPage('order-confirmation');
    showToast(`Order #${orderNumber} placed successfully!`, 'success', 'Order Confirmed');

    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedProduct,
        setSelectedProduct,
        selectedBlogPost,
        setSelectedBlogPost,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        selectedRoomFilter,
        setSelectedRoomFilter,
        searchQuery,
        setSearchQuery,
        navigateToProduct,
        navigateToCategory,
        navigateToRoom,
        navigateToShopWithFilter,

        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,

        subtotal,
        discountAmount,
        deliveryFee,
        total,
        appliedCoupon,
        couponCodeInput,
        setCouponCodeInput,
        applyCoupon,
        removeCoupon,
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
        amountNeededForFreeDelivery,

        wishlist,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        moveWishlistToCart,

        recentlyViewed,
        addRecentlyViewed,

        selectedCity,
        setSelectedCity,
        cityDetails,

        quickViewProduct,
        setQuickViewProduct,
        isMobileNavOpen,
        setIsMobileNavOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isBulkModalOpen,
        setIsBulkModalOpen,

        lastPlacedOrder,
        setLastPlacedOrder,
        ordersList,
        placeOrder,

        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
