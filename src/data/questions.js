export const PRODUCT_QUESTIONS = {
  'elec-1': [
    {
      id: 'q-1',
      question: 'Does this support USB-C charging and MagSafe?',
      answer: 'Yes, the updated MagSafe case supports USB-C, MagSafe, Apple Watch chargers, and Qi wireless pads.',
      author: 'TechSupport',
      helpful: 24,
    },
    {
      id: 'q-2',
      question: 'Can I pair these with an Android phone?',
      answer: 'Yes, they work as standard Bluetooth earbuds with ANC and Transparency mode on Android.',
      author: 'Verified Buyer',
      helpful: 11,
    },
  ],
};

export function getSeedQuestionsForProduct(productId) {
  if (PRODUCT_QUESTIONS[productId]) return PRODUCT_QUESTIONS[productId];
  return [
    {
      id: `q-default-${productId}`,
      question: 'Does this product come with a manufacturer warranty?',
      answer: 'Yes, it includes the standard manufacturer warranty and a 7-day replacement guarantee.',
      author: 'Seller',
      helpful: 6,
    },
  ];
}
