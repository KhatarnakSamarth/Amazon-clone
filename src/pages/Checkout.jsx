import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, MapPin, ShieldCheck, Smartphone, Wallet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, maskCardNumber } from '../utils/formatters';

const Checkout = () => {
  const { summary, giftWrap, giftMessage, clearCart } = useCart();
  const { addresses, addAddress } = useAuth();
  const { placeOrder } = useOrders();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses[0]?.id || ''
  );
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [showNewAddress, setShowNewAddress] = useState(addresses.length === 0);

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [upiId, setUpiId] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  if (placedOrder) {
    return (
      <div className="bg-gray-100 min-h-[70vh] flex items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-md space-y-4">
          <CheckCircle2 className="mx-auto w-14 h-14 text-emerald-600" />
          <h1 className="text-2xl font-bold text-[#0f1111]">
            Order placed, thank you!
          </h1>
          <p className="text-sm text-gray-600">
            Confirmation sent. Your Order ID is{' '}
            <strong className="text-[#0f1111]">{placedOrder.id}</strong>.
          </p>
          <div className="rounded-lg bg-gray-50 border border-gray-200 p-4 text-left text-xs space-y-1">
            <p>
              <strong>Delivering to:</strong> {placedOrder.address?.name},{' '}
              {placedOrder.address?.line1}, {placedOrder.address?.city} -{' '}
              {placedOrder.address?.pincode}
            </p>
            <p>
              <strong>Payment:</strong> {placedOrder.paymentMethod}
            </p>
            <p>
              <strong>Total Paid:</strong> {formatPrice(placedOrder.total)}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/orders"
              className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
            >
              View Your Orders
            </Link>
            <Link
              to="/"
              className="rounded-full border border-gray-300 hover:bg-gray-50 px-6 py-2 text-sm font-medium text-[#0f1111]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (summary.selectedItems.length === 0) {
    return (
      <div className="bg-gray-100 min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-[#0f1111]">
          No items selected for checkout
        </h1>
        <Link
          to="/cart"
          className="mt-4 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
        >
          Return to Cart
        </Link>
      </div>
    );
  }

  const chosenAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    if (!newAddress.name || !newAddress.line1 || !newAddress.pincode) {
      showToast('Please fill in required address fields.', 'error');
      return;
    }
    const created = addAddress(newAddress);
    setSelectedAddressId(created.id);
    setShowNewAddress(false);
    setStep(2);
    showToast('Address saved!', 'success');
  };

  const handlePlaceOrder = () => {
    const methodLabel =
      paymentMethod === 'card'
        ? `Card (${maskCardNumber(cardNumber || '4242')})`
        : paymentMethod === 'upi'
        ? `UPI (${upiId || 'user@upi'})`
        : 'Cash on Delivery';

    const order = placeOrder({
      items: summary.selectedItems,
      address: chosenAddress,
      paymentMethod: methodLabel,
      subtotal: summary.subtotal,
      discount: summary.discount,
      shipping: summary.shipping,
      giftWrapFee: summary.giftWrapFee,
      giftMessage: giftWrap ? giftMessage : '',
      total: summary.total,
    });
    clearCart();
    setPlacedOrder(order);
    showToast('Order placed successfully!', 'success');
  };

  return (
    <div className="bg-gray-100 min-h-[75vh] py-6 px-3 sm:px-6">
      <div className="mx-auto max-w-[1150px]">
        <h1 className="text-2xl font-bold text-[#0f1111] mb-5">
          Checkout ({summary.selectedCount} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            {/* Step 1: Shipping Address */}
            <section className="rounded-md bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0f1111]">
                  <MapPin className="w-4 h-4 text-[#c45500]" />
                  1. Delivery Address
                </h2>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-[#007185] hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                )}
              </div>

              {step === 1 ? (
                <div className="mt-4 space-y-3">
                  {addresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`flex items-start gap-3 rounded-md border p-3 text-xs cursor-pointer ${
                        selectedAddressId === addr.id
                          ? 'border-[#e77600] bg-[#fefaf6]'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-0.5 accent-[#e77600]"
                      />
                      <div>
                        <p className="font-bold text-[#0f1111]">{addr.name}</p>
                        <p className="text-gray-600">
                          {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                        <p className="text-gray-500">Phone: {addr.phone}</p>
                      </div>
                    </label>
                  ))}

                  {showNewAddress ? (
                    <form
                      onSubmit={handleSaveNewAddress}
                      className="rounded-md border border-gray-200 bg-gray-50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
                    >
                      <input
                        placeholder="Full name *"
                        required
                        value={newAddress.name}
                        onChange={(e) =>
                          setNewAddress((a) => ({ ...a, name: e.target.value }))
                        }
                        className="rounded border border-gray-300 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Phone number"
                        value={newAddress.phone}
                        onChange={(e) =>
                          setNewAddress((a) => ({ ...a, phone: e.target.value }))
                        }
                        className="rounded border border-gray-300 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Street address *"
                        required
                        value={newAddress.line1}
                        onChange={(e) =>
                          setNewAddress((a) => ({ ...a, line1: e.target.value }))
                        }
                        className="sm:col-span-2 rounded border border-gray-300 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="City"
                        value={newAddress.city}
                        onChange={(e) =>
                          setNewAddress((a) => ({ ...a, city: e.target.value }))
                        }
                        className="rounded border border-gray-300 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Pincode *"
                        required
                        maxLength={6}
                        value={newAddress.pincode}
                        onChange={(e) =>
                          setNewAddress((a) => ({
                            ...a,
                            pincode: e.target.value.replace(/\D/g, ''),
                          }))
                        }
                        className="rounded border border-gray-300 bg-white px-3 py-2"
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 font-medium text-[#0f1111] cursor-pointer"
                      >
                        Save &amp; Use this address
                      </button>
                    </form>
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 text-xs font-medium text-[#0f1111] cursor-pointer"
                      >
                        Use this address
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNewAddress(true)}
                        className="text-xs font-medium text-[#007185] hover:underline cursor-pointer"
                      >
                        + Add a new address
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-xs text-gray-600">
                  {chosenAddress?.name}, {chosenAddress?.line1},{' '}
                  {chosenAddress?.city} - {chosenAddress?.pincode}
                </p>
              )}
            </section>

            {/* Step 2: Payment Method */}
            <section className="rounded-md bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0f1111]">
                  <CreditCard className="w-4 h-4 text-[#c45500]" />
                  2. Payment Method
                </h2>
                {step > 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs text-[#007185] hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                )}
              </div>

              {step === 2 && (
                <div className="mt-4 space-y-3 text-xs">
                  <label className="flex items-center gap-3 rounded-md border border-gray-200 p-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#e77600]"
                    />
                    <CreditCard className="w-4 h-4 text-gray-600" />
                    <span className="font-semibold">Credit / Debit Card (Demo)</span>
                  </label>
                  {paymentMethod === 'card' && (
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      className="w-full rounded border border-gray-300 px-3 py-2 text-xs"
                    />
                  )}

                  <label className="flex items-center gap-3 rounded-md border border-gray-200 p-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-[#e77600]"
                    />
                    <Smartphone className="w-4 h-4 text-gray-600" />
                    <span className="font-semibold">UPI</span>
                  </label>
                  {paymentMethod === 'upi' && (
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="w-full rounded border border-gray-300 px-3 py-2 text-xs"
                    />
                  )}

                  <label className="flex items-center gap-3 rounded-md border border-gray-200 p-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#e77600]"
                    />
                    <Wallet className="w-4 h-4 text-gray-600" />
                    <span className="font-semibold">Cash on Delivery</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2 font-medium text-[#0f1111] cursor-pointer"
                  >
                    Use this payment method
                  </button>
                </div>
              )}
            </section>

            {/* Step 3: Review Items */}
            <section className="rounded-md bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-[#0f1111]">
                3. Review items &amp; delivery
              </h2>
              {step === 3 && (
                <div className="mt-4 divide-y divide-gray-200">
                  {summary.selectedItems.map((item) => (
                    <div key={item.cartKey} className="flex gap-3 py-3 text-xs">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-16 rounded object-cover bg-gray-100"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-[#0f1111]">
                          {item.title}
                        </p>
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                        <p className="font-bold mt-1">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2.5 text-sm font-semibold text-[#0f1111] cursor-pointer"
                    >
                      Place Your Order
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-md bg-white p-5 shadow-sm space-y-3 text-sm">
              <button
                type="button"
                disabled={step < 3}
                onClick={handlePlaceOrder}
                className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] disabled:bg-gray-200 disabled:text-gray-500 py-2.5 font-medium text-[#0f1111] cursor-pointer disabled:cursor-not-allowed"
              >
                Place Your Order
              </button>
              <p className="flex items-center gap-1.5 text-[11px] text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                Secure mock checkout — no real charges are made.
              </p>
              <div className="border-t border-gray-200 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span>Items ({summary.selectedCount}):</span>
                  <span>{formatPrice(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount:</span>
                    <span>-{formatPrice(summary.discount)}</span>
                  </div>
                )}
                {summary.giftWrapFee > 0 && (
                  <div className="flex justify-between text-gray-700">
                    <span>Gift Wrap:</span>
                    <span>{formatPrice(summary.giftWrapFee)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span>
                    {summary.shipping === 0
                      ? 'FREE'
                      : formatPrice(summary.shipping)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-[#c45500]">
                  <span>Order Total:</span>
                  <span>{formatPrice(summary.total)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
