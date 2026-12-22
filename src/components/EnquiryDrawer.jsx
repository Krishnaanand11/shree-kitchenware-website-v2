import React, { useEffect } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, ClipboardList } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { formatINR } from '../utils/whatsapp';

export default function EnquiryDrawer() {
  const {
    items,
    sampleSubtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeItem,
    clearItems,
    openWhatsAppEnquiry,
  } = useEnquiry();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!isDrawerOpen) return null;

  const handleEnquireAll = () => {
    setIsDrawerOpen(false);
    openWhatsAppEnquiry({
      type: 'basket',
      title: `Enquiry for ${items.length} Selected Item${items.length > 1 ? 's' : ''}`,
      items,
    });
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsDrawerOpen(false);
      }}
    >
      <aside className="drawer-panel" id="enquiry-drawer">
        <div className="drawer-header">
          <div>
            <h2 id="enquiry-drawer-title" style={{ fontSize: '1.55rem', color: 'var(--forest)' }}>
              Shopping Enquiry List
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              No payment required — prepare items for WhatsApp enquiry.
            </p>
          </div>
          <button
            type="button"
            id="enquiry-drawer-close"
            className="modal-close"
            style={{ position: 'static' }}
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close enquiry list"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
              <ClipboardList size={38} style={{ color: 'var(--silver)', margin: '0 auto 0.85rem' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', color: 'var(--forest)', marginBottom: '0.4rem' }}>
                Your Enquiry List is Empty
              </h3>
              <p style={{ fontSize: '0.88rem', margin: 0 }}>
                Browse the catalogue and add items you would like to ask about regarding current
                prices, sizes, or stock availability.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="drawer-item">
                <img src={item.image} alt={item.name} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--forest)', lineHeight: 1.2 }}>
                      {item.name}
                    </strong>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', padding: '2px', height: 'fit-content' }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>

                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {formatINR(item.samplePrice)} each (sample)
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                    <div className="qty-control">
                      <button
                        type="button"
                        className="qty-btn"
                        style={{ width: 28, height: 28 }}
                        aria-label={`Decrease quantity for ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="qty-value" style={{ minWidth: 28, fontSize: '0.82rem' }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty-btn"
                        style={{ width: 28, height: 28 }}
                        aria-label={`Increase quantity for ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--forest)' }}>
                      {formatINR(item.samplePrice * item.quantity)}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Reference Sample Total
              </span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--forest)' }}>{formatINR(sampleSubtotal)}</strong>
            </div>
            <p style={{ fontSize: '0.74rem', color: '#6b5629', margin: '0 0 1rem' }}>
              Sample prices only — this is an enquiry list, not an online checkout or payment order.
            </p>
            <div style={{ display: 'grid', gap: '0.55rem' }}>
              <button
                type="button"
                id="drawer-prepare-wa-btn"
                className="btn btn-wa btn-full"
                onClick={handleEnquireAll}
              >
                <MessageCircle size={15} aria-hidden="true" />
                Prepare Combined WhatsApp Enquiry
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm btn-full"
                onClick={clearItems}
              >
                Clear Enquiry List
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
