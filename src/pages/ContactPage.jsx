import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Mail,
  Map,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useEnquiry } from '../context/EnquiryContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildGeneralContactMessage, isWhatsAppConfigured } from '../utils/whatsapp';

export default function ContactPage() {
  useDocumentMeta(
    'Contact Us',
    'Get in touch with Shree Kitchenware. View placeholder showroom details, opening hours, map section, and prepare a contact enquiry.'
  );

  const { openWhatsAppEnquiry } = useEnquiry();
  const configured = isWhatsAppConfigured();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'Product Availability & Pricing',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please share a brief enquiry message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const prepared = buildGeneralContactMessage(formData);
    setSubmittedPreview(prepared);
    openWhatsAppEnquiry({
      type: 'general',
      title: 'Contact Enquiry Prepared',
      subtitle: formData.subject,
      message: prepared,
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Contact</span>
          </nav>
          <span className="eyebrow eyebrow-light">Connect With The Store</span>
          <h1 className="page-hero-title">Contact Us</h1>
          <p className="page-hero-lead">
            Have a question about cookware sizes, dinner set pairings, or gifting orders? All
            business details below are clearly marked placeholders ready to be updated.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Placeholder Contact Details */}
            <aside className="contact-info-card" aria-label="Store contact placeholders">
              <span className="eyebrow eyebrow-light">Store Information</span>
              <h2 className="section-heading section-heading-light" style={{ fontSize: '2rem', marginTop: '0.5rem' }}>
                Showroom Details (Placeholders)
              </h2>
              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.88rem', margin: '0.65rem 0 0' }}>
                Update all placeholder values in{' '}
                <code style={{ color: 'var(--gold-light)', fontSize: '0.82rem' }}>
                  src/config/storeConfig.js
                </code>{' '}
                before publishing this site for real customers.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div className="contact-info-label">Store Address Placeholder</div>
                    <p className="contact-info-value">
                      {STORE_CONFIG.contact.addressLine1}
                      <br />
                      {STORE_CONFIG.contact.addressLine2}
                      <br />
                      {STORE_CONFIG.contact.cityStatePin}
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div className="contact-info-label">Phone Number Placeholder</div>
                    <p className="contact-info-value">{STORE_CONFIG.contact.phoneDisplay}</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <MessageCircle size={18} />
                  </span>
                  <div>
                    <div className="contact-info-label">WhatsApp Number Placeholder</div>
                    <p className="contact-info-value">{STORE_CONFIG.whatsappDisplay}</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className="contact-info-label">Email Placeholder</div>
                    <p className="contact-info-value">{STORE_CONFIG.contact.emailDisplay}</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <div className="contact-info-label">Opening Hours Placeholder</div>
                    {STORE_CONFIG.contact.openingHours.map((row) => (
                      <p key={row.days} className="contact-info-value">
                        <strong>{row.days}:</strong> {row.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Contact Enquiry Form */}
            <div className="contact-form-card">
              <span className="eyebrow">Send An Enquiry</span>
              <h2 className="section-heading" style={{ fontSize: '2.1rem', marginBottom: '0.5rem' }}>
                Prepare Your Message
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 1.4rem' }}>
                Fill in the details below to format a ready-to-copy WhatsApp enquiry message. This
                demonstration site operates without a backend server, so form submissions are not
                emailed automatically.
              </p>

              {!configured && (
                <div className="wa-warning-banner" role="note">
                  <AlertTriangle size={17} aria-hidden="true" />
                  <span>{STORE_CONFIG.whatsappPlaceholderNote}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate id="contact-enquiry-form">
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-name">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="text-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-phone">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="text-input"
                      placeholder="e.g., 98XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-field form-field-full">
                    <label className="form-label" htmlFor="contact-subject">
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-subject"
                      className="select-input"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    >
                      <option value="Product Availability & Pricing">
                        Product Availability &amp; Pricing
                      </option>
                      <option value="Cookware & Size Guidance">Cookware &amp; Size Guidance</option>
                      <option value="Dinner Set / Wedding Gifting">
                        Dinner Set / Wedding Gifting
                      </option>
                      <option value="Bulk / Family Order Enquiry">
                        Bulk / Family Order Enquiry
                      </option>
                      <option value="Other Question">Other Question</option>
                    </select>
                  </div>

                  <div className="form-field form-field-full">
                    <label className="form-label" htmlFor="contact-message">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      className="textarea-input"
                      placeholder="Let us know which products, sizes, or quantities you are interested in..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div className="form-field-full" style={{ marginTop: '0.4rem' }}>
                    <button type="submit" id="contact-submit-btn" className="btn btn-primary btn-full">
                      <MessageCircle size={16} aria-hidden="true" />
                      Prepare WhatsApp Enquiry Preview
                    </button>
                  </div>
                </div>
              </form>

              {submittedPreview && (
                <div
                  role="status"
                  id="contact-form-status"
                  style={{
                    marginTop: '1.35rem',
                    padding: '1rem 1.15rem',
                    backgroundColor: '#eef5f0',
                    border: '1px solid #bfd3c6',
                    color: 'var(--forest)',
                    fontSize: '0.86rem',
                    display: 'flex',
                    gap: '0.6rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <span>
                    Your enquiry text has been prepared in the WhatsApp preview composer. It has{' '}
                    <strong>not</strong> been transmitted because this demo uses a placeholder phone
                    number and no backend server.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Map Location Placeholder (NO fake map or coordinates!) */}
          <div className="map-placeholder-box" id="map-location-placeholder">
            <Map size={38} strokeWidth={1.4} aria-hidden="true" />
            <h3>Map Location Placeholder</h3>
            <p>{STORE_CONFIG.contact.mapEmbedNote}</p>
            <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              No fake coordinates or map pins are displayed in this demonstration.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
