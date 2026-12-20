import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, User, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useAuth } from '../context/AuthContext';

const CategoryDrawer = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, openAuthModal, signOut } = useAuth();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="All categories menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#232f3e] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#232f3e]">
              <User className="w-5 h-5" />
            </div>
            <span className="text-base font-bold">
              Hello, {isAuthenticated ? user.name.split(' ')[0] : 'Sign in'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category menu"
            className="rounded p-1 hover:bg-white/10 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2 text-sm text-[#0f1111]">
          <div className="border-b border-gray-200 py-2">
            <h3 className="px-6 py-2 text-base font-bold">Trending</h3>
            <Link
              to="/search?sort=rating"
              onClick={onClose}
              className="flex items-center justify-between px-6 py-2.5 hover:bg-gray-100"
            >
              <span>Best Sellers</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
            <Link
              to="/deals"
              onClick={onClose}
              className="flex items-center justify-between px-6 py-2.5 hover:bg-gray-100"
            >
              <span>Today&apos;s Deals</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
            <Link
              to="/coupons"
              onClick={onClose}
              className="flex items-center justify-between px-6 py-2.5 hover:bg-gray-100"
            >
              <span>Coupons &amp; Offers</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
            <Link
              to="/compare"
              onClick={onClose}
              className="flex items-center justify-between px-6 py-2.5 hover:bg-gray-100"
            >
              <span>Compare Products</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          </div>

          <div className="border-b border-gray-200 py-2">
            <h3 className="px-6 py-2 text-base font-bold">Shop by Category</h3>
            {CATEGORIES.filter((c) => c.id !== 'all' && c.id !== 'deals').map((cat) => (
              <Link
                key={cat.id}
                to={`/search?category=${cat.slug}`}
                onClick={onClose}
                className="flex items-center justify-between px-6 py-2.5 hover:bg-gray-100"
              >
                <span>{cat.name}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            ))}
          </div>

          <div className="py-2">
            <h3 className="px-6 py-2 text-base font-bold">Help &amp; Settings</h3>
            <Link
              to="/account"
              onClick={onClose}
              className="block px-6 py-2.5 hover:bg-gray-100"
            >
              Your Account
            </Link>
            <Link
              to="/orders"
              onClick={onClose}
              className="block px-6 py-2.5 hover:bg-gray-100"
            >
              Your Orders
            </Link>
            <Link
              to="/wishlist"
              onClick={onClose}
              className="block px-6 py-2.5 hover:bg-gray-100"
            >
              Your Wish List
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  onClose();
                }}
                className="w-full px-6 py-2.5 text-left hover:bg-gray-100 cursor-pointer"
              >
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openAuthModal();
                }}
                className="w-full px-6 py-2.5 text-left hover:bg-gray-100 cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </nav>
      </aside>
    </div>
  );
};

export default CategoryDrawer;
