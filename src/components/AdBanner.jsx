import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import { PROMO_BANNERS } from '../data/banners';

const AdBanner = ({ variant = 0 }) => {
  const banner = PROMO_BANNERS[variant % PROMO_BANNERS.length];

  return (
    <Link
      to={banner.link}
      className={`group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg bg-gradient-to-r ${banner.bgClass} px-6 py-5 sm:px-8 sm:py-6 text-white shadow-sm hover:shadow-md transition`}
    >
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ff9900] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#131921]">
          <Tag className="w-3 h-3" />
          {banner.badge}
        </span>
        <h3 className="mt-2 text-lg sm:text-2xl font-bold">{banner.title}</h3>
        <p className="mt-1 text-xs sm:text-sm text-gray-200">
          {banner.subtitle}
        </p>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#131921] group-hover:bg-[#ffd814] transition">
        {banner.cta}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
};

export default AdBanner;
