import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

const MAX_RECENT = 10;

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useLocalStorage(
    STORAGE_KEYS.RECENTLY_VIEWED,
    []
  );

  const trackProduct = useCallback(
    (productId) => {
      if (!productId) return;
      setRecentIds((prev) => {
        const filtered = prev.filter((id) => id !== productId);
        return [productId, ...filtered].slice(0, MAX_RECENT);
      });
    },
    [setRecentIds]
  );

  const clearRecent = useCallback(() => setRecentIds([]), [setRecentIds]);

  return { recentIds, trackProduct, clearRecent };
}
