import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_PRODUCTS } from '../data/products';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import { formatPrice } from '../utils/formatters';

const SearchBar = () => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useLocalStorage(
    STORAGE_KEYS.RECENT_SEARCHES,
    []
  );

  const debouncedQuery = useDebounce(query, 200);

  const suggestions = useMemo(() => {
    const trimmed = debouncedQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return ALL_PRODUCTS.filter((p) => {
      const matchCat =
        category === 'all' ||
        (category === 'deals' ? p.isDeal : p.category === category);
      const matchText =
        p.title.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed);
      return matchCat && matchText;
    }).slice(0, 6);
  }, [debouncedQuery, category]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleShortcut = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleShortcut);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  const executeSearch = (rawQuery) => {
    const term = String(rawQuery ?? query).trim();
    if (term) {
      setRecentSearches((prev) =>
        [term, ...prev.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 5)
      );
    }
    const params = new URLSearchParams();
    if (term) params.set('q', term);
    if (category !== 'all') params.set('category', category);
    setIsOpen(false);
    setActiveIndex(-1);
    navigate(`/search?${params.toString()}`);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter' && activeIndex >= 0 && suggestions[activeIndex]) {
      e.preventDefault();
      const target = suggestions[activeIndex];
      setIsOpen(false);
      navigate(`/product/${target.id}`);
    }
  };

  return (
    <div ref={wrapperRef} className="relative flex-1 min-w-0">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeSearch(query);
        }}
        className="flex h-10 w-full overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-[#ff9900]"
        role="search"
      >
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Search category"
          className="hidden sm:block max-w-[140px] border-r border-gray-300 bg-gray-100 px-2.5 text-xs text-gray-700 hover:bg-gray-200 focus:outline-none cursor-pointer"
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="relative flex flex-1 items-center">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search Amazon.in (press / to focus)"
            aria-label="Search products"
            className="h-full w-full px-3 pr-8 text-sm text-[#0f1111] placeholder:text-gray-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-2 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          aria-label="Submit search"
          className="flex w-11 shrink-0 items-center justify-center bg-[#febd69] hover:bg-[#f3a847] text-[#131921] transition cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </form>

      {/* Dropdown Suggestions */}
      {isOpen && (suggestions.length > 0 || (query.trim() === '' && recentSearches.length > 0)) && (
        <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-md border border-gray-200 bg-white text-[#0f1111] shadow-xl">
          {query.trim() === '' && recentSearches.length > 0 && (
            <div className="py-1">
              <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <span>Recent Searches</span>
                <button
                  type="button"
                  onClick={() => setRecentSearches([])}
                  className="text-[#007185] hover:underline normal-case cursor-pointer"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    executeSearch(term);
                  }}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm hover:bg-gray-100 cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{term}</span>
                </button>
              ))}
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="divide-y divide-gray-100">
              {suggestions.map((product, idx) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`/product/${product.id}`);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2 text-left transition cursor-pointer ${
                    idx === activeIndex ? 'bg-[#f0f7fa]' : 'hover:bg-gray-50'
                  }`}
                >
                  <img
                    src={product.images?.[0]}
                    alt=""
                    className="h-9 w-9 rounded object-cover shrink-0 bg-gray-100"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#0f1111]">
                      {product.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {product.brand} · {formatPrice(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
