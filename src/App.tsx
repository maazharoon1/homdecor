import React, { useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';

// Navigation & Global Chrome
import { AnnouncementBar } from './components/Header/AnnouncementBar';
import { Header } from './components/Header/Header';
import { Navbar } from './components/Header/Navbar';
import { MobileDrawer } from './components/Header/MobileDrawer';
import { Footer } from './components/Footer/Footer';

// Homepage Sections
import { HeroBanner } from './components/Home/HeroBanner';
import { CategorySection } from './components/Home/CategorySection';
import { BestSellersSection } from './components/Home/BestSellersSection';
import { ShopByRoomSection } from './components/Home/ShopByRoomSection';
import { DealsSection } from './components/Home/DealsSection';
import { NewArrivalsSection } from './components/Home/NewArrivalsSection';
import { ValuePropsSection } from './components/Home/ValuePropsSection';
import { BulkInquirySection } from './components/Home/BulkInquirySection';
import { ReviewsSection } from './components/Home/ReviewsSection';
import { BlogPreviewSection } from './components/Home/BlogPreviewSection';

// Page Views
import { ShopPage } from './components/Shop/ShopPage';
import { ProductDetailPage } from './components/ProductDetail/ProductDetailPage';
import { CartPage } from './components/Cart/CartPage';
import { CheckoutPage } from './components/Checkout/CheckoutPage';
import { OrderConfirmationPage } from './components/OrderConfirmation/OrderConfirmationPage';
import { WishlistPage } from './components/Wishlist/WishlistPage';
import { DealsPage } from './components/Pages/DealsPage';
import { BulkOrdersPage } from './components/Pages/BulkOrdersPage';
import { ReviewsPage } from './components/Pages/ReviewsPage';
import { FAQPage } from './components/Pages/FAQPage';
import { BlogPage } from './components/Pages/BlogPage';
import { BlogDetailPage } from './components/Pages/BlogDetailPage';
import { ContactPage } from './components/Pages/ContactPage';
import { TrackOrderPage } from './components/Pages/TrackOrderPage';

// Modals & Overlays
import { CartDrawer } from './components/Cart/CartDrawer';
import { QuickViewModal } from './components/Common/QuickViewModal';
import { SearchModal } from './components/Common/SearchModal';
import { BulkQuoteModal } from './components/Common/BulkQuoteModal';
import { CitySelectorModal } from './components/Common/CitySelectorModal';
import { ToastContainer } from './components/Common/ToastContainer';

const MainLayout: React.FC = () => {
  const { currentPage } = useShop();

  // Scroll to top on page switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF9] text-[#2D2D2D] font-sans selection:bg-[#1E3A34]/20 selection:text-[#1E3A34]">
      {/* Top Bars */}
      <AnnouncementBar />
      <Header />
      <Navbar />
      <MobileDrawer />

      {/* Main Content Area Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroBanner />
            <CategorySection />
            <BestSellersSection />
            <ShopByRoomSection />
            <DealsSection />
            <NewArrivalsSection />
            <ValuePropsSection />
            <BulkInquirySection />
            <ReviewsSection />
            <BlogPreviewSection />
          </>
        )}

        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'product-detail' && <ProductDetailPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'order-confirmation' && <OrderConfirmationPage />}
        {currentPage === 'wishlist' && <WishlistPage />}
        {currentPage === 'deals' && <DealsPage />}
        {currentPage === 'bulk' && <BulkOrdersPage />}
        {currentPage === 'reviews' && <ReviewsPage />}
        {currentPage === 'faq' && <FAQPage />}
        {currentPage === 'blog' && <BlogPage />}
        {currentPage === 'blog-detail' && <BlogDetailPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'track-order' && <TrackOrderPage />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals and Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <BulkQuoteModal />
      <CitySelectorModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainLayout />
    </ShopProvider>
  );
}
