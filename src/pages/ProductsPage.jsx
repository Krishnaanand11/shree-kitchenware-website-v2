import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal, Info, ChevronRight, PackageOpen } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import ProductCard from '../components/ProductCard';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Sort: Featured Order' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export default function ProductsPage() {
  useDocumentMeta(
    'Product Catalogue',
    'Search, filter, and sort 18 sample stainless steel kitchenware products across cookware, pressure cookers, kadai, dinner sets, and storage.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const validCategory = CATEGORIES.some((c) => c.id === urlCategory) ? urlCategory : 'all';

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(validCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setActiveCategory(validCategory);
  }, [validCategory]);

  // Brief shimmer state on initial mount for polished loading UX
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(timer);
  }, []);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSortBy('featured');
    handleCategoryChange('all');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.samplePrice - b.samplePrice;
      if (sortBy === 'price-desc') return b.samplePrice - a.samplePrice;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured);
    });
  }, [activeCategory, searchQuery, sortBy]);

  const activeCategoryName =
    activeCategory === 'all'
      ? 'All Categories'
      : CATEGORIES.find((c) => c.id === activeCategory)?.name || 'All Categories';

  const hasFilters = activeCategory !== 'all' || searchQuery.trim().length > 0 || sortBy !== 'featured';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">Catalogue</span>
          </nav>
          <span className="eyebrow eyebrow-light">Sample Retail Catalogue</span>
          <h1 className="page-hero-title">
            {activeCategory === 'all' ? 'All Kitchenware' : activeCategoryName}
          </h1>
          <p className="page-hero-lead">
            Browse {PRODUCTS.length} sample listings across {CATEGORIES.length} departments. Search
            by name or code, filter by category, sort by sample price, and prepare WhatsApp
            enquiries.
          </p>
        </div>
      </section>

      <div className="notice-strip" role="note">
        <div className="container notice-strip-inner">
          <span className="notice-strip-text">
            <Info size={15} aria-hidden="true" />
            <span>{STORE_CONFIG.priceDisclaimer}</span>
          </span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Search, Category Select & Sort Toolbar */}
          <div className="catalogue-toolbar" role="search" aria-label="Filter product catalogue">
            <div className="search-field">
              <Search size={17} aria-hidden="true" />
              <label htmlFor="catalogue-search" className="sr-only">
                Search products
              </label>
              <input
                id="catalogue-search"
                type="search"
                className="search-input"
                placeholder="Search by product name, category, or code (e.g., kadai, cooker, SK-CW)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  id="catalogue-search-clear"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div>
              <label htmlFor="catalogue-category-select" className="sr-only">
                Filter by category
              </label>
              <select
                id="catalogue-category-select"
                className="select-input"
                value={activeCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <option value="all">All Categories ({PRODUCTS.length})</option>
                {CATEGORIES.map((cat) => {
                  const count = PRODUCTS.filter((p) => p.category === cat.id).length;
                  return (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
              <label htmlFor="catalogue-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalogue-sort"
                className="select-input"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ minWidth: '195px' }}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="category-pills" role="group" aria-label="Category quick filters">
            <button
              type="button"
              id="pill-all"
              className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                id={`pill-${cat.id}`}
                className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          {/* Results Summary Bar */}
          <div className="results-summary" aria-live="polite">
            <span>
              Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} sample
              products
              {activeCategory !== 'all' && ` in ${activeCategoryName}`}
              {searchQuery.trim() && ` matching “${searchQuery.trim()}”`}
            </span>

            {hasFilters && (
              <button
                type="button"
                id="catalogue-reset-btn"
                className="btn btn-outline btn-sm"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Loading Skeleton / Empty State / Product Grid */}
          {isLoading ? (
            <div className="skeleton-grid" aria-busy="true" aria-label="Loading products">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="skeleton-card">
                  <div className="skeleton-img skeleton-shimmer" />
                  <div className="skeleton-lines">
                    <div className="skeleton-line skeleton-shimmer" style={{ width: '38%' }} />
                    <div className="skeleton-line skeleton-shimmer" style={{ width: '82%' }} />
                    <div className="skeleton-line skeleton-shimmer" style={{ width: '65%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state" id="catalogue-empty-state">
              <PackageOpen size={42} aria-hidden="true" />
              <h3>No Matching Products Found</h3>
              <p>
                Try clearing your search term, selecting another category, or browsing our complete
                demonstration catalogue.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Show All {PRODUCTS.length} Products
              </button>
            </div>
          ) : (
            <div className="product-grid" id="catalogue-product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
