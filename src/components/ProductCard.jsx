import React from 'react';
import { Eye, MessageCircle, Plus, Check } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { formatINR } from '../utils/whatsapp';

export default function ProductCard({ product }) {
  const { items, addItem, openProductDetail, openWhatsAppEnquiry } = useEnquiry();
  const isInList = items.some((item) => item.id === product.id);

  const handleEnquire = () => {
    openWhatsAppEnquiry({
      type: 'product',
      product,
      initialQuantity: 1,
    });
  };

  return (
    <article className="product-card" id={`product-card-${product.id}`}>
      <div
        className="product-media"
        onClick={() => openProductDetail(product)}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${product.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProductDetail(product);
          }
        }}
      >
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        <span className="product-category-tag">{product.categoryLabel}</span>
        {product.featured && <span className="product-featured-tag">Featured</span>}
      </div>

      <div className="product-body">
        <div className="product-sku">Ref: {product.sku}</div>
        <h3
          className="product-title"
          onClick={() => openProductDetail(product)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openProductDetail(product);
            }
          }}
        >
          {product.name}
        </h3>
        <p className="product-desc">{product.shortDescription}</p>

        <div className="product-price-block">
          <span className="product-price">{formatINR(product.samplePrice)}</span>
          <span className="sample-price-pill" title="Sample demonstration price — replace with actual store price">
            Sample Price
          </span>
        </div>

        <div className="product-actions">
          <button
            type="button"
            id={`btn-view-${product.id}`}
            className="btn btn-outline btn-sm"
            onClick={() => openProductDetail(product)}
          >
            <Eye size={14} aria-hidden="true" />
            View Details
          </button>
          <button
            type="button"
            id={`btn-wa-${product.id}`}
            className="btn btn-wa btn-sm"
            onClick={handleEnquire}
          >
            <MessageCircle size={14} aria-hidden="true" />
            Enquire
          </button>
        </div>

        <div className="product-actions-secondary">
          <button
            type="button"
            id={`btn-add-enquiry-${product.id}`}
            className={`btn-ghost-add ${isInList ? 'in-list' : ''}`}
            onClick={() => addItem(product, 1)}
          >
            {isInList ? (
              <>
                <Check size={13} aria-hidden="true" />
                In Enquiry List — Add More
              </>
            ) : (
              <>
                <Plus size={13} aria-hidden="true" />
                Add to Enquiry List
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
