import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '../utils/formatters';
import DealCountdown from './DealCountdown';

const ProductCarouselCard = ({
  title,
  ctaLabel = 'See all deals',
  ctaLink = '/search?category=deals',
  products = [],
  showCountdown = false,
}) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -420 : 420,
      behavior: 'smooth',
    });
  };

  if (!products.length) return null;

  return (
    <section className="relative rounded-md bg-white p-4 sm:p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-base sm:text-xl font-bold text-[#0f1111]">
            {title}
          </h2>
          {showCountdown && <DealCountdown />}
        </div>
        <Link
          to={ctaLink}
          className="text-xs sm:text-sm font-medium text-[#007185] hover:text-[#c45500] hover:underline"
        >
          {ctaLabel}
        </Link>
      </div>

      <div className="relative group">
        <button
          type="button"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 h-20 w-10 items-center justify-center rounded-r-md border border-gray-200 bg-white/95 shadow-md opacity-0 group-hover:opacity-100 hover:bg-gray-50 transition cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 text-[#0f1111]" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
        >
          {products.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="snap-start shrink-0 w-40 sm:w-48 rounded-md border border-transparent hover:border-gray-200 p-2 transition group/item"
            >
              <div className="aspect-square overflow-hidden rounded bg-gray-50 mb-2">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                {item.discountPercent > 0 && (
                  <span className="rounded bg-[#cc0c39] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {item.discountPercent}% off
                  </span>
                )}
                {item.isDeal && (
                  <span className="text-[10px] font-bold text-[#cc0c39]">
                    Limited deal
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-[#0f1111] line-clamp-1 group-hover/item:text-[#c45500]">
                {item.title}
              </p>
              <p className="text-sm font-bold text-[#0f1111] mt-0.5">
                {formatPrice(item.price)}
              </p>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 h-20 w-10 items-center justify-center rounded-l-md border border-gray-200 bg-white/95 shadow-md opacity-0 group-hover:opacity-100 hover:bg-gray-50 transition cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 text-[#0f1111]" />
        </button>
      </div>
    </section>
  );
};

export default ProductCarouselCard;
