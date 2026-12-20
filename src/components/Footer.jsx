import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Moon, Sun } from 'lucide-react';
import logo from '../assets/logo.png';
import { useTheme } from '../context/ThemeContext';

const FOOTER_COLUMNS = [
  {
    title: 'Get to Know Us',
    links: [
      { label: 'About Amazon Clone', to: '/' },
      { label: 'Electronics Catalog', to: '/search?category=electronics' },
      { label: 'Gaming Hub', to: '/search?category=gaming' },
      { label: 'Home & Kitchen', to: '/search?category=home' },
    ],
  },
  {
    title: 'Connect with Us',
    links: [
      { label: 'GitHub', to: '/' },
      { label: 'Today’s Deals', to: '/search?category=deals' },
      { label: 'Best Sellers', to: '/search?sort=rating' },
    ],
  },
  {
    title: 'Make Money with Us',
    links: [
      { label: 'Sell on Amazon', to: '/account' },
      { label: 'Become an Affiliate', to: '/account' },
      { label: 'Fulfilment by Amazon', to: '/account' },
    ],
  },
  {
    title: 'Let Us Help You',
    links: [
      { label: 'Your Account', to: '/account' },
      { label: 'Your Orders', to: '/orders' },
      { label: 'Your Wish List', to: '/wishlist' },
      { label: 'Shopping Cart', to: '/cart' },
    ],
  },
];

const Footer = () => {
  const { isDark, toggleTheme } = useTheme();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#232f3e] text-white">
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] py-3 text-center text-xs font-medium text-white transition cursor-pointer"
      >
        Back to top
      </button>

      <div className="mx-auto max-w-[1200px] px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-bold text-white mb-3">{col.title}</h3>
            <ul className="space-y-2 text-gray-300">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-white hover:underline transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 bg-[#131921] px-4 py-6 text-center">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-6">
          <Link to="/">
            <img src={logo} alt="Amazon" className="h-7 w-auto object-contain" />
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded border border-gray-500 px-3 py-1 text-xs text-gray-300">
            <Globe className="w-3.5 h-3.5" />
            English · INR (₹)
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 rounded border border-gray-500 px-3 py-1 text-xs text-gray-300 hover:border-white hover:text-white transition cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-[#ff9900]" /> : <Moon className="w-3.5 h-3.5" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
        <p className="mt-4 text-[11px] text-gray-400">
          © {new Date().getFullYear()} Amazon Clone — Portfolio E-Commerce Project built with React, Vite &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
