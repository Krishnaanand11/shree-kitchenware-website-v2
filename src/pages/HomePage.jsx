import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Scale,
  MessageCircle,
  CheckCircle2,
  Info,
  MapPin,
  Clock,
  Phone,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { FEATURED_PRODUCTS, PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useEnquiry } from '../context/EnquiryContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildGeneralContactMessage } from '../utils/whatsapp';
import ProductCard from '../components/ProductCard';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Everyday Durability',
    description:
      'Focused on dependable stainless steel construction chosen to handle daily Indian cooking, serving, and washing routines.',
  },
  {
    icon: Scale,
    title: 'Practical Proportions',
    description:
      'Balanced sizes across saucepans, pressure cookers, kadais, and thalis suited for compact and family kitchens alike.',
  },
  {
    icon: Sparkles,
    title: 'Refined Table Finish',
    description:
      'Clean rolled edges, brushed satin surfaces, and subtle gold-tone accents designed to look composed from stove to table.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Shop Assistance',
    description:
      'Simple WhatsApp enquiry flow lets customers check live prices, size availability, and gifting sets directly with the store.',
  },
];

const TESTIMONIAL_SLOTS = [
  {
    slot: 'Review Slot 01 — Placeholder',
    copy: 'This card is reserved for a genuine customer review once collected from verified buyers.',
  },
  {
    slot: 'Review Slot 02 — Placeholder',
    copy: 'Add authentic feedback here about cookware quality, durability, or in-store guidance after launch.',
  },
  {
    slot: 'Review Slot 03 — Placeholder',
    copy: 'No fictional reviews or ratings are displayed. Replace with real verified customer stories.',
  },
];

