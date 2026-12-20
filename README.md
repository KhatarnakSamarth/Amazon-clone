# Amazon Clone — React + Vite E-Commerce Storefront

A production-style Amazon e-commerce clone built with **React 19**, **Vite 8**, **React Router**, and **Tailwind CSS v4**. Features a complete client-side shopping experience including live search with debounced suggestions, multi-facet filtering, product detail pages with hover-zoom galleries, persistent shopping cart with promo codes, multi-step checkout, order tracking, wishlist, and mock authentication.

## Features

- **Product Comparison**: Add up to 4 products to the floating comparison bar and view side-by-side specs, highlighting the lowest price and highest rating at `/compare`.
- **Deals Hub & Coupons**: Filter Lightning Deals by category and discount tier at `/deals`, and copy/apply promo codes at `/coupons`.
- **Dark Mode**: System-aware theme toggle persisted in `localStorage`.
- **Keyboard Shortcuts**: Press `/` to focus search, `g h` for Home, `g c` for Cart, `g o` for Orders, `g d` for Deals, and `?` for the shortcuts help dialog.
- **Automated Testing**: Unit and component tests powered by Vitest and React Testing Library (`npm test`).
- **Homepage**: Auto-playing hero carousel with pause-on-hover, 2×2 category deal cards, Today's Deals countdown timer, horizontal product carousels, promo banners, and recently viewed tracking.
- **Sticky Navbar & Mega-Menu**: Interactive delivery location modal (city/pincode), debounced live search bar with keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`/` shortcut), recent searches history, account hover dropdown, live cart badge, and slide-out category drawer (`ESC` to close).
- **Product Detail Page (PDP)**: Multi-image gallery with hover-zoom lens, variant selectors (color/size/storage/format), Buy Box with quantity and Prime delivery estimate, technical specifications table, customer review breakdown & rating filter, and interactive review submission form.
- **Search & Filtering Engine**: Department, price range slider, Prime-eligible toggle, in-stock toggle, minimum star rating, brand checkboxes, sorting (Featured, Price, Rating, Discount), and Grid/List view toggle.
- **Cart & Multi-Step Checkout**: Item selection checkboxes, quantity updates, Save for Later, free shipping progress bar, promo codes (`AMAZON10`, `PRIME20`), 3-step checkout (Address → Payment → Review), and order confirmation screen.
- **Orders, Wishlist & Account**: Order history with visual delivery progress tracker, Buy Again, printable invoice, Wishlist management, and saved delivery addresses.
- **Persistence**: Cart, wishlist, orders, user session, addresses, recent searches, recently viewed products, and custom reviews persist in `localStorage`.

## Tech Stack

- **React 19** + **Vite 8**
- **React Router DOM**
- **Tailwind CSS v4**
- **Lucide React** icons

## Folder Structure

```text
src/
├── components/   # Reusable UI, Navbar, Hero, Cards, Modals, Footer, ErrorBoundary
├── context/      # Auth, Cart, Wishlist, Order, Toast providers
├── data/         # Mock catalog (30+ products), categories, reviews, banners
├── hooks/        # useDebounce, useLocalStorage, useRecentlyViewed
├── pages/        # Home, ProductDetail, SearchResults, Cart, Checkout, Orders, Wishlist, Account, NotFound
└── utils/        # INR currency/date formatters and safe localStorage helpers
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Demo Promo Codes

- `AMAZON10` — 10% off orders over ₹1,000
- `PRIME20` — 20% off Prime orders over ₹2,000

## Testing

```bash
npm test
```

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Focus search bar |
| `g` then `h` | Go to Home |
| `g` then `c` | Go to Shopping Cart |
| `g` then `o` | Go to Orders |
| `g` then `d` | Go to Deals Hub |
| `?` | Toggle shortcuts help modal |
| `Esc` | Close active modal or drawer |
