import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 text-center bg-gray-100">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#c45500]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0f1111]">
        Looking for something?
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-gray-600">
        We couldn’t find the page you’re looking for. It may have been moved or
        removed.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-5 py-2.5 text-sm font-medium text-[#0f1111] transition"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white hover:bg-gray-50 px-5 py-2.5 text-sm font-medium text-[#0f1111] transition"
        >
          <Search className="w-4 h-4" />
          Browse Catalog
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
