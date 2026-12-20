import React, { useMemo, useState } from 'react';
import { Flame, Tag } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/ProductCard';
import DealCountdown from '../components/DealCountdown';
import QuickViewModal from '../components/QuickViewModal';

const DISCOUNT_TIERS = [
  { label: 'All Deals', min: 0 },
  { label: '20% off or more', min: 20 },
  { label: '35% off or more', min: 35 },
  { label: '45% off or more', min: 45 },
];

const Deals = () => {
  const [category, setCategory] = useState('all');
  const [minDiscount, setMinDiscount] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const deals = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      if (!p.isDeal && p.discountPercent < 15) return false;
      if (category !== 'all' && p.category !== category) return false;
      if ((p.discountPercent || 0) < minDiscount) return false;
      return true;
    }).sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
  }, [category, minDiscount]);

  return (
    <div className="bg-gray-100 min-h-[75vh] pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#232f3e] via-[#1b3a4b] to-[#131921] text-white py-8 px-4">
        <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#cc0c39] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" /> Lightning Deals
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold">
              Today&apos;s Deals &amp; Offers
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-gray-200">
              Limited-time discounts across electronics, gaming, fashion, home &amp; books.
            </p>
          </div>
          <DealCountdown />
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-3 flex flex-wrap items-center gap-2">
          {CATEGORIES.filter((c) => c.id !== 'deals').map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                category === cat.id
                  ? 'bg-[#131921] text-white'
                  : 'bg-gray-100 text-[#0f1111] hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
        <div className="mx-auto max-w-[1440px] px-4 pb-3 flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-[#c45500]" />
          {DISCOUNT_TIERS.map((tier) => (
            <button
              key={tier.min}
              type="button"
              onClick={() => setMinDiscount(tier.min)}
              className={`rounded border px-2.5 py-1 text-xs cursor-pointer ${
                minDiscount === tier.min
                  ? 'border-[#e77600] bg-[#fefaf6] font-bold text-[#c45500]'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {/* Deals Grid */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6">
        <p className="mb-4 text-xs text-gray-600" aria-live="polite">
          Showing <strong>{deals.length}</strong> active deals
        </p>
        {deals.length === 0 ? (
          <div className="rounded-lg bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[#0f1111]">
              No deals match this filter
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setMinDiscount(0);
              }}
              className="mt-4 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 text-xs font-medium text-[#0f1111] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {deals.map((product) => {
              const claimed = Math.min(
                95,
                Math.max(22, (product.discountPercent || 20) * 2)
              );
              return (
                <div key={product.id} className="flex flex-col gap-1.5">
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                  <div className="px-1">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full bg-[#cc0c39]"
                        style={{ width: `${claimed}%` }}
                      />
                    </div>
                    <p className="mt-0.5 text-[10px] font-semibold text-[#cc0c39]">
                      {claimed}% claimed
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Deals;
