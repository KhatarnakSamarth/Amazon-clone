import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProviders } from './context/AppProviders';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import AuthModal from './components/AuthModal';
import CompareBar from './components/CompareBar';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/PageLoader';
import ShortcutsModal from './components/ShortcutsModal';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

const Home = lazy(() => import('./pages/Home'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const SearchResults = lazy(() => import('./pages/SearchResults'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Orders = lazy(() => import('./pages/Orders'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Account = lazy(() => import('./pages/Account'));
const Compare = lazy(() => import('./pages/Compare'));
const Deals = lazy(() => import('./pages/Deals'));
const Coupons = lazy(() => import('./pages/Coupons'));
const NotFound = lazy(() => import('./pages/NotFound'));

const AppShell = () => {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  useKeyboardShortcuts({
    onToggleHelp: () => setShortcutsOpen((open) => !open),
  });

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-[#0f1111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-[#ffd814] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0f1111]"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Account />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CompareBar />
      <AuthModal />
      <ShortcutsModal
        isOpen={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />
      <ToastContainer />
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppProviders>
          <AppShell />
        </AppProviders>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
