import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CATEGORIES } from '../data/categories';
import { useEnquiry } from '../context/EnquiryContext';
import { buildGeneralContactMessage } from '../utils/whatsapp';

export default function Footer() {
  const { openWhatsAppEnquiry } = useEnquiry();

  const handleOpenGeneralEnquiry = () => {
    openWhatsAppEnquiry({
      type: 'general',
      title: `Message ${STORE_CONFIG.brandName}`,
      subtitle: 'General Store Enquiry',
      message: buildGeneralContactMessage({
        name: '',
        phone: '',
        subject: 'Store Enquiry',
        message: 'Hello, I would like to enquire about your kitchenware range.',
      }),
    });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: '1.15rem' }}>
              <span className="brand-monogram" aria-hidden="true">
                {STORE_CONFIG.shortMark}
              </span>
              <span className="brand-text">
                <span className="brand-name" style={{ color: 'var(--ivory)' }}>
                  {STORE_CONFIG.brandName}
                </span>
                <span className="brand-sub" style={{ color: 'var(--gold-light)' }}>
                  Heritage Steel &amp; Home
                </span>
              </span>
            </Link>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, maxWidth: '34ch', margin: '0 0 1.25rem' }}>
              Curated stainless steel cookware, pressure cookers, dinner sets, and everyday kitchen
              essentials presented for effortless browsing and WhatsApp enquiry.
            </p>
            <button
              type="button"
              id="footer-whatsapp-btn"
              className="btn btn-outline-light btn-sm"
              onClick={handleOpenGeneralEnquiry}
            >
              <MessageCircle size={15} aria-hidden="true" />
              Prepare WhatsApp Enquiry
            </button>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/categories">All Collections</Link>
              </li>
              <li>
                <Link to="/products">Product Catalogue</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; Visit</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Categories</h3>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Store Details (Placeholders)</h3>
            <ul className="footer-links" style={{ gap: '0.95rem' }}>
              <li style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                <MapPin size={15} style={{ color: 'var(--gold-light)', marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                <span>
                  {STORE_CONFIG.contact.addressLine1}
                  <br />
                  {STORE_CONFIG.contact.cityStatePin}
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                <Phone size={15} style={{ color: 'var(--gold-light)', marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                <span>{STORE_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                <Clock size={15} style={{ color: 'var(--gold-light)', marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                <span>{STORE_CONFIG.contact.openingHours[0].hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName}. Demonstration website — no online
            checkout or payment processing.
          </span>
          <span>All prices shown are sample INR demonstration prices.</span>
        </div>
      </div>
    </footer>
  );
}
