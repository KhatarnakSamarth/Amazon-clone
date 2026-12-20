import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CompareProvider, useCompare } from './CompareContext';

const wrapper = ({ children }) => <CompareProvider>{children}</CompareProvider>;

describe('CompareContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('enforces max 4 products and supports clear', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    act(() => {
      for (let i = 1; i <= 5; i += 1) {
        result.current.toggleCompare({ id: `c${i}`, title: `Item ${i}` });
      }
    });
    expect(result.current.compareCount).toBe(4);

    act(() => {
      result.current.clearCompare();
    });
    expect(result.current.compareCount).toBe(0);
  });
});
