import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import StarRating from './StarRating';
import PrimeBadge from './PrimeBadge';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.title}`}
    >
      <div
        className="relative grid w-full max-w-2xl grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#007185]">
              {product.brand}
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#0f1111] leading-snug">
              {product.title}
            </h2>
            <div className="mt-2">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                showValue
              />
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#0f1111]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.discountPercent > 0 && (
                <span className="text-sm font-semibold text-[#cc0c39]">
                  -{product.discountPercent}%
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center gap-2 text-xs text-gray-600">
              {product.isPrime && <PrimeBadge />}
              <span>FREE delivery {product.deliveryEstimate}</span>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-gray-600 line-clamp-3">
              {product.description}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                addToCart(product, 1);
                showToast('Added to cart!', 'success');
                onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 py-2.5 text-sm font-medium text-[#0f1111] cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-gray-300 py-2 text-sm font-medium text-[#0f1111] hover:bg-gray-50"
            >
              View Full Details
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
