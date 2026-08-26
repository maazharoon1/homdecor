import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Product, ProductReview } from '../../types';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import { RatingStars } from '../Common/RatingStars';
import { pakistaniCities } from '../../data/content';
import {
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  Wrench,
  RotateCcw,
  Check,
  CheckCircle2,
  ChevronRight,
  Home,
  MessageSquarePlus,
  Star,
  Share2
} from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setCurrentPage,
    navigateToProduct,
    selectedCity,
    setSelectedCity,
    cityDetails,
    showToast,
    recentlyViewed
  } = useShop();

  const product: Product = selectedProduct || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colorOptions[0]?.name || 'Standard'
  );
  const [selectedMaterial, setSelectedMaterial] = useState(
    product.materialOptions?.[0] || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'shipping' | 'reviews'>('desc');
  const [isAdded, setIsAdded] = useState(false);

  // Review Form State
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState(selectedCity);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittedReview, setSubmittedReview] = useState(false);

  const isSaved = isInWishlist(product.id);

  // Related products from same category or room
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.room === product.room))
    .slice(0, 4);

  const handleAddToCart = (openDrawer = true) => {
    addToCart(product, quantity, selectedColor, selectedMaterial, openDrawer);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedMaterial, false);
    setCurrentPage('checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'info', 'Share');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor || !reviewComment) return;

    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      userName: reviewAuthor,
      city: reviewCity,
      rating: reviewRating,
      date: 'Just now',
      title: 'Customer Review',
      comment: reviewComment,
      isVerified: true
    };

    product.reviews = [newRev, ...(product.reviews || [])];
    product.reviewCount += 1;

    setSubmittedReview(true);
    showToast('Thank you! Your verified review has been published.', 'success', 'Review Submitted');
    setTimeout(() => {
      setSubmittedReview(false);
      setReviewAuthor('');
      setReviewComment('');
    }, 2500);
  };

  return (
    <div id="product-detail-container" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-neutral-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-neutral-500 overflow-x-auto">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1 shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <button
            onClick={() => setCurrentPage('shop')}
            className="hover:text-neutral-900 shrink-0"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="font-semibold text-neutral-900 truncate">
            {product.name}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-2xs">
          {/* Left: Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Active Image */}
            <div className="relative aspect-square sm:aspect-[4/3.5] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80">
              <img
                src={product.galleryImages[activeImageIndex] || product.primaryImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Discount Tag */}
              {product.discountPercent > 0 && (
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-black bg-[#B33928] text-white shadow-md">
                  {product.discountPercent}% OFF
                </span>
              )}

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
                className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all ${
                  isSaved
                    ? 'bg-rose-50 text-rose-600 border border-rose-200'
                    : 'bg-white/90 backdrop-blur-sm text-neutral-600 hover:text-rose-600'
                }`}
              >
                <Heart className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Thumbnail Carousel */}
            {product.galleryImages && product.galleryImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-[#C28E5C] ring-2 ring-[#C28E5C]/30 scale-102 shadow-sm'
                        : 'border-neutral-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Buy Box & Product Info Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Category, SKU & Share */}
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-bold uppercase tracking-wider text-[#A87445]">
                  {product.category} • {product.room}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-neutral-400">SKU: {product.sku}</span>
                  <button
                    onClick={handleShare}
                    className="p-1 text-neutral-400 hover:text-neutral-700"
                    title="Share product"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Title */}
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 leading-tight mb-3">
                {product.name}
              </h1>

              {/* Ratings & Stock badge */}
              <div className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b border-neutral-100">
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setActiveTab('reviews')}
                >
                  <RatingStars
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    showNumber
                    size="md"
                  />
                  <span className="text-xs text-[#A87445] underline font-semibold">
                    Read reviews
                  </span>
                </div>

                <span className="text-neutral-300">|</span>

                {product.inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>In Stock (Ready to Dispatch)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                    <span>Made to Order (7-10 days)</span>
                  </span>
                )}
              </div>

              {/* Price Banner */}
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-neutral-900">
                  Rs. {product.currentPrice.toLocaleString()}
                </span>
                {product.originalPrice > product.currentPrice && (
                  <>
                    <span className="text-base sm:text-lg text-neutral-400 line-through">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-[#B33928] bg-rose-50 px-2.5 py-1 rounded-md">
                      Save Rs. {(product.originalPrice - product.currentPrice).toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Color Finish Selection */}
              {product.colorOptions && product.colorOptions.length > 0 && (
                <div className="mb-5">
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2.5">
                    Wood / Upholstery Finish:{' '}
                    <span className="text-[#C28E5C] font-semibold">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    {product.colorOptions.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`group flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                          selectedColor === c.name
                            ? 'border-[#C28E5C] bg-[#FAF6F0] ring-1 ring-[#C28E5C]'
                            : 'border-neutral-200 hover:border-neutral-300 bg-white'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="text-xs font-medium text-neutral-800">
                          {c.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Material Selection */}
              {product.materialOptions && product.materialOptions.length > 1 && (
                <div className="mb-5">
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                    Material Specification:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.materialOptions.map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setSelectedMaterial(mat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedMaterial === mat
                            ? 'border-[#C28E5C] bg-[#FAF6F0] text-[#A87445]'
                            : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Real-time City Delivery Checker Box */}
              <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EEDFCB] mb-6 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                    <Truck className="w-4 h-4 text-[#C28E5C]" />
                    <span>Estimated Delivery Timeline</span>
                  </div>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="text-xs font-bold text-[#A87445] bg-white px-2.5 py-1 rounded-lg border border-neutral-300 focus:outline-none cursor-pointer"
                  >
                    {pakistaniCities.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.province})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-xs text-neutral-600 flex items-center justify-between pt-1">
                  <span>
                    Doorstep Delivery to <strong>{selectedCity}</strong>:
                  </span>
                  <span className="font-semibold text-neutral-900">
                    {cityDetails.estimateDays}
                  </span>
                </div>
                <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Free Shipping Applied (Orders above Rs. 15,000)</span>
                </div>
              </div>
            </div>

            {/* Purchase CTA Controls */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* Quantity Controls */}
                <div className="flex items-center border border-neutral-300 rounded-xl bg-white overflow-hidden shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-3 text-neutral-600 hover:bg-neutral-100 text-sm font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3.5 py-3 text-sm font-bold text-neutral-900 min-w-[2.5rem] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-3 text-neutral-600 hover:bg-neutral-100 text-sm font-bold transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  disabled={!product.inStock}
                  className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#C28E5C] hover:bg-[#A87445] text-white active:scale-98'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {/* Buy Now Direct Button */}
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-neutral-900 hover:bg-neutral-800 text-white flex items-center justify-center gap-1.5 shadow-md active:scale-98"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Mini Guarantees Row */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-100 text-[11px] text-neutral-600 text-center">
                <div className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>10-Yr Warranty</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <Wrench className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Free Assembly</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>7-Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed In-Depth Information Section */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-2xs">
          {/* Tab navigation */}
          <div className="flex items-center gap-3 sm:gap-6 border-b border-neutral-200 overflow-x-auto pb-3">
            <button
              onClick={() => setActiveTab('desc')}
              className={`text-sm font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'desc'
                  ? 'border-[#C28E5C] text-[#C28E5C]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Description & Craftsmanship
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`text-sm font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'specs'
                  ? 'border-[#C28E5C] text-[#C28E5C]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`text-sm font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'shipping'
                  ? 'border-[#C28E5C] text-[#C28E5C]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Shipping & Assembly in Pakistan
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`text-sm font-bold pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-[#C28E5C] text-[#C28E5C]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Customer Reviews ({product.reviewCount})
            </button>
          </div>

          {/* Tab 1: Description */}
          {activeTab === 'desc' && (
            <div className="pt-6 space-y-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              <h3 className="font-heading font-bold text-lg text-neutral-900">
                Crafted for Durability and Everyday Pakistani Living
              </h3>
              <p>{product.description}</p>
              <p>
                Every piece in the <strong>{product.name}</strong> line is constructed using kiln-seasoned hardwoods and high-resilience foam to maintain its structural integrity and aesthetic richness through changing seasons across Pakistan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-neutral-200/80">
                  <h4 className="font-heading font-bold text-xs text-neutral-900 mb-1">
                    Seasoned Timber Core
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Moisture treated down to 8-10% to prevent cracking during dry winters or humid monsoons.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-neutral-200/80">
                  <h4 className="font-heading font-bold text-xs text-neutral-900 mb-1">
                    High Resilience Foam
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Dense Master Molty / Diamond 32-density cushioning that doesn't sag over time.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-neutral-200/80">
                  <h4 className="font-heading font-bold text-xs text-neutral-900 mb-1">
                    Easy Clean Upholstery
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Stain-repellent treatments that clean quickly with simple damp cloth wipes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Technical Specifications */}
          {activeTab === 'specs' && (
            <div className="pt-6">
              <h3 className="font-heading font-bold text-lg text-neutral-900 mb-4">
                Product Dimensions & Specifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
                {product.specifications &&
                  Object.entries(product.specifications).map(([key, val]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs"
                    >
                      <span className="font-semibold text-neutral-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-bold text-neutral-900">{val}</span>
                    </div>
                  ))}
                <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
                  <span className="font-semibold text-neutral-600">Product SKU</span>
                  <span className="font-mono text-neutral-900">{product.sku}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
                  <span className="font-semibold text-neutral-600">Room Suitability</span>
                  <span className="font-bold text-neutral-900">{product.room}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Shipping & Assembly */}
          {activeTab === 'shipping' && (
            <div className="pt-6 space-y-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
              <h3 className="font-heading font-bold text-lg text-neutral-900">
                Nationwide Freight, Assembly & Returns
              </h3>
              <p>
                We deliver safe, boxed, and bubble-wrapped furniture to any residential or commercial address across Pakistan.
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-900">Delivery Timelines:</strong> 2-4 days for Lahore, Islamabad, Rawalpindi; 4-6 days for Karachi; 5-7 days for other nationwide districts.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-900">Free Assembly Fleet:</strong> For large furniture (Beds, Wardrobes, Dining Tables), our skilled installation carpenters assemble the piece in your room of choice in Lahore, Karachi, and Islamabad/Rawalpindi.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-900">7-Day Transit Damage Guarantee:</strong> If any part arrives scratched or defective during courier handling, we replace it completely free of charge.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Customer Reviews */}
          {activeTab === 'reviews' && (
            <div className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Reviews List */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-bold text-lg text-neutral-900">
                      Verified Buyer Feedback ({product.reviews?.length || 0})
                    </h3>
                    <RatingStars rating={product.rating} showNumber size="sm" />
                  </div>

                  {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-neutral-900">
                              {rev.userName}
                            </span>
                            <span className="text-[10px] text-neutral-400">
                              ({rev.city})
                            </span>
                            {rev.isVerified && (
                              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                                Verified Buyer
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-neutral-400">{rev.date}</span>
                        </div>
                        <RatingStars rating={rev.rating} size="sm" />
                        <p className="text-xs text-neutral-700 leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-neutral-500">
                      No reviews yet. Be the first to review this product!
                    </p>
                  )}
                </div>

                {/* Write a Review Form */}
                <div className="lg:col-span-5 bg-[#FAF8F5] p-5 sm:p-6 rounded-2xl border border-neutral-200">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#A87445] uppercase tracking-wider mb-2">
                    <MessageSquarePlus className="w-4 h-4" />
                    <span>Share Your Experience</span>
                  </div>
                  <h4 className="font-heading font-bold text-base text-neutral-900 mb-3">
                    Write a Verified Review
                  </h4>

                  {submittedReview ? (
                    <div className="py-6 text-center text-emerald-700">
                      <CheckCircle2 className="w-10 h-10 mx-auto mb-2" />
                      <p className="text-xs font-bold">Review Added Successfully!</p>
                    </div>
                  ) : (
                    <form onSubmit={handleReviewSubmit} className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Your Rating
                        </label>
                        <div className="flex items-center gap-1 text-amber-400">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setReviewRating(star)}
                              className="p-1 hover:scale-110 transition-transform"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= reviewRating
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-neutral-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="e.g. Zainab Siddiqui"
                          className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:border-[#C28E5C]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          City
                        </label>
                        <select
                          value={reviewCity}
                          onChange={(e) => setReviewCity(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:border-[#C28E5C]"
                        >
                          {pakistaniCities.map((c) => (
                            <option key={c.name} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">
                          Your Review *
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Tell us about the wood finish, cushion comfort, delivery experience..."
                          className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs bg-white focus:outline-none focus:border-[#C28E5C] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#C28E5C] hover:bg-[#A87445] text-white transition-colors shadow-sm"
                      >
                        Submit Review
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* You May Also Like / Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-neutral-900">
                  You May Also Like
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Complementary furniture matching this aesthetic
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 1 && (
          <div className="mt-16 pt-12 border-t border-neutral-200/80">
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-neutral-900 mb-6">
              Recently Viewed
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {recentlyViewed
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
