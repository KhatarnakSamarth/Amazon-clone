import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import PrimeBadge from '../components/PrimeBadge';
import ProductImage from '../components/ProductImage';

const Cart = () => {
  const navigate = useNavigate();
  const {
    items,
    savedForLater,
    appliedPromo,
    giftWrap,
    giftMessage,
    setGiftWrap,
    setGiftMessage,
    summary,
    removeFromCart,
    updateQuantity,
    toggleItemSelected,
    saveForLater,
    moveToCart,
    removeSaved,
    applyPromoCode,
    removePromoCode,
  } = useCart();
  const { showToast } = useToast();

  const [promoInput, setPromoInput] = useState('');

  const handlePromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    showToast(res.message, res.success ? 'success' : 'error');
    if (res.success) setPromoInput('');
  };

  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / summary.freeShippingThreshold) * 100)
  );

  return (
    <div className="bg-gray-100 min-h-[70vh] py-6 px-3 sm:px-6">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Cart Items */}
        <div className="lg:col-span-9 space-y-5">
          <div className="rounded-md bg-white p-5 shadow-sm">
            <div className="flex items-end justify-between border-b border-gray-200 pb-3">
              <h1 className="text-2xl font-medium text-[#0f1111]">
                Shopping Cart
              </h1>
              <span className="hidden sm:inline text-xs text-gray-500">
                Price
              </span>
            </div>

            {items.length === 0 ? (
              <div className="py-12 text-center">
                <ShoppingBag className="mx-auto w-12 h-12 text-gray-300" />
                <h2 className="mt-3 text-lg font-bold text-[#0f1111]">
                  Your Amazon Cart is empty
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Discover deals and add items to get started.
                </p>
                <Link
                  to="/search"
                  className="mt-4 inline-block rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
                >
                  Shop Today&apos;s Deals
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex flex-col sm:flex-row gap-4 py-4"
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => toggleItemSelected(item.cartKey)}
                        aria-label={`Select ${item.title}`}
                        className="mt-2 h-4 w-4 accent-[#007185] cursor-pointer"
                      />
                      <Link
                        to={`/product/${item.id}`}
                        className="h-28 w-28 shrink-0 overflow-hidden rounded bg-gray-50 border border-gray-200"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                        <div>
                          <Link
                            to={`/product/${item.id}`}
                            className="text-sm sm:text-base font-medium text-[#0f1111] hover:text-[#c45500] line-clamp-2"
                          >
                            {item.title}
                          </Link>
                          <p className="mt-0.5 text-xs text-emerald-700 font-medium">
                            {item.inStock ? 'In Stock' : 'Out of Stock'}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            {item.isPrime && <PrimeBadge compact />}
                            <span className="text-xs text-gray-500">
                              Delivery {item.deliveryEstimate}
                            </span>
                          </div>
                          {item.selectedVariants &&
                            Object.keys(item.selectedVariants).length > 0 && (
                              <p className="mt-1 text-xs text-gray-500 capitalize">
                                {Object.entries(item.selectedVariants)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(' · ')}
                              </p>
                            )}
                        </div>
                        <p className="text-base sm:text-lg font-bold text-[#0f1111] shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <select
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.cartKey, Number(e.target.value))
                          }
                          aria-label="Quantity"
                          className="rounded-md border border-gray-300 bg-gray-100 px-2.5 py-1 font-medium text-[#0f1111] cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <option key={n} value={n}>
                              Qty: {n}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          className="inline-flex items-center gap-1 text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            saveForLater(item.cartKey);
                            showToast('Moved to Saved for Later', 'info');
                          }}
                          className="text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer"
                        >
                          Save for later
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="border-t border-gray-200 pt-3 text-right text-base sm:text-lg">
                Subtotal ({summary.selectedCount} items):{' '}
                <strong className="text-[#0f1111]">
                  {formatPrice(summary.subtotal)}
                </strong>
              </div>
            )}
          </div>

          {/* Saved for Later */}
          {savedForLater.length > 0 && (
            <div className="rounded-md bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#0f1111] mb-3">
                Saved for later ({savedForLater.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {savedForLater.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex flex-col rounded-md border border-gray-200 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-32 w-full rounded object-cover bg-gray-50 mb-2"
                    />
                    <p className="text-xs font-medium text-[#0f1111] line-clamp-2">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-auto pt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          moveToCart(item.cartKey);
                          showToast('Moved back to Cart', 'success');
                        }}
                        className="flex-1 rounded-full border border-gray-300 py-1 text-xs font-medium hover:bg-gray-50 cursor-pointer"
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSaved(item.cartKey)}
                        className="px-2 text-xs text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="rounded-md bg-white p-5 shadow-sm space-y-4">
            {/* Free shipping bar */}
            <div className="space-y-1.5">
              {summary.freeShippingRemaining === 0 && summary.subtotal > 0 ? (
                <p className="flex items-start gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  Your order qualifies for FREE Delivery!
                </p>
              ) : (
                <p className="flex items-start gap-1.5 text-xs text-gray-600">
                  <Truck className="w-4 h-4 shrink-0 mt-0.5 text-[#007185]" />
                  Add{' '}
                  <strong>{formatPrice(summary.freeShippingRemaining)}</strong>{' '}
                  more for FREE Delivery.
                </p>
              )}
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full bg-emerald-600 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Gift Wrap Option */}
            <div className="border-t border-gray-200 pt-3 space-y-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-[#0f1111]">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-[#007185]"
                />
                Add gift wrap (+₹40)
              </label>
              {giftWrap && (
                <input
                  type="text"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Optional gift message..."
                  className="w-full rounded border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#007185]"
                />
              )}
            </div>

            <div className="space-y-1.5 border-t border-gray-200 pt-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>{formatPrice(summary.subtotal)}</span>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo ({appliedPromo?.code})</span>
                  <span>-{formatPrice(summary.discount)}</span>
                </div>
              )}
              {summary.giftWrapFee > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>Gift Wrap</span>
                  <span>{formatPrice(summary.giftWrapFee)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span>
                  {summary.shipping === 0
                    ? 'FREE'
                    : formatPrice(summary.shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-[#0f1111]">
                <span>Order Total</span>
                <span>{formatPrice(summary.total)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={summary.selectedCount === 0}
              onClick={() => navigate('/checkout')}
              className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 disabled:text-gray-500 py-2.5 text-sm font-medium text-[#0f1111] transition cursor-pointer disabled:cursor-not-allowed"
            >
              Proceed to Buy ({summary.selectedCount} items)
            </button>

            {/* Promo Code */}
            <form
              onSubmit={handlePromo}
              className="border-t border-gray-200 pt-3 space-y-2"
            >
              <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                <Tag className="w-3.5 h-3.5" />
                Have a promo code?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="AMAZON10 / PRIME20"
                  className="flex-1 min-w-0 rounded border border-gray-300 px-2.5 py-1.5 text-xs uppercase focus:outline-none focus:border-[#007185]"
                />
                <button
                  type="submit"
                  className="rounded border border-gray-300 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 text-xs font-medium cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-[11px] text-red-600 hover:underline cursor-pointer"
                >
                  Remove {appliedPromo.code}
                </button>
              )}
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