export default function HomePage() {
  useDocumentMeta(
    'Premium Stainless Steel Utensils & Cookware',
    'Upgrade your kitchen and elevate your everyday with Shree Kitchenware. Explore sample cookware, pressure cookers, kadais, dinner sets, and kitchen accessories.'
  );

  const { openWhatsAppEnquiry } = useEnquiry();

  const openStoreEnquiry = () => {
    openWhatsAppEnquiry({
      type: 'general',
      title: `Enquire with ${STORE_CONFIG.brandName}`,
      subtitle: 'Store & Catalogue Assistance',
      message: buildGeneralContactMessage({
        name: '',
        phone: '',
        subject: 'Product Enquiry',
        message: 'Hello, I visited the Shree Kitchenware website and would like help finding suitable utensils.',
      }),
    });
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero" aria-label="Hero showcase">
        <img
          src="./images/hero-kitchenware.jpg"
          alt="Curated stainless steel kadai, saucepan, water jug, stacked thalis and masala dabba styled on warm ivory stone"
          className="hero-bg"
        />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container">
          <div className="hero-content">
            <span className="eyebrow eyebrow-light">Shree Kitchenware · Demonstration Storefront</span>
            <h1 className="hero-title">Upgrade Your Kitchen, Elevate Your Everyday.</h1>
            <p className="hero-subtitle">
              Discover a curated selection of stainless steel cookware, pressure cookers, kadais,
              dinner sets, and daily kitchen essentials — thoughtfully designed for modern Indian
              homes and easy WhatsApp enquiry.
            </p>

            <div className="hero-actions">
              <Link to="/products" id="hero-shop-now-btn" className="btn btn-gold">
                Shop Now
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/categories" id="hero-explore-collections-btn" className="btn btn-outline-light">
                Explore Collections
              </Link>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <CheckCircle2 size={15} aria-hidden="true" />
                {CATEGORIES.length} Core Categories
              </span>
              <span className="hero-meta-item">
                <CheckCircle2 size={15} aria-hidden="true" />
                {PRODUCTS.length} Sample Catalogue Listings
              </span>
              <span className="hero-meta-item">
                <MessageCircle size={15} aria-hidden="true" />
                Direct WhatsApp Enquiry Ready
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Sample Pricing Disclosure Strip */}
      <div className="notice-strip" role="note">
        <div className="container notice-strip-inner">
          <span className="notice-strip-text">
            <Info size={15} aria-hidden="true" />
            <span>{STORE_CONFIG.priceDisclaimer}</span>
          </span>
          <Link to="/products" style={{ fontWeight: 700, textDecoration: 'underline', fontSize: '0.78rem' }}>
            Browse Full Catalogue →
          </Link>
        </div>
      </div>

      {/* 2. POPULAR CATEGORIES */}
      <section className="section" id="categories-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Curated Departments</span>
              <h2 className="section-heading">Popular Categories</h2>
              <p className="section-lead">
                Explore all eight essential departments — from heavy-gauge cookware and pressure
                cookers to refined dinner sets and tidy storage.
              </p>
            </div>
            <Link to="/categories" className="text-link">
              View All Collections
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="category-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="category-card"
                id={`home-category-${category.id}`}
              >
                <div className="category-media">
                  <img src={category.image} alt={category.name} loading="lazy" />
                </div>
                <div className="category-body">
                  <span className="category-hint">{category.itemHint}</span>
                  <h3 className="category-title">{category.name}</h3>
                  <p className="category-desc">{category.description}</p>
                  <span className="category-cta">
                    Explore Range
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="section section-sand" id="featured-products-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Signature Selection</span>
              <h2 className="section-heading">Featured Kitchenware</h2>
              <p className="section-lead">
                A closer look at highlighted sample pieces across cookware, dining, and serving.
                All INR prices below are sample demonstration figures.
              </p>
            </div>
            <Link to="/products" className="text-link">
              See All {PRODUCTS.length} Products
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY PREVIEW */}
      <section className="section" id="craft-preview-section">
        <div className="container">
          <div className="split-grid">
            <div className="split-image-frame">
              <img
                src="./images/about-craftsmanship.jpg"
                alt="Stainless steel pressure cooker, handi, serving bowls, and thalis arranged on ivory linen against a dark forest green wall"
                loading="lazy"
              />
            </div>

            <div>
              <span className="eyebrow">Thoughtful Utility</span>
              <h2 className="section-heading">Crafted for Everyday Indian Kitchens</h2>
              <p className="section-lead" style={{ maxWidth: '52ch' }}>
                At {STORE_CONFIG.brandName}, the focus is straightforward: useful, well-finished
                stainless steel utensils that serve daily meals effortlessly and age gracefully on
                open shelves and dining tables.
              </p>

              <ul className="split-points">
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Clear, clutter-free catalogue designed to help shoppers compare sizes and
                    categories in seconds.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    No complicated checkout — prepare individual or multi-item enquiries directly for
                    WhatsApp follow-up.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Easy-to-update configuration file so store owners can maintain real numbers,
                    hours, and pricing effortlessly.
                  </span>
                </li>
              </ul>

              <Link to="/about" className="btn btn-primary">
                Read About Us
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="section section-forest" id="why-choose-us-section">
        <div className="container">
          <div style={{ maxWidth: '640px', marginBottom: '3rem' }}>
            <span className="eyebrow eyebrow-light">Our Promise</span>
            <h2 className="section-heading section-heading-light">Why Choose Shree Kitchenware</h2>
            <p className="section-lead" style={{ color: 'var(--text-inverse-muted)' }}>
              Built around dependable daily utility, clean retail presentation, and honest customer
              service — without exaggerated claims.
            </p>
          </div>

          <div className="pillars-grid">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="pillar-card">
                <div className="pillar-icon" aria-hidden="true">
                  <Icon size={21} strokeWidth={1.6} />
                </div>
                <h3 className="pillar-title">{title}</h3>
                <p className="pillar-desc">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS (HONEST PLACEHOLDER AREA) */}
      <section className="section" id="testimonials-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Customer Voices</span>
              <h2 className="section-heading">Verified Reviews (Coming Soon)</h2>
              <p className="section-lead">
                To keep this demonstration transparent and trustworthy, no fictional customer
                reviews, names, or star ratings have been added. The layout below is ready for real
                feedback.
              </p>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIAL_SLOTS.map((item) => (
              <article key={item.slot} className="testimonial-placeholder-card">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p className="testimonial-placeholder-copy">{item.copy}</p>
                <div className="testimonial-placeholder-meta">{item.slot}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT PREVIEW & CTA */}
      <section className="section section-sand" id="home-contact-section">
        <div className="container">
          <div className="cta-banner">
            <div style={{ maxWidth: '580px' }}>
              <span className="eyebrow eyebrow-light">Get In Touch</span>
              <h2 className="section-heading section-heading-light" style={{ marginBottom: '0.75rem' }}>
                Planning a Kitchen Refresh or Festive Gift Set?
              </h2>
              <p style={{ color: 'var(--text-inverse-muted)', margin: '0 0 1.35rem', fontSize: '0.96rem' }}>
                Send your product list or questions to preview how our WhatsApp enquiry composer
                works. Replace the placeholder contact details before publishing live.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem 1.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--gold-light)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <MapPin size={14} aria-hidden="true" />
                  {STORE_CONFIG.contact.cityStatePin}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Phone size={14} aria-hidden="true" />
                  {STORE_CONFIG.contact.phoneDisplay}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Clock size={14} aria-hidden="true" />
                  {STORE_CONFIG.contact.openingHours[0].days}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button
                type="button"
                id="home-cta-whatsapp-btn"
                className="btn btn-gold"
                onClick={openStoreEnquiry}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Enquire on WhatsApp
              </button>
              <Link to="/contact" className="btn btn-outline-light">
                Contact Page
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
