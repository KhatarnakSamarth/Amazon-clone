import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Scale, ShoppingCart, Trash2, X } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatters';
import StarRating from '../components/StarRating';
import PrimeBadge from '../components/PrimeBadge';
import ProductImage from '../components/ProductImage';

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (compareItems.length === 0) {
    return (
      <div className="bg-gray-100 min-h-[65vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <Scale className="w-12 h-12 text-gray-300" />
        <h1 className="mt-3 text-2xl font-bold text-[#0f1111]">
          No products selected to compare
        </h1>
        <p className="mt-2 max-w-md text-sm text-gray-600">
          Add up to 4 products using the Compare icon on any product card to see
          their prices, ratings, and specs side by side.
        </p>
        <Link
          to="/search"
          className="mt-5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
        >
          Browse Catalog
        </Link>
      </div>
    );
  }

  const lowestPrice = Math.min(...compareItems.map((i) => i.price));
  const highestRating = Math.max(...compareItems.map((i) => i.rating));
  const specKeys = Array.from(
    new Set(compareItems.flatMap((i) => Object.keys(i.specs || {})))
  );

  return (
    <div className="bg-gray-100 min-h-[70vh] py-6 px-3 sm:px-6 pb-24">
      <div className="mx-auto max-w-[1400px] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#0f1111]">
              Compare Products ({compareItems.length})
            </h1>
            <p className="text-xs text-gray-600">
              Best price and highest rating are highlighted automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 px-4 py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 align-top">
                <th className="w-44 bg-gray-50 p-4 text-left text-xs font-bold uppercase tracking-wide text-gray-600">
                  Product
                </th>
                {compareItems.map((item) => (
                  <th key={item.id} className="p-4 text-left min-w-[200px] border-l border-gray-200">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => removeFromCompare(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="absolute right-0 top-0 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <Link to={`/product/${item.id}`} className="block pr-6">
                        <ProductImage
                          src={item.images?.[0] || item.image}
                          alt={item.title}
                          className="h-32 w-full rounded bg-gray-50 object-cover mb-3"
                        />
                        <p className="text-[11px] font-medium uppercase text-gray-500">
                          {item.brand}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0f1111] line-clamp-2 hover:text-[#c45500]">
                          {item.title}
                        </p>
                      </Link>
                      <button
                        type="button"
                        disabled={!item.inStock}
                        onClick={() => {
                          addToCart(item, 1);
                          showToast('Added to cart!', 'success');
                        }}
                        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              <tr>
                <th className="bg-gray-50 p-3 text-left font-semibold text-gray-700">
                  Price
                </th>
                {compareItems.map((item) => {
                  const isBest = item.price === lowestPrice;
                  return (
                    <td
                      key={item.id}
                      className={`border-l border-gray-200 p-3 ${
                        isBest ? 'bg-emerald-50 font-bold text-emerald-800' : ''
                      }`}
                    >
                      <span className="text-base font-bold">
                        {formatPrice(item.price)}
                      </span>
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-0.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                          <Check className="w-3 h-3" /> Lowest
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <th className="bg-gray-50 p-3 text-left font-semibold text-gray-700">
                  Rating
                </th>
                {compareItems.map((item) => {
                  const isBest = item.rating === highestRating;
                  return (
                    <td
                      key={item.id}
                      className={`border-l border-gray-200 p-3 ${
                        isBest ? 'bg-amber-50' : ''
                      }`}
                    >
                      <StarRating
                        rating={item.rating}
                        reviewCount={item.reviewCount}
                        showValue
                      />
                    </td>
                  );
                })}
              </tr>

              <tr>
                <th className="bg-gray-50 p-3 text-left font-semibold text-gray-700">
                  Prime Eligible
                </th>
                {compareItems.map((item) => (
                  <td key={item.id} className="border-l border-gray-200 p-3">
                    {item.isPrime ? <PrimeBadge /> : <span className="text-gray-400">Standard</span>}
                  </td>
                ))}
              </tr>

              <tr>
                <th className="bg-gray-50 p-3 text-left font-semibold text-gray-700">
                  Availability
                </th>
                {compareItems.map((item) => (
                  <td key={item.id} className="border-l border-gray-200 p-3">
                    <span
                      className={
                        item.inStock
                          ? 'font-semibold text-emerald-700'
                          : 'font-semibold text-red-600'
                      }
                    >
                      {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                ))}
              </tr>

              {specKeys.map((key) => (
                <tr key={key}>
                  <th className="bg-gray-50 p-3 text-left font-semibold text-gray-700">
                    {key}
                  </th>
                  {compareItems.map((item) => (
                    <td
                      key={item.id}
                      className="border-l border-gray-200 p-3 text-[#0f1111]"
                    >
                      {item.specs?.[key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Compare;
