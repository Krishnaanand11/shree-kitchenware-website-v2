import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MessageCircle, Check } from 'lucide-react';
import { EnquiryProvider, useEnquiry } from './context/EnquiryContext';
import { STORE_CONFIG } from './config/storeConfig';
import { buildGeneralContactMessage } from './utils/whatsapp';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import WhatsAppModal from './components/WhatsAppModal';
import EnquiryDrawer from './components/EnquiryDrawer';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { openWhatsAppEnquiry, toastMessage } = useEnquiry();

  const handleFloatingWhatsApp = () => {
    openWhatsAppEnquiry({
      type: 'general',
      title: `Enquire with ${STORE_CONFIG.brandName}`,
      subtitle: 'Quick WhatsApp Assistance',
      message: buildGeneralContactMessage({
        name: '',
        phone: '',
        subject: 'Quick Catalogue Enquiry',
        message: 'Hello, I would like to enquire about stainless steel kitchenware availability and prices.',
      }),
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />

      <main id="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating WhatsApp Utility Button */}
      <button
        type="button"
        id="floating-whatsapp-btn"
        className="floating-wa-btn"
        onClick={handleFloatingWhatsApp}
        aria-label="Prepare a WhatsApp enquiry"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp Enquiry</span>
      </button>

      {/* Modals & Drawers */}
      <ProductDetailModal />
      <WhatsAppModal />
      <EnquiryDrawer />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="toast" role="status" aria-live="polite" id="app-toast">
          <Check size={15} style={{ color: 'var(--gold-light)' }} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <EnquiryProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </EnquiryProvider>
  );
}
