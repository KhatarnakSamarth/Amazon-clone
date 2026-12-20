import React, { useMemo, useState } from 'react';
import Hero from '../components/Hero';
import BigCard from '../components/BigCard';
import AdBanner from '../components/AdBanner';
import ProductCard from '../components/ProductCard';
import ProductCarouselCard from '../components/ProductCarouselCard';
import QuickViewModal from '../components/QuickViewModal';
import { ALL_PRODUCTS, getDealProducts, getProductById } from '../data/products';
import { BIG_CARD_GROUPS } from '../data/banners';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

const Home = () => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const { recentIds } = useRecentlyViewed();

  const deals = useMemo(() => getDealProducts(), []);
  const topRated = useMemo(
    () => [...ALL_PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8),
    []
  );
  const recentlyViewed = useMemo(
    () => recentIds.map((id) => getProductById(id)).filter(Boolean),
    [recentIds]
  );

  return (
    <div className="bg-gray-200 pb-10">
      <Hero />

      <div className="mx-auto max-w-[1500px] px-3 sm:px-5 lg:px-6 space-y-5 -mt-12 sm:-mt-16 relative z-20">
        {/* 2x2 Category Deal Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BIG_CARD_GROUPS.map((group) => (
            <BigCard
              key={group.id}
              title={group.title}
              ctaLabel={group.ctaLabel}
              ctaLink={group.ctaLink}
              productIds={group.productIds}
            />
          ))}
        </section>

        {/* Promo Banner */}
        <AdBanner variant={0} />

        {/* Today's Deals Carousel */}
        <ProductCarouselCard
          title="Today's Deals"
          ctaLabel="See all deals"
          ctaLink="/search?category=deals"
          products={deals}
          showCountdown
        />

        {/* Featured Product Grid */}
        <section className="rounded-md bg-white p-4 sm:p-5 shadow-sm">
          <h2 className="text-base sm:text-xl font-bold text-[#0f1111] mb-4">
            Recommended for you
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {ALL_PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>

        {/* Second Promo Banner */}
        <AdBanner variant={1} />

        {/* Top Rated Strip */}
        <ProductCarouselCard
          title="Inspired by your browsing history"
          ctaLabel="Explore top rated"
          ctaLink="/search?sort=rating"
          products={topRated}
        />

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <ProductCarouselCard
            title="Recently Viewed Products"
            ctaLabel="View all products"
            ctaLink="/search"
            products={recentlyViewed}
          />
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Home;
