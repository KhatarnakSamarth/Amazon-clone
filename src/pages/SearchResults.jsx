import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Scale, SlidersHorizontal, X } from 'lucide-react';
import { ALL_BRANDS, ALL_PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import StarRating from '../components/StarRating';
import PrimeBadge from '../components/PrimeBadge';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { isInCompare, toggleCompare } = useCompare();
  const { showToast } = useToast();

  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const primeOnly = searchParams.get('prime') === 'true';
  const sort = searchParams.get('sort') || 'featured';

  const [maxPrice, setMaxPrice] = useState(80000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'false') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setMaxPrice(80000);
    setMinRating(0);
    setInStockOnly(false);
    setSelectedBrands([]);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = ALL_PRODUCTS.filter((p) => {
      if (category !== 'all') {
        if (category === 'deals' && !p.isDeal) return false;
        if (category !== 'deals' && p.category !== category) return false;
      }
      if (q) {
        const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (primeOnly && !p.isPrime) return false;
      if (inStockOnly && !p.inStock) return false;
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === 'discount')
      list = [...list].sort((a, b) => b.discountPercent - a.discountPercent);

    return list;
  }, [query, category, primeOnly, inStockOnly, maxPrice, minRating, selectedBrands, sort]);

  return (
    <div className="bg-gray-100 min-h-[70vh] pb-12">
      {/* Top Results Bar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#0f1111]" aria-live="polite">
            <strong>{filtered.length}</strong> results
            {query ? (
              <>
                {' '}
                for <span className="font-semibold text-[#c45500]">&ldquo;{query}&rdquo;</span>
              </>
            ) : category !== 'all' ? (
              <>
                {' '}
                in <span className="capitalize font-semibold">{category}</span>
              </>
            ) : null}
          </p>

          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              aria-label="Sort products"
              className="rounded-md border border-gray-300 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-[#0f1111] focus:outline-none focus:ring-2 focus:ring-[#007185]"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
              <option value="discount">Biggest Discount</option>
            </select>

            <div className="hidden sm:flex rounded-md border border-gray-300 overflow-hidden">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 cursor-pointer ${
                  viewMode === 'grid' ? 'bg-gray-200 text-[#0f1111]' : 'bg-white text-gray-500'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 cursor-pointer ${
                  viewMode === 'list' ? 'bg-gray-200 text-[#0f1111]' : 'bg-white text-gray-500'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-5 rounded-lg bg-white p-4 shadow-sm h-fit">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#0f1111]">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </h2>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-[#007185] hover:underline cursor-pointer"
            >
              Clear all
            </button>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700 mb-2">
              Department
            </h3>
            <ul className="space-y-1 text-xs">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => updateParam('category', c.slug)}
                    className={`w-full text-left py-1 px-2 rounded cursor-pointer ${
                      category === c.slug
                        ? 'bg-[#fefaf6] font-bold text-[#c45500]'
                        : 'text-[#0f1111] hover:bg-gray-100'
                    }`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700 mb-2">
              Max Price: <span className="text-[#0f1111]">{formatPrice(maxPrice)}</span>
            </h3>
            <input
              type="range"
              min={500}
              max={80000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#ff9900]"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={primeOnly}
                onChange={(e) =>
                  updateParam('prime', e.target.checked ? 'true' : 'false')
                }
                className="accent-[#007185]"
              />
              <PrimeBadge compact />
              <span>Eligible only</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#007185]"
              />
              <span>In stock only</span>
            </label>
          </div>

          {/* Rating */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700 mb-2">
              Customer Review
            </h3>
            <div className="space-y-1">
              {[4, 3, 2].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setMinRating((prev) => (prev === r ? 0 : r))}
                  className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-xs cursor-pointer ${
                    minRating === r ? 'bg-[#fefaf6] ring-1 ring-[#e77600]' : 'hover:bg-gray-100'
                  }`}
                >
                  <StarRating rating={r} />
                  <span>&amp; Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-700 mb-2">
              Brands
            </h3>
            <div className="max-h-40 overflow-y-auto space-y-1.5 text-xs pr-1">
              {ALL_BRANDS.slice(0, 12).map((brand) => (
                <label key={brand} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="accent-[#007185]"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Grid / List */}
        <div className="lg:col-span-9 space-y-4">
          {/* Active pills */}
          {(query || category !== 'all' || primeOnly || inStockOnly || minRating > 0 || selectedBrands.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {category !== 'all' && (
                <button
                  type="button"
                  onClick={() => updateParam('category', 'all')}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-gray-300 px-3 py-1 text-xs cursor-pointer hover:bg-gray-50"
                >
                  Category: {category} <X className="w-3 h-3" />
                </button>
              )}
              {primeOnly && (
                <button
                  type="button"
                  onClick={() => updateParam('prime', 'false')}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-gray-300 px-3 py-1 text-xs cursor-pointer hover:bg-gray-50"
                >
                  Prime Only <X className="w-3 h-3" />
                </button>
              )}
              {selectedBrands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => toggleBrand(b)}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-gray-300 px-3 py-1 text-xs cursor-pointer hover:bg-gray-50"
                >
                  {b} <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-lg bg-white p-10 text-center shadow-sm">
              <h2 className="text-lg font-bold text-[#0f1111]">
                No matching products found
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Try adjusting your filters or searching with different keywords.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 text-sm font-medium text-[#0f1111] cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col sm:flex-row gap-4 rounded-lg bg-white p-4 shadow-sm border border-gray-200"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="h-40 w-full sm:w-40 shrink-0 overflow-hidden rounded bg-gray-100"
                  >
                    <img
                      src={product.images?.[0]}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium">
                        {product.brand}
                      </p>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-base font-medium text-[#0f1111] hover:text-[#c45500]"
                      >
                        {product.title}
                      </Link>
                      <div className="mt-1">
                        <StarRating
                          rating={product.rating}
                          reviewCount={product.reviewCount}
                        />
                      </div>
                      <p className="mt-2 text-xs text-gray-600 line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-gray-500 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const { added, limitReached } = toggleCompare(product);
                            if (limitReached) showToast('Max 4 products can be compared.', 'error');
                            else showToast(added ? 'Added to Compare' : 'Removed from Compare', 'info');
                          }}
                          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                            isInCompare(product.id)
                              ? 'border-[#007185] bg-[#007185] text-white'
                              : 'border-gray-300 bg-white text-[#0f1111] hover:bg-gray-50'
                          }`}
                        >
                          <Scale className="w-3.5 h-3.5" />
                          {isInCompare(product.id) ? 'Comparing' : 'Compare'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product, 1);
                            showToast('Added to cart!', 'success');
                          }}
                          className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default SearchResults;
