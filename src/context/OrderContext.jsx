import React, { createContext, useCallback, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import { generateOrderId } from '../utils/formatters';

const OrderContext = createContext(null);

export const ORDER_STEPS = ['Ordered', 'Shipped', 'Out for Delivery', 'Delivered'];

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useLocalStorage(STORAGE_KEYS.ORDERS, []);

  const placeOrder = useCallback(
    ({ items, address, paymentMethod, subtotal, discount, shipping, total }) => {
      const order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Ordered',
        statusStep: 0,
        items,
        address,
        paymentMethod,
        subtotal,
        discount,
        shipping,
        total,
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [setOrders]
  );

  const cancelOrder = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: 'Cancelled', statusStep: -1 } : o
        )
      );
    },
    [setOrders]
  );

  const advanceOrderStatus = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId || o.statusStep < 0) return o;
          const nextStep = Math.min(ORDER_STEPS.length - 1, o.statusStep + 1);
          return { ...o, statusStep: nextStep, status: ORDER_STEPS[nextStep] };
        })
      );
    },
    [setOrders]
  );

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
        cancelOrder,
        advanceOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within an OrderProvider');
  return ctx;
}
