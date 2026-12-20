import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Scale, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import StarRating from './StarRating';
import PrimeBadge from './PrimeBadge';
import ProductImage from './ProductImage';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();
  const { showToast } = useToast();

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added "${product.title.slice(0, 32)}..." to cart`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast(added ? 'Saved to Wish List' : 'Removed from Wish List', 'info');
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const { added, limitReached } = toggleCompare(product);
    if (limitReached) {
      showToast('You can compare up to 4 products at a time.', 'error');
    } else {
      showToast(added ? 'Added to Compare' : 'Removed from Compare', 'info');
    }
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white p-3 transition hover:shadow-md">
      {/* Wishlist & Quick View overlays */}
      <div className="absolute right-2 top-2 z-10 flex flex-col gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wish list' : 'Add to wish list'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow border border-gray-200 hover:bg-gray-50 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
        <button
          type="button"
          onClick={handleCompare}
          aria-label={compared ? 'Remove from compare' : 'Add to compare'}
          className={`flex h-8 w-8 items-center justify-center rounded-full shadow border cursor-pointer ${
            compared
              ? 'bg-[#007185] border-[#007185] text-white'
              : 'bg-white/95 border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Scale className="w-4 h-4" />
        </button>
        {onQuickView && (
          <button
            type="button"
            onClick={handleQuickView}
            aria-label="Quick view product"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow border border-gray-200 hover:bg-gray-50 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>

      {/* Discount badge */}
      {product.discountPercent > 0 && (
        <span className="absolute left-2 top-2 z-10 rounded bg-[#cc0c39] px-1.5 py-0.5 text-[10px] font-bold text-white">
          -{product.discountPercent}%
        </span>
      )}

      <Link
        to={`/product/${product.id}`}
        className="flex flex-1 flex-col"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded bg-gray-50 mb-3">
          <ProductImage
            src={product.images?.[0]}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
          {product.brand}
        </p>

        <h3 className="mt-0.5 text-sm font-medium text-[#0f1111] line-clamp-2 group-hover:text-[#c45500] leading-snug">
          {product.title}
        </h3>

        <div className="mt-1.5">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#0f1111]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-gray-600">
          {product.isPrime && <PrimeBadge compact />}
          <span className="truncate">Delivery {product.deliveryEstimate}</span>
        </div>
      </Link>

      <button
        type="button"
        disabled={!product.inStock}
        onClick={handleAdd}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 disabled:text-gray-500 py-1.5 text-xs font-medium text-[#0f1111] transition cursor-pointer disabled:cursor-not-allowed"
      >
        <ShoppingCart className="w-3.5 h-3.5" />
        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </article>
  );
};

export default ProductCard;
