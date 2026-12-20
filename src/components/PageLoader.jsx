import React from 'react';

const PageLoader = () => {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center gap-3 p-8"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-gray-300 border-t-[#ff9900]" />
      <p className="text-xs font-medium text-gray-500">Loading…</p>
    </div>
  );
};

export default PageLoader;
