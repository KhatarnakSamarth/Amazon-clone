import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;
const sampleProduct = {
  id: 'p1',
  title: 'Test Headphones',
  brand: 'Sony',
  price: 2000,
  originalPrice: 3000,
  isPrime: true,
  inStock: true,
  images: ['img.jpg'],
};

describe('CartContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('adds items, applies promo code, and computes gift wrap fee', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(sampleProduct, 1);
    });
    expect(result.current.summary.subtotal).toBe(2000);

    act(() => {
      const res = result.current.applyPromoCode('AMAZON10');
      expect(res.success).toBe(true);
      result.current.setGiftWrap(true);
    });

    expect(result.current.summary.discount).toBe(200);
    expect(result.current.summary.giftWrapFee).toBe(40);
    expect(result.current.summary.total).toBe(1840);
  });
});
