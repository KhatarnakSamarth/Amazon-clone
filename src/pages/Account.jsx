import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Package, ShieldCheck, Trash2, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';

const Account = () => {
  const { user, isAuthenticated, addresses, removeAddress, openAuthModal, signOut } =
    useAuth();
  const { orders } = useOrders();
  const { wishlistCount } = useWishlist();

  return (
    <div className="bg-gray-100 min-h-[70vh] py-6 px-3 sm:px-6">
      <div className="mx-auto max-w-[1100px] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0f1111]">Your Account</h1>
            <p className="text-sm text-gray-600">
              {isAuthenticated
                ? `Signed in as ${user.name} (${user.email})`
                : 'Sign in to sync your profile and preferences.'}
            </p>
          </div>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={signOut}
              className="rounded-full border border-gray-300 bg-white hover:bg-gray-50 px-5 py-2 text-xs font-medium text-[#0f1111] cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111] cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/orders"
            className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-5 hover:bg-gray-50 transition"
          >
            <Package className="w-8 h-8 text-[#007185] shrink-0" />
            <div>
              <h2 className="text-base font-bold text-[#0f1111]">Your Orders</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {orders.length} order(s) placed. Track, print, or buy again.
              </p>
            </div>
          </Link>

          <Link
            to="/wishlist"
            className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-5 hover:bg-gray-50 transition"
          >
            <Heart className="w-8 h-8 text-[#c45500] shrink-0" />
            <div>
              <h2 className="text-base font-bold text-[#0f1111]">Your Wish List</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {wishlistCount} saved item(s) waiting for you.
              </p>
            </div>
          </Link>

          <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-5">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="text-base font-bold text-[#0f1111]">Prime Status</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {isAuthenticated
                  ? 'Active Demo Prime Membership with free 1-day delivery.'
                  : 'Sign in to unlock Prime demo perks.'}
              </p>
            </div>
          </div>
        </div>

        {/* Saved Addresses */}
        <section className="rounded-lg bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#0f1111] mb-4">
            <MapPin className="w-5 h-5 text-[#c45500]" />
            Saved Delivery Addresses
          </h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-gray-500">
              No addresses saved yet. You can add one during checkout.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="rounded-md border border-gray-200 p-4 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-bold text-[#0f1111]">
                      <User className="w-3.5 h-3.5" />
                      {addr.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeAddress(addr.id)}
                      className="text-gray-400 hover:text-red-600 cursor-pointer"
                      aria-label="Remove address"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-600">{addr.line1}</p>
                  <p className="text-gray-600">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-gray-500">Phone: {addr.phone}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Account;
