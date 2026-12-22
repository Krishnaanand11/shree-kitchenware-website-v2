import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ClipboardList, MessageCircle, ChevronRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useEnquiry } from '../context/EnquiryContext';
import { buildGeneralContactMessage } from '../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/categories' },
  { label: 'Catalogue', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalCount, setIsDrawerOpen, openWhatsAppEnquiry } = useEnquiry();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleQuickWhatsApp = () => {
    setMobileOpen(false);
    openWhatsAppEnquiry({
      type: 'general',
      title: `Enquire with ${STORE_CONFIG.brandName}`,
      subtitle: 'General Store & Product Enquiry',
      message: buildGeneralContactMessage({
        name: '',
        phone: '',
        subject: 'General Catalogue Enquiry',
        message: 'Hello, I would like assistance choosing stainless steel cookware and kitchenware.',
      }),
    });
  };

  return (
    <>
      <div className="announcement-bar" role="note" aria-label="Store demonstration notice">
        <div className="container announcement-inner">
          <span className="announcement-dot" aria-hidden="true">
            ◆
          </span>
          <span>
            <strong>{STORE_CONFIG.demoModeBadge}</strong> — All prices shown are sample INR prices for
            preview. Enquire via WhatsApp for actual availability.
          </span>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand-link" aria-label={`${STORE_CONFIG.brandName} Home`} id="nav-brand-logo">
            <span className="brand-monogram" aria-hidden="true">
              {STORE_CONFIG.shortMark}
            </span>
            <span className="brand-text">
              <span className="brand-name">{STORE_CONFIG.brandName}</span>
              <span className="brand-sub">Heritage Steel &amp; Home</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              id="nav-enquiry-list-btn"
              className="icon-btn"
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`Open enquiry list (${totalCount} items)`}
            >
              <ClipboardList size={16} aria-hidden="true" />
              <span className="hide-mobile">Enquiry List</span>
              {totalCount > 0 && <span className="enquiry-count">{totalCount}</span>}
            </button>

            <button
              type="button"
              id="nav-mobile-toggle"
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation-panel"
          className={`mobile-nav ${mobileOpen ? 'open' : ''}`}
          aria-hidden={!mobileOpen}
        >
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>

          <button type="button" className="btn btn-wa btn-full" onClick={handleQuickWhatsApp}>
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp Enquiry
          </button>
        </div>
      </header>
    </>
  );
}
