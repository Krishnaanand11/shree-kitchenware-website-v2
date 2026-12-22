import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Plus, Minus, ClipboardList, Info } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatINR } from '../utils/whatsapp';

export default function ProductDetailModal() {
  const { selectedProduct, closeProductDetail, addItem, openWhatsAppEnquiry, setIsDrawerOpen } =
    useEnquiry();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeProductDetail();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProduct, closeProductDetail]);

  if (!selectedProduct) return null;

  const handleEnquire = () => {
    const product = selectedProduct;
    closeProductDetail();
    openWhatsAppEnquiry({
      type: 'product',
      product,
      initialQuantity: quantity,
    });
  };

  const handleAddToList = () => {
    addItem(selectedProduct, quantity);
    closeProductDetail();
    setIsDrawerOpen(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeProductDetail();
      }}
    >
      <div className="modal-panel" id="product-detail-modal">
        <button
          type="button"
          id="detail-modal-close"
          className="modal-close"
          onClick={closeProductDetail}
          aria-label="Close product details"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="product-detail-layout">
          <div className="product-detail-media">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
          </div>

          <div className="product-detail-content">
            <span className="eyebrow">{selectedProduct.categoryLabel}</span>
            <h2
              id="detail-modal-title"
              style={{ fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)', color: 'var(--forest)', marginTop: '0.5rem' }}
            >
              {selectedProduct.name}
            </h2>
            <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0.4rem 0 1rem' }}>
              Reference Code: {selectedProduct.sku}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <span style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--forest)' }}>
                {formatINR(selectedProduct.samplePrice)}
              </span>
              <span className="sample-price-pill">Sample Demo Price</span>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                fontSize: '0.78rem',
                color: '#5f4b20',
                backgroundColor: 'var(--gold-wash)',
                border: '1px solid #e3d6b8',
                padding: '0.6rem 0.75rem',
                marginBottom: '1.15rem',
              }}
            >
              <Info size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{STORE_CONFIG.priceDisclaimer}</span>
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '0 0 1rem', lineHeight: 1.68 }}>
              {selectedProduct.description}
            </p>

            <table className="spec-table" aria-label="Product specifications">
              <tbody>
                {selectedProduct.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th>{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--forest)' }}>
                Quantity
              </span>
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span className="qty-value" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.7rem' }}>
              <button type="button" id="detail-whatsapp-btn" className="btn btn-wa btn-full" onClick={handleEnquire}>
                <MessageCircle size={16} aria-hidden="true" />
                Enquire on WhatsApp
              </button>
              <button type="button" id="detail-add-list-btn" className="btn btn-outline btn-full" onClick={handleAddToList}>
                <ClipboardList size={16} aria-hidden="true" />
                Add to Enquiry List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
