import React from 'react';
import { Link } from 'react-router-dom';
import { getProductById } from '../data/products';

const BigCard = ({ title, ctaLabel = 'See more', ctaLink = '/search', productIds = [] }) => {
  const items = productIds
    .map((id) => getProductById(id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <article className="flex flex-col justify-between bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition rounded-md">
      <h2 className="text-base sm:text-lg font-bold text-[#0f1111] mb-3">
        {title}
      </h2>

      <div className="grid grid-cols-2 gap-3 flex-1">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="group flex flex-col gap-1"
          >
            <div className="aspect-square overflow-hidden rounded bg-gray-100">
              <img
                src={item.images?.[0]}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-[11px] sm:text-xs text-[#0f1111] line-clamp-1 group-hover:text-[#c45500]">
              {item.brand}
            </p>
          </Link>
        ))}
      </div>

      <Link
        to={ctaLink}
        className="mt-4 inline-block text-xs font-medium text-[#007185] hover:text-[#c45500] hover:underline"
      >
        {ctaLabel}
      </Link>
    </article>
  );
};

export default BigCard;
