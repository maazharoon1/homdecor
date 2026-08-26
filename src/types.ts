export interface ProductReview {
  id: string;
  userName: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  isVerified: boolean;
}

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSpecifications {
  material: string;
  dimensions: string;
  weight: string;
  color: string;
  assembly: string;
  warranty: string;
  finish?: string;
  countryOfOrigin?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  room: 'Living Room' | 'Bedroom' | 'Dining Room' | 'Home Office' | 'Home Decor';
  sku: string;
  currentPrice: number;
  originalPrice: number;
  discountPercent: number;
  isSale: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isDeal: boolean;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  primaryImage: string;
  secondaryImage: string;
  galleryImages: string[];
  description: string;
  shortDescription: string;
  features: string[];
  specifications: ProductSpecifications;
  colorOptions: ColorOption[];
  materialOptions?: string[];
  reviews: ProductReview[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  image: string;
  description: string;
  iconName?: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  headline: string;
  description: string;
  itemsIncluded: string[];
}

export interface CartItem {
  id: string; // Unique ID composed of product.id + variant
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedMaterial?: string;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  description: string;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  houseStreet: string;
  area: string;
  city: string;
  province: string;
  postalCode: string;
  deliveryInstructions?: string;
}

export interface Order {
  orderId: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  customer: CustomerDetails;
  paymentMethod: 'cod' | 'bank_transfer' | 'card' | 'wallet';
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryFee: number;
  total: number;
  status: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered';
  estimatedDeliveryDate: string;
  trackingNumber: string;
}

export interface FilterState {
  category: string;
  room: string;
  priceRange: [number, number];
  materials: string[];
  colors: string[];
  inStockOnly: boolean;
  onSaleOnly: boolean;
  minRating: number;
  discount: number; // 0, 10, 20, 30, 40
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'best-selling' | 'rating';
  searchQuery: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Orders & COD' | 'Shipping & Delivery' | 'Returns & Warranty' | 'Assembly & Bulk';
}

export type PageView = 
  | 'home' 
  | 'shop' 
  | 'product-detail' 
  | 'cart' 
  | 'checkout' 
  | 'order-confirmation' 
  | 'wishlist' 
  | 'deals' 
  | 'bulk' 
  | 'reviews' 
  | 'faq' 
  | 'blog' 
  | 'blog-detail'
  | 'contact' 
  | 'track-order';
