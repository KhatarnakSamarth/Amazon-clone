import { describe, it, expect, beforeEach } from 'vitest';
import {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from '../utils/storage';

describe('storage utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('stores and retrieves JSON values safely', () => {
    expect(setStorageItem('sample', { a: 1 })).toBe(true);
    expect(getStorageItem('sample')).toEqual({ a: 1 });
  });

  it('returns fallback for missing or malformed JSON', () => {
    expect(getStorageItem('missing', 'fallback')).toBe('fallback');
    window.localStorage.setItem('amazon_clone_bad', '{invalid');
    expect(getStorageItem('bad', 'safe')).toBe('safe');
  });

  it('removes stored keys cleanly', () => {
    setStorageItem('temp', 42);
    expect(removeStorageItem('temp')).toBe(true);
    expect(getStorageItem('temp', null)).toBeNull();
  });
});
