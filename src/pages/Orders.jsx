import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Printer, RotateCcw } from 'lucide-react';
import { ORDER_STEPS, useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductImage from '../components/ProductImage';
import { formatOrderDate, formatPrice } from '../utils/formatters';

const Orders = () => {
  const { orders, cancelOrder, advanceOrderStatus } = useOrders();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  return (
    <div className="bg-gray-100 min-h-[70vh] py-6 px-3 sm:px-6">
      <div className="mx-auto max-w-[1100px] space-y-5">
        <h1 className="text-2xl font-bold text-[#0f1111]">Your Orders</h1>

        {orders.length === 0 ? (
          <div className="rounded-lg bg-white p-10 text-center shadow-sm">
            <Package className="mx-auto w-12 h-12 text-gray-300" />
            <h2 className="mt-3 text-lg font-bold text-[#0f1111]">
              You haven&apos;t placed any orders yet
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              When you place an order, you can track its delivery status here.
            </p>
            <Link
              to="/search"
              className="mt-4 inline-block rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-gray-50 px-5 py-3 text-xs text-gray-600">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <p className="uppercase text-[10px]">Order placed</p>
                    <p className="font-semibold text-[#0f1111]">
                      {formatOrderDate(order.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="uppercase text-[10px]">Total</p>
                    <p className="font-semibold text-[#0f1111]">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                  {order.giftWrapFee > 0 && (
                    <div>
                      <p className="uppercase text-[10px]">Gift Wrap</p>
                      <p className="font-semibold text-[#0f1111]">
                        {formatPrice(order.giftWrapFee)}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="uppercase text-[10px]">Ship to</p>
                    <p className="font-semibold text-[#0f1111]">
                      {order.address?.name || 'Customer'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="uppercase text-[10px]">Order # {order.id}</p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 font-medium text-[#007185] hover:underline cursor-pointer"
                  >
                    <Printer className="w-3 h-3" /> Print Invoice
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`text-base font-bold ${
                      order.status === 'Cancelled'
                        ? 'text-red-600'
                        : 'text-emerald-700'
                    }`}
                  >
                    {order.status}
                  </p>
                  {order.statusStep >= 0 && order.statusStep < ORDER_STEPS.length - 1 && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order.id)}
                        className="rounded-md border border-gray-300 px-3 py-1 text-xs font-medium hover:bg-gray-50 cursor-pointer"
                      >
                        Simulate Next Step
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          cancelOrder(order.id);
                          showToast('Order cancelled.', 'info');
                        }}
                        className="rounded-md border border-red-200 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}
                </div>

                {/* Progress Tracker */}
                {order.statusStep >= 0 && (
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {ORDER_STEPS.map((label, idx) => (
                      <div key={label} className="space-y-1">
                        <div
                          className={`h-1.5 rounded-full ${
                            idx <= order.statusStep
                              ? 'bg-emerald-600'
                              : 'bg-gray-200'
                          }`}
                        />
                        <p
                          className={`text-[10px] sm:text-xs ${
                            idx <= order.statusStep
                              ? 'font-semibold text-emerald-700'
                              : 'text-gray-400'
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="divide-y divide-gray-100">
                  {order.items?.map((item) => (
                    <div
                      key={item.cartKey || item.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-3"
                    >
                      <ProductImage
                        src={item.image}
                        alt={item.title}
                        className="h-20 w-20 rounded object-cover bg-gray-100"
                      />
                      <div className="flex-1">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-sm font-medium text-[#007185] hover:text-[#c45500] hover:underline"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Qty: {item.quantity} · {formatPrice(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item, 1);
                          showToast('Added item back to cart!', 'success');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Buy Again
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
