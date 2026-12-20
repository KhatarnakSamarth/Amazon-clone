import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRecentlyViewed } from './useRecentlyViewed';

describe('useRecentlyViewed', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('tracks products without duplicates and clears history', () => {
    const { result } = renderHook(() => useRecentlyViewed());

    act(() => {
      result.current.trackProduct('p1');
      result.current.trackProduct('p2');
      result.current.trackProduct('p1');
    });
    expect(result.current.recentIds).toEqual(['p1', 'p2']);

    act(() => {
      result.current.clearRecent();
    });
    expect(result.current.recentIds).toEqual([]);
  });
});
