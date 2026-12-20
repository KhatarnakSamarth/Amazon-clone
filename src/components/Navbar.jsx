import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Moon,
  Package,
  ShoppingCart,
  Sun,
} from 'lucide-react';
import logo from '../assets/logo.png';
import { SUB_NAV_LINKS } from '../data/categories';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import SearchBar from './SearchBar';
import CategoryDrawer from './CategoryDrawer';
import LocationModal from './LocationModal';

const Navbar = () => {
  const { user, isAuthenticated, location, openAuthModal, signOut } = useAuth();
  const { summary } = useCart();
  const { wishlistCount } = useWishlist();
  const { isDark, toggleTheme } = useTheme();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 w-full bg-[#131921] text-white shadow-md">
        {/* Main Bar */}
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 sm:gap-3 px-2 sm:px-4 py-2">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 rounded border border-transparent hover:border-white px-1.5 py-1 transition"
            aria-label="Amazon Clone Home"
          >
            <img
              src={logo}
              alt="Amazon"
              className="h-7 sm:h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline text-xs font-semibold text-white/90 ml-0.5 mt-1">
              .in
            </span>
          </Link>

          {/* Delivery Location */}
          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className="hidden lg:flex items-center gap-1 rounded border border-transparent hover:border-white px-2 py-1 text-left transition cursor-pointer shrink-0"
          >
            <MapPin className="w-4 h-4 text-white mt-2 shrink-0" />
            <div className="leading-tight">
              <p className="text-[11px] text-gray-300">Deliver to</p>
              <p className="text-xs font-bold whitespace-nowrap">
                {location.city} {location.pincode}
              </p>
            </div>
          </button>

          {/* Search Bar (desktop/tablet) */}
          <div className="hidden md:flex flex-1 min-w-0">
            <SearchBar />
          </div>

          {/* Right Controls */}
          <div className="ml-auto flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Account & Lists Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsAccountOpen(true)}
              onMouseLeave={() => setIsAccountOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isAccountOpen}
                aria-haspopup="menu"
                onClick={() => (isAuthenticated ? setIsAccountOpen((o) => !o) : openAuthModal())}
                className="flex flex-col rounded border border-transparent hover:border-white px-2 py-1 text-left leading-tight transition cursor-pointer"
              >
                <span className="text-[11px] text-gray-300 whitespace-nowrap">
                  Hello, {isAuthenticated ? user.name.split(' ')[0] : 'sign in'}
                </span>
                <span className="flex items-center gap-0.5 text-xs font-bold whitespace-nowrap">
                  Account &amp; Lists
                  <ChevronDown className="w-3 h-3" />
                </span>
              </button>

              {isAccountOpen && (
                <div className="absolute right-0 top-full z-40 w-56 rounded-md border border-gray-200 bg-white p-3 text-[#0f1111] shadow-xl">
                  {!isAuthenticated ? (
                    <div className="border-b border-gray-200 pb-3 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAccountOpen(false);
                          openAuthModal();
                        }}
                        className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-1.5 text-xs font-medium text-[#0f1111] cursor-pointer"
                      >
                        Sign in
                      </button>
                      <p className="mt-1.5 text-[11px] text-gray-500">
                        New customer? Click above to start.
                      </p>
                    </div>
                  ) : (
                    <div className="border-b border-gray-200 pb-2 mb-2">
                      <p className="text-xs font-bold truncate">{user.name}</p>
                      <p className="text-[11px] text-gray-500 truncate">{user.email}</p>
                    </div>
                  )}

                  <ul className="space-y-1 text-xs">
                    <li>
                      <Link
                        to="/account"
                        onClick={() => setIsAccountOpen(false)}
                        className="block rounded px-2 py-1.5 hover:bg-gray-100"
                      >
                        Your Account
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/orders"
                        onClick={() => setIsAccountOpen(false)}
                        className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-gray-100"
                      >
                        <Package className="w-3.5 h-3.5 text-gray-500" />
                        Your Orders
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/wishlist"
                        onClick={() => setIsAccountOpen(false)}
                        className="flex items-center justify-between rounded px-2 py-1.5 hover:bg-gray-100"
                      >
                        <span className="flex items-center gap-2">
                          <Heart className="w-3.5 h-3.5 text-gray-500" />
                          Your Wish List
                        </span>
                        {wishlistCount > 0 && (
                          <span className="rounded-full bg-gray-200 px-1.5 py-0.5 text-[10px] font-semibold">
                            {wishlistCount}
                          </span>
                        )}
                      </Link>
                    </li>
                    {isAuthenticated && (
                      <li className="border-t border-gray-100 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            signOut();
                            setIsAccountOpen(false);
                          }}
                          className="w-full rounded px-2 py-1.5 text-left text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          Sign Out
                        </button>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            {/* Returns & Orders */}
            <Link
              to="/orders"
              className="hidden sm:flex flex-col rounded border border-transparent hover:border-white px-2 py-1 leading-tight transition"
            >
              <span className="text-[11px] text-gray-300">Returns</span>
              <span className="text-xs font-bold whitespace-nowrap">&amp; Orders</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded border border-transparent hover:border-white text-white transition cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#ff9900]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center gap-1 rounded border border-transparent hover:border-white px-2 py-1 transition"
              aria-label={`Shopping cart with ${summary.totalCount} items`}
            >
              <div className="relative flex items-center">
                <ShoppingCart className="w-7 h-7" />
                <span className="absolute -top-1.5 left-3.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#ff9900] px-1 text-[11px] font-bold text-[#131921]">
                  {summary.totalCount}
                </span>
              </div>
              <span className="hidden sm:inline text-xs font-bold mt-2">Cart</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-3 pb-2">
          <SearchBar />
        </div>

        {/* Sub-Navbar */}
        <nav
          className="flex items-center gap-1 overflow-x-auto bg-[#232f3e] px-2 sm:px-4 py-1.5 text-xs font-medium text-white no-scrollbar"
          aria-label="Primary categories"
        >
          <button
            type="button"
            aria-expanded={isDrawerOpen}
            aria-label="Open all categories menu"
            onClick={() => setIsDrawerOpen(true)}
            className="flex shrink-0 items-center gap-1 rounded border border-transparent hover:border-white px-2 py-1 font-bold transition cursor-pointer"
          >
            <Menu className="w-4 h-4" />
            <span>All</span>
          </button>

          <Link
            to="/deals"
            className="shrink-0 whitespace-nowrap rounded border border-transparent hover:border-white px-2 py-1 text-[#febd69] font-semibold transition"
          >
            Deals Hub
          </Link>
          <Link
            to="/coupons"
            className="shrink-0 whitespace-nowrap rounded border border-transparent hover:border-white px-2 py-1 transition"
          >
            Coupons
          </Link>

          {SUB_NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="shrink-0 whitespace-nowrap rounded border border-transparent hover:border-white px-2 py-1 transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <CategoryDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
      />
    </>
  );
};

export default Navbar;
