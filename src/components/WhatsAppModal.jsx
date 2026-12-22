import React, { useEffect, useMemo, useState } from 'react';
import { X, AlertTriangle, Copy, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { STORE_CONFIG } from '../config/storeConfig';
import {
  buildBasketEnquiryMessage,
  buildProductEnquiryMessage,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from '../utils/whatsapp';

export default function WhatsAppModal() {
  const { waModalPayload, closeWhatsAppEnquiry, showToast } = useEnquiry();
  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  const configured = isWhatsAppConfigured();

  useEffect(() => {
    if (!waModalPayload) return;
    setCustomerName(waModalPayload.customerName || '');
    setCustomerNote(waModalPayload.initialNote || '');
    setQuantity(waModalPayload.initialQuantity || 1);
    setCopied(false);
  }, [waModalPayload]);

  useEffect(() => {
    if (!waModalPayload) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeWhatsAppEnquiry();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [waModalPayload, closeWhatsAppEnquiry]);

  const preparedMessage = useMemo(() => {
    if (!waModalPayload) return '';
    if (waModalPayload.type === 'product' && waModalPayload.product) {
      return buildProductEnquiryMessage({
        productName: waModalPayload.product.name,
        samplePrice: waModalPayload.product.samplePrice,
        categoryLabel: waModalPayload.product.categoryLabel,
        sku: waModalPayload.product.sku,
        quantity,
        customerName,
        customerNote,
      });
    }
    if (waModalPayload.type === 'basket' && Array.isArray(waModalPayload.items)) {
      return buildBasketEnquiryMessage({
        items: waModalPayload.items,
        customerName,
        customerNote,
      });
    }
    return waModalPayload.message || '';
  }, [waModalPayload, quantity, customerName, customerNote]);

  if (!waModalPayload) return null;

  const waUrl = getWhatsAppUrl(preparedMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      showToast('Enquiry message copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast('Could not copy automatically — please select and copy the text manually.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeWhatsAppEnquiry();
      }}
    >
      <div className="modal-panel modal-panel-sm" id="whatsapp-enquiry-modal">
        <button
          type="button"
          id="wa-modal-close"
          className="modal-close"
          onClick={closeWhatsAppEnquiry}
          aria-label="Close WhatsApp enquiry window"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="wa-modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--wa-green)', marginBottom: '0.4rem' }}>
            <MessageCircle size={18} aria-hidden="true" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              WhatsApp Enquiry Composer
            </span>
          </div>

          <h2 id="wa-modal-title" style={{ fontSize: '1.85rem', color: 'var(--forest)', marginBottom: '0.35rem' }}>
            {waModalPayload.title ||
              (waModalPayload.product ? waModalPayload.product.name : 'Prepare Your Enquiry')}
          </h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '0 0 1.2rem' }}>
            {configured
              ? `Ready to open WhatsApp chat with ${STORE_CONFIG.brandName}.`
              : `Target Number: ${STORE_CONFIG.whatsappDisplay}`}
          </p>

          {!configured && (
            <div className="wa-warning-banner" role="status">
              <AlertTriangle size={18} aria-hidden="true" />
              <div>
                <strong>Placeholder WhatsApp Number Active</strong>
                <div style={{ marginTop: '0.2rem' }}>{STORE_CONFIG.whatsappPlaceholderNote}</div>
              </div>
            </div>
          )}

          {waModalPayload.type !== 'general' && (
            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <div className={`form-field ${waModalPayload.type === 'product' ? '' : 'form-field-full'}`}>
                <label className="form-label" htmlFor="wa-customer-name">
                  Your Name (Optional)
                </label>
                <input
                  id="wa-customer-name"
                  type="text"
                  className="text-input"
                  placeholder="Enter your name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              {waModalPayload.type === 'product' && (
                <div className="form-field">
                  <label className="form-label" htmlFor="wa-product-qty">
                    Quantity
                  </label>
                  <input
                    id="wa-product-qty"
                    type="number"
                    min="1"
                    max="50"
                    className="text-input"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                  />
                </div>
              )}

              <div className="form-field form-field-full">
                <label className="form-label" htmlFor="wa-customer-note">
                  Your Enquiry Note (Optional)
                </label>
                <textarea
                  id="wa-customer-note"
                  rows="2"
                  className="textarea-input"
                  placeholder="Ask about sizes, stock availability, bulk gifting, or actual price..."
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <span className="form-label">Prepared Message Preview</span>
            <div className="wa-preview-box" id="wa-message-preview" aria-label="Formatted WhatsApp message preview">
              {preparedMessage}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
            <button type="button" id="wa-copy-message-btn" className="btn btn-outline" onClick={handleCopy}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Copied!' : 'Copy Message'}
            </button>

            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="wa-open-chat-link"
                className="btn btn-wa"
                style={{ flex: 1 }}
              >
                <ExternalLink size={15} aria-hidden="true" />
                Open in WhatsApp
              </a>
            ) : (
              <button
                type="button"
                id="wa-disabled-send-btn"
                className="btn btn-wa"
                style={{ flex: 1, opacity: 0.6, cursor: 'not-allowed' }}
                disabled
                title="Add a real WhatsApp number in src/config/storeConfig.js to enable direct chat launch"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Requires Real WhatsApp Number
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
