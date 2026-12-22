import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function CategoriesPage() {
  useDocumentMeta(
    'Collections & Categories',
    'Browse all eight stainless steel kitchenware collections at Shree Kitchenware including cookware, pressure cookers, kadai, dinner sets, and storage.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Collections</span>
          </nav>
          <span className="eyebrow eyebrow-light">Explore By Department</span>
          <h1 className="page-hero-title">Kitchenware Collections</h1>
          <p className="page-hero-lead">
            Select any department below to view matching stainless steel cookware, dining pieces,
            serving ware, and everyday kitchen essentials in the catalogue.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="category-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {CATEGORIES.map((category) => {
              const count = PRODUCTS.filter((p) => p.category === category.id).length;
              return (
                <Link
                  key={category.id}
                  to={`/products?category=${category.id}`}
                  className="category-card"
                  id={`collection-card-${category.id}`}
                >
                  <div className="category-media">
                    <img src={category.image} alt={category.name} loading="lazy" />
                  </div>
                  <div className="category-body">
                    <span className="category-hint">
                      {count} Sample {count === 1 ? 'Item' : 'Items'} · {category.itemHint}
                    </span>
                    <h2 className="category-title">{category.name}</h2>
                    <p className="category-desc">{category.description}</p>
                    <span className="category-cta">
                      View Collection
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
