import React from 'react';
import { Copy, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const AVAILABLE_COUPONS = [
  {
    code: 'AMAZON10',
    title: '10% Off Your Order',
    desc: 'Valid on cart subtotal of ₹1,000 or more.',
  },
  {
    code: 'PRIME20',
    title: '20% Off Prime Picks',
    desc: 'Valid on cart subtotal of ₹2,000 or more.',
  },
];

const Coupons = () => {
  const { applyPromoCode } = useCart();
  const { showToast } = useToast();

  const handleCopyAndApply = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    const res = applyPromoCode(code);
    showToast(
      res.success ? `${code} copied & applied!` : `${code} copied! ${res.message}`,
      res.success ? 'success' : 'info'
    );
  };

  return (
    <div className="bg-gray-100 min-h-[70vh] py-8 px-4">
      <div className="mx-auto max-w-[900px] space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-[#0f1111]">
            Coupons &amp; Promo Codes
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Apply verified promo codes directly to your shopping cart.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {AVAILABLE_COUPONS.map((coupon) => (
            <article
              key={coupon.code}
              className="flex flex-col justify-between rounded-lg border-2 border-dashed border-[#007185] bg-white p-5 shadow-sm"
            >
              <div>
                <span className="inline-flex items-center gap-1 rounded bg-[#fefaf6] px-2 py-0.5 text-xs font-bold text-[#c45500]">
                  <Tag className="w-3.5 h-3.5" /> {coupon.code}
                </span>
                <h2 className="mt-2 text-lg font-bold text-[#0f1111]">
                  {coupon.title}
                </h2>
                <p className="mt-1 text-xs text-gray-600">{coupon.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyAndApply(coupon.code)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 text-xs font-semibold text-[#0f1111] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy &amp; Apply
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Coupons;
