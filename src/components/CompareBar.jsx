import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X } from 'lucide-react';
import { useCompare } from '../context/CompareContext';

const CompareBar = () => {
  const { compareItems, maxCompare, removeFromCompare, clearCompare } =
    useCompare();

  if (compareItems.length === 0) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 border-t border-gray-300 bg-[#131921] text-white shadow-2xl"
      role="region"
      aria-label="Product comparison bar"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 text-xs font-bold whitespace-nowrap">
            <Scale className="w-4 h-4 text-[#ff9900]" />
            <span>
              Compare ({compareItems.length}/{maxCompare})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {compareItems.map((item) => (
              <div
                key={item.id}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white p-0.5"
              >
                <img
                  src={item.images?.[0] || item.image}
                  alt={item.title}
                  className="h-full w-full rounded-sm object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFromCompare(item.id)}
                  aria-label={`Remove ${item.title} from compare`}
                  className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-gray-300 hover:text-white hover:underline cursor-pointer"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 text-xs font-semibold text-[#0f1111] transition"
          >
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
