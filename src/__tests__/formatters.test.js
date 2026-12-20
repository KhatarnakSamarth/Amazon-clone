import { describe, it, expect } from 'vitest';
import {
  formatPrice,
  formatCount,
  calculateDiscount,
  maskCardNumber,
  generateOrderId,
} from '../utils/formatters';

describe('formatters', () => {
  it('formats INR prices correctly', () => {
    expect(formatPrice(0)).toBe('₹0');
    expect(formatPrice(1499)).toBe('₹1,499');
    expect(formatPrice(NaN)).toBe('₹0');
  });

  it('formats counts with Indian grouping', () => {
    expect(formatCount(12453)).toBe('12,453');
    expect(formatCount(null)).toBe('0');
  });

  it('calculates discount percentages', () => {
    expect(calculateDiscount(1000, 750)).toBe(25);
    expect(calculateDiscount(500, 600)).toBe(0);
    expect(calculateDiscount(0, 100)).toBe(0);
  });

  it('masks card numbers leaving last 4 digits', () => {
    expect(maskCardNumber('4242 4242 4242 1234')).toBe('•••• •••• •••• 1234');
    expect(maskCardNumber('12')).toBe('••••');
  });

  it('generates realistic order IDs', () => {
    expect(generateOrderId()).toMatch(/^\d{3}-\d{7}-\d{7}$/);
  });
});
