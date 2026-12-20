import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('initializes with default value and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', 'init'));
    expect(result.current[0]).toBe('init');

    act(() => {
      result.current[1]('updated');
    });
    expect(result.current[0]).toBe('updated');
    expect(JSON.parse(window.localStorage.getItem('amazon_clone_test_key'))).toBe('updated');
  });
});
