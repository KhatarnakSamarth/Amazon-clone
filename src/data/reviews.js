export const INITIAL_REVIEWS = {
  'elec-1': [
    {
      id: 'rev-101',
      author: 'Aarav Sharma',
      rating: 5,
      title: 'Best noise cancellation in this form factor',
      comment:
        'The H2 chip makes a massive difference on metro commutes. Transparency mode sounds completely natural and battery easily lasts my whole workday.',
      date: '2026-11-12',
      verified: true,
      helpful: 42,
    },
    {
      id: 'rev-102',
      author: 'Priya Nair',
      rating: 4,
      title: 'Great sound, wish ear tips were slightly softer',
      comment:
        'Spatial audio with movies is incredible. Took a day to find the right ear tip size, otherwise flawless.',
      date: '2026-10-28',
      verified: true,
      helpful: 19,
    },
    {
      id: 'rev-103',
      author: 'Rohan Mehta',
      rating: 5,
      title: 'Seamless Apple ecosystem switching',
      comment:
        'Switches instantaneously between my MacBook and iPhone. USB-C case means one less cable to carry.',
      date: '2026-10-05',
      verified: true,
      helpful: 11,
    },
  ],
  'elec-3': [
    {
      id: 'rev-201',
      author: 'Sneha Kulkarni',
      rating: 5,
      title: 'Unmatched comfort for long flights',
      comment:
        'Wore these on an 8-hour flight and barely noticed they were on. Engine noise disappeared completely.',
      date: '2026-11-19',
      verified: true,
      helpful: 31,
    },
    {
      id: 'rev-202',
      author: 'Vikram Patel',
      rating: 4,
      title: 'Incredible audio, case is a bit bulky',
      comment:
        'Call quality is miles ahead of the XM4. Only minor gripe is that the headphones do not fold flat like the previous model.',
      date: '2026-09-22',
      verified: true,
      helpful: 15,
    },
  ],
  'book-1': [
    {
      id: 'rev-301',
      author: 'Ananya Verma',
      rating: 5,
      title: 'Life-changing framework for consistency',
      comment:
        'Actionable, clear, and zero fluff. The habit stacking concept alone transformed my morning routine.',
      date: '2026-11-02',
      verified: true,
      helpful: 88,
    },
  ],
};

export function getSeedReviewsForProduct(productId) {
  if (INITIAL_REVIEWS[productId]) return INITIAL_REVIEWS[productId];
  return [
    {
      id: `rev-default-${productId}-1`,
      author: 'Verified Buyer',
      rating: 5,
      title: 'Exceeded my expectations',
      comment:
        'Fast delivery, great packaging, and build quality feels genuinely premium for the price point.',
      date: '2026-11-10',
      verified: true,
      helpful: 12,
    },
    {
      id: `rev-default-${productId}-2`,
      author: 'Karan Joshi',
      rating: 4,
      title: 'Solid value for money',
      comment:
        'Does everything advertised. Delivery arrived right on time with Prime.',
      date: '2026-10-18',
      verified: true,
      helpful: 5,
    },
  ];
}
