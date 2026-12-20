export const HERO_SLIDES = [
  {
    id: 'slide-1',
    title: 'Great Tech Festival',
    subtitle: 'Up to 40% off headphones, smartwatches & laptops',
    cta: 'Shop Electronics',
    link: '/search?category=electronics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&q=80',
    accent: 'from-[#131921]/85 via-[#131921]/50 to-transparent',
  },
  {
    id: 'slide-2',
    title: 'Level Up Your Setup',
    subtitle: 'Mechanical keyboards, gaming mice & QHD monitors',
    cta: 'Explore Gaming',
    link: '/search?category=gaming',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&q=80',
    accent: 'from-[#0f172a]/90 via-[#0f172a]/50 to-transparent',
  },
  {
    id: 'slide-3',
    title: 'Upgrade Your Home & Kitchen',
    subtitle: 'Air fryers, espresso machines & modern essentials',
    cta: 'Shop Home',
    link: '/search?category=home',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1600&q=80',
    accent: 'from-[#232f3e]/85 via-[#232f3e]/45 to-transparent',
  },
  {
    id: 'slide-4',
    title: 'Style That Moves With You',
    subtitle: 'Up to 50% off Levi’s, Nike, Fossil & Ray-Ban',
    cta: 'Browse Fashion',
    link: '/search?category=fashion',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80',
    accent: 'from-[#1f2937]/85 via-[#1f2937]/45 to-transparent',
  },
];

export const PROMO_BANNERS = [
  {
    id: 'promo-1',
    badge: 'LIMITED TIME OFFER',
    title: 'Extra 10% off with code AMAZON10',
    subtitle: 'Valid on electronics, gaming gear, and home appliances over ₹1,000.',
    cta: "Shop Today's Deals",
    link: '/search?category=deals',
    bgClass: 'from-[#232f3e] via-[#1b3a4b] to-[#0f172a]',
  },
  {
    id: 'promo-2',
    badge: 'PRIME EXCLUSIVE',
    title: 'Free 1-Day Delivery & 20% Off Select Picks',
    subtitle: 'Apply code PRIME20 at checkout on eligible Prime products.',
    cta: 'Explore Prime Deals',
    link: '/search?prime=true',
    bgClass: 'from-[#007185] via-[#005f73] to-[#131921]',
  },
];

export const BIG_CARD_GROUPS = [
  {
    id: 'group-elec',
    title: 'Top Electronics Deals',
    ctaLabel: 'See all electronics',
    ctaLink: '/search?category=electronics',
    productIds: ['elec-1', 'elec-2', 'elec-3', 'elec-6'],
  },
  {
    id: 'group-gaming',
    title: 'Pro Gaming Gear',
    ctaLabel: 'Shop gaming',
    ctaLink: '/search?category=gaming',
    productIds: ['game-1', 'game-2', 'game-3', 'game-5'],
  },
  {
    id: 'group-fashion',
    title: 'Everyday Fashion Picks',
    ctaLabel: 'Explore fashion',
    ctaLink: '/search?category=fashion',
    productIds: ['fash-1', 'fash-2', 'fash-3', 'fash-4'],
  },
  {
    id: 'group-home',
    title: 'Refresh Your Home',
    ctaLabel: 'See home & kitchen',
    ctaLink: '/search?category=home',
    productIds: ['home-1', 'home-2', 'home-3', 'home-4'],
  },
];
