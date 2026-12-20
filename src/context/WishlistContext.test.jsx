import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { WishlistProvider, useWishlist } from './WishlistContext';

const wrapper = ({ children }) => <WishlistProvider>{children}</WishlistProvider>;

describe('WishlistContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('toggles wishlist items and updates count', () => {
    const { result } = renderHook(() => useWishlist(), { wrapper });
    const item = { id: 'w1', title: 'Book', price: 499, images: [] };

    act(() => {
      result.current.toggleWishlist(item);
    });
    expect(result.current.wishlistCount).toBe(1);
    expect(result.current.isInWishlist('w1')).toBe(true);

    act(() => {
      result.current.toggleWishlist(item);
    });
    expect(result.current.wishlistCount).toBe(0);
  });
});
