import React, { createContext, useCallback, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CompareContext = createContext(null);
const MAX_COMPARE = 4;

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useLocalStorage('compare_items', []);

  const isInCompare = useCallback(
    (productId) => compareItems.some((item) => item.id === productId),
    [compareItems]
  );

  const toggleCompare = useCallback(
    (product) => {
      if (!product?.id) return { added: false, limitReached: false };
      const exists = compareItems.some((item) => item.id === product.id);
      if (exists) {
        setCompareItems((prev) => prev.filter((item) => item.id !== product.id));
        return { added: false, limitReached: false };
      }
      if (compareItems.length >= MAX_COMPARE) {
        return { added: false, limitReached: true };
      }
      setCompareItems((prev) => [...prev, product]);
      return { added: true, limitReached: false };
    },
    [compareItems, setCompareItems]
  );

  const removeFromCompare = useCallback(
    (productId) => {
      setCompareItems((prev) => prev.filter((item) => item.id !== productId));
    },
    [setCompareItems]
  );

  const clearCompare = useCallback(() => {
    setCompareItems([]);
  }, [setCompareItems]);

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        compareCount: compareItems.length,
        maxCompare: MAX_COMPARE,
        isInCompare,
        toggleCompare,
        removeFromCompare,
        clearCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within a CompareProvider');
  return ctx;
}
