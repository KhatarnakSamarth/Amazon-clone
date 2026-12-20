import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

const CartContext = createContext(null);

const PROMO_CODES = {
  AMAZON10: { code: 'AMAZON10', discountRate: 0.1, minSubtotal: 1000, label: '10% off orders over ₹1,000' },
  PRIME20: { code: 'PRIME20', discountRate: 0.2, minSubtotal: 2000, label: '20% off Prime picks over ₹2,000' },
};

const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 49;
const TAX_RATE = 0.18;
const GIFT_WRAP_FEE = 40;

export const CartProvider = ({ children }) => {
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.CART, []);
  const [savedForLater, setSavedForLater] = useLocalStorage(
    STORAGE_KEYS.SAVED_FOR_LATER,
    []
  );
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');

  const addToCart = useCallback(
    (product, quantity = 1, selectedVariants = {}) => {
      if (!product?.id) return;
      const variantKey = Object.entries(selectedVariants)
        .sort()
        .map(([k, v]) => `${k}:${v}`)
        .join('|');
      const cartKey = variantKey ? `${product.id}__${variantKey}` : String(product.id);

      setItems((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey
              ? { ...i, quantity: Math.min(10, i.quantity + quantity) }
              : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            id: product.id,
            title: product.title,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images?.[0] || product.image || '',
            isPrime: Boolean(product.isPrime),
            inStock: product.inStock !== false,
            deliveryEstimate: product.deliveryEstimate || 'in 2 days',
            selectedVariants,
            quantity,
            selected: true,
          },
        ];
      });
    },
    [setItems]
  );

  const removeFromCart = useCallback(
    (cartKey) => {
      setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (cartKey, quantity) => {
      if (quantity <= 0) {
        removeFromCart(cartKey);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: Math.min(10, quantity) } : i
        )
      );
    },
    [removeFromCart, setItems]
  );

  const toggleItemSelected = useCallback(
    (cartKey) => {
      setItems((prev) =>
        prev.map((i) =>
          i.cartKey === cartKey ? { ...i, selected: !i.selected } : i
        )
      );
    },
    [setItems]
  );

  const saveForLater = useCallback(
    (cartKey) => {
      const target = items.find((i) => i.cartKey === cartKey);
      if (!target) return;
      setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
      setSavedForLater((prev) =>
        prev.some((s) => s.cartKey === cartKey) ? prev : [target, ...prev]
      );
    },
    [items, setItems, setSavedForLater]
  );

  const moveToCart = useCallback(
    (cartKey) => {
      const target = savedForLater.find((i) => i.cartKey === cartKey);
      if (!target) return;
      setSavedForLater((prev) => prev.filter((i) => i.cartKey !== cartKey));
      setItems((prev) =>
        prev.some((i) => i.cartKey === cartKey)
          ? prev
          : [{ ...target, selected: true }, ...prev]
      );
    },
    [savedForLater, setItems, setSavedForLater]
  );

  const removeSaved = useCallback(
    (cartKey) => {
      setSavedForLater((prev) => prev.filter((i) => i.cartKey !== cartKey));
    },
    [setSavedForLater]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedPromo(null);
    setGiftWrap(false);
    setGiftMessage('');
  }, [setItems]);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      const promo = PROMO_CODES[code];
      if (!promo) {
        return { success: false, message: 'Invalid promo code. Try AMAZON10 or PRIME20.' };
      }
      const selectedSubtotal = items
        .filter((i) => i.selected)
        .reduce((sum, i) => sum + i.price * i.quantity, 0);
      if (selectedSubtotal < promo.minSubtotal) {
        return {
          success: false,
          message: `${promo.code} requires a minimum order of ₹${promo.minSubtotal}.`,
        };
      }
      setAppliedPromo(promo);
      return { success: true, message: `${promo.code} applied! (${promo.label})` };
    },
    [items]
  );

  const removePromoCode = useCallback(() => setAppliedPromo(null), []);

  const summary = useMemo(() => {
    const selectedItems = items.filter((i) => i.selected);
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const selectedCount = selectedItems.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = selectedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const hasOnlyPrime =
      selectedItems.length > 0 && selectedItems.every((i) => i.isPrime);
    const shipping =
      subtotal === 0 || hasOnlyPrime || subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : SHIPPING_FEE;
    const discount =
      appliedPromo && subtotal >= appliedPromo.minSubtotal
        ? Math.round(subtotal * appliedPromo.discountRate)
        : 0;
    const taxable = Math.max(0, subtotal - discount);
    const tax = Math.round(taxable * TAX_RATE);
    const giftWrapFee = giftWrap && subtotal > 0 ? GIFT_WRAP_FEE : 0;
    const total = taxable + shipping + giftWrapFee;
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

    return {
      totalCount,
      selectedCount,
      subtotal,
      shipping,
      discount,
      tax,
      giftWrapFee,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      freeShippingRemaining,
      selectedItems,
    };
  }, [items, appliedPromo, giftWrap]);

  return (
    <CartContext.Provider
      value={{
        items,
        savedForLater,
        appliedPromo,
        giftWrap,
        giftMessage,
        setGiftWrap,
        setGiftMessage,
        summary,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleItemSelected,
        saveForLater,
        moveToCart,
        removeSaved,
        clearCart,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
