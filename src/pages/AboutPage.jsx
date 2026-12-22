import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, HeartHandshake, UtensilsCrossed, ArrowRight, Info } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Focus on Kitchen Quality',
    description:
      'We prioritise practical stainless steel construction, comfortable handles, and clean rolled finishes suited for everyday cooking and frequent cleaning.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Useful, Thoughtful Selection',
    description:
      'Every category focuses on items Indian homes genuinely reach for each day — from sturdy kadais and pressure cookers to stackable thalis and spice boxes.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction First',
    description:
      'Clear product information, approachable WhatsApp assistance, and straightforward guidance help customers choose the right size and style with confidence.',
  },
];

export default function AboutPage() {
  useDocumentMeta(
    'About Us',
    'Learn about Shree Kitchenware and our commitment to dependable kitchen quality, practical stainless steel essentials, and helpful customer care.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">About Us</span>
          </nav>
          <span className="eyebrow eyebrow-light">Our Commitment</span>
          <h1 className="page-hero-title">About {STORE_CONFIG.brandName}</h1>
          <p className="page-hero-lead">
            Dedicated to dependable stainless steel utensils, well-proportioned cookware, and
            calm, honest customer service for everyday kitchens.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-heading">Good Kitchenware Makes Everyday Cooking Easier</h2>
              <p className="section-lead" style={{ maxWidth: '54ch' }}>
                A reliable kitchen depends on tools that feel balanced in the hand, heat steadily on
                the stove, stack neatly in cupboards, and stay presentable when serving guests.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '0.96rem', lineHeight: 1.75 }}>
                {STORE_CONFIG.brandName} is presented as a modern retail storefront showcasing a
                focused range of stainless steel cookware, pressure cookers, kadai and frying pans,
                dinner sets, plates, bowls, serving jugs, kitchen accessories, and storage vessels.
              </p>

              <div
                style={{
                  marginTop: '1.6rem',
                  padding: '0.95rem 1.1rem',
                  backgroundColor: 'var(--gold-wash)',
                  border: '1px solid #e3d6b8',
                  display: 'flex',
                  gap: '0.65rem',
                  fontSize: '0.84rem',
                  color: '#5a4618',
                }}
              >
                <Info size={16} style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <span>
                  <strong>Store Background Placeholder:</strong> No founding year, awards, or
                  certifications have been invented for this demonstration site. Replace this note
                  with your shop’s real story and credentials before going live.
                </span>
              </div>
            </div>

            <div className="split-image-frame">
              <img
                src="./images/about-craftsmanship.jpg"
                alt="Curated stainless steel kitchenware collection displayed on ivory linen against dark forest green wall"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container">
          <div style={{ maxWidth: '620px', marginBottom: '2.75rem' }}>
            <span className="eyebrow">What Guides Us</span>
            <h2 className="section-heading">Three Practical Commitments</h2>
            <p className="section-lead">
              Built around straightforward standards that matter most to home cooks and gifting
              shoppers alike.
            </p>
          </div>

          <div className="values-grid">
            {COMMITMENTS.map(({ icon: Icon, title, description }) => (
              <article key={title} className="value-card">
                <Icon size={26} strokeWidth={1.5} style={{ color: 'var(--forest)' }} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div style={{ maxWidth: '560px' }}>
              <span className="eyebrow eyebrow-light">Browse The Range</span>
              <h2 className="section-heading section-heading-light" style={{ marginBottom: '0.6rem' }}>
                Explore Our Sample Catalogue
              </h2>
              <p style={{ margin: 0, color: 'var(--text-inverse-muted)' }}>
                Compare all 18 sample listings across eight categories, check approximate sample
                prices, or prepare an enquiry message for WhatsApp.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/products" className="btn btn-gold">
                View Catalogue
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
