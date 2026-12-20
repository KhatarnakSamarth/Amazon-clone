import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import StarRating from '../components/StarRating';
import ProductImage from '../components/ProductImage';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  return (
    <div className="bg-gray-100 min-h-[70vh] py-6 px-3 sm:px-6">
      <div className="mx-auto max-w-[1200px] space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#0f1111]">
            Your Wish List ({wishlist.length})
          </h1>
          <Link
            to="/search"
            className="text-sm text-[#007185] hover:underline"
          >
            Continue shopping
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="rounded-lg bg-white p-10 text-center shadow-sm">
            <Heart className="mx-auto w-12 h-12 text-gray-300" />
            <h2 className="mt-3 text-lg font-bold text-[#0f1111]">
              Your Wish List is empty
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Tap the heart icon on any product to save it here.
            </p>
            <Link
              to="/search"
              className="mt-4 inline-block rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
            >
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlist.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-lg bg-white p-4 border border-gray-200 shadow-sm"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="aspect-square overflow-hidden rounded bg-gray-50 mb-3"
                >
                  <ProductImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <p className="text-[11px] font-medium text-gray-500 uppercase">
                  {item.brand}
                </p>
                <Link
                  to={`/product/${item.id}`}
                  className="mt-0.5 text-sm font-medium text-[#0f1111] line-clamp-2 hover:text-[#c45500]"
                >
                  {item.title}
                </Link>
                <div className="mt-1">
                  <StarRating rating={item.rating} />
                </div>
                <p className="mt-2 text-lg font-bold text-[#0f1111]">
                  {formatPrice(item.price)}
                </p>
                <div className="mt-auto pt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(item, 1);
                      removeFromWishlist(item.id);
                      showToast('Moved to Cart!', 'success');
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label="Remove from wishlist"
                    className="rounded-full border border-gray-300 px-3 py-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
