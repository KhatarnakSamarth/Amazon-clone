import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Scale,
  ShieldCheck,
  ShoppingCart,
  ThumbsUp,
  Truck,
  Zap,
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { getSeedReviewsForProduct } from '../data/reviews';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import { formatDeliveryDate, formatPrice } from '../utils/formatters';
import StarRating from '../components/StarRating';
import PrimeBadge from '../components/PrimeBadge';
import ProductCarouselCard from '../components/ProductCarouselCard';
import ProductQA from '../components/ProductQA';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => getProductById(id), [id]);
  const related = useMemo(() => getRelatedProducts(product, 6), [product]);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();
  const { showToast } = useToast();
  const { trackProduct } = useRecentlyViewed();

  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });
  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantity, setQuantity] = useState(1);

  const [customReviews, setCustomReviews] = useLocalStorage(
    STORAGE_KEYS.REVIEWS,
    {}
  );
  const [reviewFilter, setReviewFilter] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    author: '',
    rating: 5,
    title: '',
    comment: '',
  });

  useEffect(() => {
    if (!product) return;
    trackProduct(product.id);
    setSelectedImg(0);
    setQuantity(1);
    const defaults = {};
    if (product.variants) {
      Object.entries(product.variants).forEach(([key, options]) => {
        if (options?.length) defaults[key] = options[0];
      });
    }
    setSelectedVariants(defaults);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, trackProduct]);

  const allReviews = useMemo(() => {
    if (!product) return [];
    const seed = getSeedReviewsForProduct(product.id);
    const custom = customReviews[product.id] || [];
    return [...custom, ...seed];
  }, [product, customReviews]);

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 0) return allReviews;
    return allReviews.filter((r) => r.rating === reviewFilter);
  }, [allReviews, reviewFilter]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center bg-gray-100">
        <h1 className="text-2xl font-bold text-[#0f1111]">Product not found</h1>
        <p className="mt-2 text-sm text-gray-600">
          The item you requested is unavailable or has been removed.
        </p>
        <Link
          to="/search"
          className="mt-4 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 text-sm font-medium text-[#0f1111]"
        >
          Browse all products
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariants);
    showToast(`Added ${quantity} item(s) to your cart`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariants);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.title.trim() || !reviewForm.comment.trim()) return;
    const entry = {
      id: `rev-custom-${Date.now()}`,
      author: reviewForm.author.trim() || 'Amazon Customer',
      rating: Number(reviewForm.rating),
      title: reviewForm.title.trim(),
      comment: reviewForm.comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: true,
      helpful: 0,
    };
    setCustomReviews((prev) => ({
      ...prev,
      [product.id]: [entry, ...(prev[product.id] || [])],
    }));
    setReviewForm({ author: '', rating: 5, title: '', comment: '' });
    showToast('Thank you! Your review has been posted.', 'success');
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y, active: true });
  };

  return (
    <div className="bg-white pb-12">
      {/* Breadcrumb */}
      <nav
        className="mx-auto max-w-[1440px] px-4 py-3 text-xs text-gray-500 flex items-center gap-1 flex-wrap"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="hover:text-[#c45500] hover:underline">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/search?category=${product.category}`}
          className="capitalize hover:text-[#c45500] hover:underline"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#0f1111] truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main 3-column grid */}
      <div className="mx-auto max-w-[1440px] px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Image Gallery */}
        <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-3">
          {product.images?.length > 1 && (
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImg(idx)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded border-2 cursor-pointer ${
                    idx === selectedImg
                      ? 'border-[#e77600]'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div
            className="relative flex-1 aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-50 cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomOrigin((z) => ({ ...z, active: false }))}
          >
            <img
              src={product.images?.[selectedImg] || product.images?.[0]}
              alt={product.title}
              style={
                zoomOrigin.active
                  ? {
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: 'scale(1.8)',
                    }
                  : undefined
              }
              className="h-full w-full object-cover transition-transform duration-150"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-4 space-y-4">
          <div>
            <Link
              to={`/search?q=${encodeURIComponent(product.brand)}`}
              className="text-xs font-semibold text-[#007185] hover:text-[#c45500] hover:underline"
            >
              Visit the {product.brand} Store
            </Link>
            <h1 className="mt-1 text-xl sm:text-2xl font-medium text-[#0f1111] leading-snug">
              {product.title}
            </h1>
            <div className="mt-2 flex items-center gap-3 flex-wrap">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="md"
                showValue
              />
              {product.isPrime && <PrimeBadge />}
            </div>
          </div>

          <div className="border-y border-gray-200 py-3">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              {product.discountPercent > 0 && (
                <span className="text-2xl font-light text-[#cc0c39]">
                  -{product.discountPercent}%
                </span>
              )}
              <span className="text-3xl font-bold text-[#0f1111]">
                {formatPrice(product.price)}
              </span>
            </div>
            {product.originalPrice > product.price && (
              <p className="mt-1 text-xs text-gray-500">
                M.R.P.:{' '}
                <span className="line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              </p>
            )}
            <p className="mt-1 text-xs text-gray-600">Inclusive of all taxes</p>
          </div>

          {/* Variants */}
          {product.variants &&
            Object.entries(product.variants).map(([variantKey, options]) => (
              <div key={variantKey}>
                <p className="text-xs font-semibold text-gray-700 capitalize mb-1.5">
                  {variantKey}:{' '}
                  <span className="text-[#0f1111]">
                    {selectedVariants[variantKey]}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setSelectedVariants((prev) => ({
                          ...prev,
                          [variantKey]: opt,
                        }))
                      }
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                        selectedVariants[variantKey] === opt
                          ? 'border-[#e77600] bg-[#fefaf6] ring-1 ring-[#e77600]'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

          {/* Description */}
          <div>
            <h2 className="text-sm font-bold text-[#0f1111] mb-1">
              About this item
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specs Table */}
          {product.specs && (
            <div>
              <h2 className="text-sm font-bold text-[#0f1111] mb-2">
                Technical Specifications
              </h2>
              <div className="overflow-hidden rounded-md border border-gray-200">
                <table className="w-full text-xs">
                  <tbody className="divide-y divide-gray-200">
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr key={k}>
                        <th className="w-2/5 bg-gray-50 px-3 py-2 text-left font-semibold text-gray-700">
                          {k}
                        </th>
                        <td className="px-3 py-2 text-[#0f1111]">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Buy Box */}
        <aside className="lg:col-span-3">
          <div className="sticky top-28 rounded-lg border border-gray-300 p-4 space-y-3 shadow-sm">
            <p className="text-2xl font-bold text-[#0f1111]">
              {formatPrice(product.price)}
            </p>

            <div className="space-y-1.5 text-xs text-gray-700">
              <p className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#007185] shrink-0 mt-0.5" />
                <span>
                  FREE delivery{' '}
                  <strong>{formatDeliveryDate(product.deliveryDays || 2)}</strong>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#007185] shrink-0 mt-0.5" />
                <span>7 days replacement policy &amp; secure transaction</span>
              </p>
            </div>

            <p
              className={`text-sm font-semibold ${
                product.inStock ? 'text-emerald-700' : 'text-red-600'
              }`}
            >
              {product.inStock
                ? product.stockCount <= 5
                  ? `Only ${product.stockCount} left in stock — order soon.`
                  : 'In Stock'
                : 'Currently Unavailable'}
            </p>

            {product.inStock && (
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="pdp-qty" className="font-medium">
                  Quantity:
                </label>
                <select
                  id="pdp-qty"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-[#007185]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 py-2.5 text-sm font-medium text-[#0f1111] transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleBuyNow}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffa41c] hover:bg-[#fa8900] disabled:bg-gray-200 py-2.5 text-sm font-medium text-[#0f1111] transition cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => {
                const { added, limitReached } = toggleCompare(product);
                if (limitReached) showToast('Max 4 products can be compared.', 'error');
                else showToast(added ? 'Added to Compare' : 'Removed from Compare', 'info');
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-xs font-medium cursor-pointer ${
                isInCompare(product.id)
                  ? 'border-[#007185] bg-[#007185] text-white'
                  : 'border-gray-300 text-[#0f1111] hover:bg-gray-50'
              }`}
            >
              <Scale className="w-4 h-4" />
              {isInCompare(product.id) ? 'Added to Compare' : 'Add to Compare'}
            </button>

            <button
              type="button"
              onClick={() => {
                const added = toggleWishlist(product);
                showToast(
                  added ? 'Added to Wish List' : 'Removed from Wish List',
                  'info'
                );
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 hover:bg-gray-50 py-2 text-xs font-medium text-[#0f1111] cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
                }`}
              />
              {wishlisted ? 'Saved in Wish List' : 'Add to Wish List'}
            </button>
          </div>
        </aside>
      </div>

      {/* Customer Reviews */}
      <section className="mx-auto max-w-[1440px] px-4 mt-12 border-t border-gray-200 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xl font-bold text-[#0f1111]">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-2">
              <StarRating rating={product.rating} size="lg" showValue />
              <span className="text-xs text-gray-500">out of 5</span>
            </div>

            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = allReviews.filter((r) => r.rating === star).length;
                const pct = allReviews.length
                  ? Math.round((count / allReviews.length) * 100)
                  : 0;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() =>
                      setReviewFilter((prev) => (prev === star ? 0 : star))
                    }
                    className={`flex w-full items-center gap-2 text-xs hover:underline cursor-pointer ${
                      reviewFilter === star ? 'font-bold text-[#c45500]' : 'text-[#007185]'
                    }`}
                  >
                    <span className="w-10 text-left">{star} star</span>
                    <div className="h-3 flex-1 overflow-hidden rounded bg-gray-200">
                      <div
                        className="h-full bg-[#ffa41c]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right">{pct}%</span>
                  </button>
                );
              })}
            </div>

            {/* Write a Review */}
            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3"
            >
              <h3 className="text-sm font-bold text-[#0f1111]">
                Write a customer review
              </h3>
              <input
                type="text"
                value={reviewForm.author}
                onChange={(e) =>
                  setReviewForm((f) => ({ ...f, author: e.target.value }))
                }
                placeholder="Your name (optional)"
                className="w-full rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#007185]"
              />
              <select
                value={reviewForm.rating}
                onChange={(e) =>
                  setReviewForm((f) => ({ ...f, rating: Number(e.target.value) }))
                }
                className="w-full rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#007185]"
              >
                <option value={5}>5 Stars - Excellent</option>
                <option value={4}>4 Stars - Good</option>
                <option value={3}>3 Stars - Average</option>
                <option value={2}>2 Stars - Fair</option>
                <option value={1}>1 Star - Poor</option>
              </select>
              <input
                type="text"
                required
                value={reviewForm.title}
                onChange={(e) =>
                  setReviewForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Headline for your review"
                className="w-full rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#007185]"
              />
              <textarea
                rows={3}
                required
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm((f) => ({ ...f, comment: e.target.value }))
                }
                placeholder="Share your experience with this product..."
                className="w-full rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#007185]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0f1111]">
                {reviewFilter > 0
                  ? `${reviewFilter}-star reviews (${filteredReviews.length})`
                  : `Top reviews (${allReviews.length})`}
              </h3>
              {reviewFilter > 0 && (
                <button
                  type="button"
                  onClick={() => setReviewFilter(0)}
                  className="text-xs text-[#007185] hover:underline cursor-pointer"
                >
                  Clear filter
                </button>
              )}
            </div>

            {filteredReviews.length === 0 ? (
              <p className="text-sm text-gray-500">
                No reviews match this rating filter yet.
              </p>
            ) : (
              filteredReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="border-b border-gray-200 pb-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-[#0f1111]">
                      {rev.author}
                    </span>
                    {rev.verified && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#c45500]">
                        <Check className="w-3 h-3" /> Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRating rating={rev.rating} />
                    <h4 className="text-sm font-bold text-[#0f1111]">
                      {rev.title}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-500">Reviewed on {rev.date}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {rev.comment}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-gray-500 pt-1">
                    <ThumbsUp className="w-3.5 h-3.5" /> {rev.helpful} people found
                    this helpful
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Customer Q&A */}
      <ProductQA productId={product.id} />

      {/* Related Products */}
      <div className="mx-auto max-w-[1440px] px-4 mt-10">
        <ProductCarouselCard
          title="Related products you might like"
          ctaLabel="View all"
          ctaLink={`/search?category=${product.category}`}
          products={related}
        />
      </div>

      {/* Sticky Mini Buy Bar (mobile/compact quick action) */}
      <div className="sticky bottom-0 z-20 border-t border-gray-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[#0f1111]">
              {product.title}
            </p>
            <p className="text-sm font-bold text-[#0f1111]">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="shrink-0 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 px-4 py-2 text-xs font-semibold text-[#0f1111] cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
