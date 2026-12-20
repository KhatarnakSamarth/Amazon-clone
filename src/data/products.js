import { ELECTRONICS_AND_GAMING_PRODUCTS } from './electronicsAndGaming';
import { FASHION_HOME_BOOKS_PRODUCTS } from './fashionHomeBooks';

export const ALL_PRODUCTS = [
  ...ELECTRONICS_AND_GAMING_PRODUCTS,
  ...FASHION_HOME_BOOKS_PRODUCTS,
];

export const getProductById = (id) =>
  ALL_PRODUCTS.find((p) => String(p.id) === String(id)) || null;

export const getProductsByCategory = (category) => {
  if (!category || category === 'all') return ALL_PRODUCTS;
  if (category === 'deals') return ALL_PRODUCTS.filter((p) => p.isDeal);
  return ALL_PRODUCTS.filter((p) => p.category === category);
};

export const getDealProducts = () => ALL_PRODUCTS.filter((p) => p.isDeal);

export const getRelatedProducts = (product, limit = 6) => {
  if (!product) return ALL_PRODUCTS.slice(0, limit);
  return ALL_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, limit);
};

export const ALL_BRANDS = Array.from(
  new Set(ALL_PRODUCTS.map((p) => p.brand))
).sort();
