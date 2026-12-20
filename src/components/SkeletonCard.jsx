import React from 'react';

const SkeletonCard = () => {
  return (
    <div
      className="flex flex-col rounded-lg border border-gray-200 bg-white p-3 animate-pulse"
      aria-hidden="true"
    >
      <div className="aspect-square w-full rounded bg-gray-200 mb-3" />
      <div className="h-3 w-1/3 rounded bg-gray-200 mb-2" />
      <div className="h-4 w-full rounded bg-gray-200 mb-1" />
      <div className="h-4 w-2/3 rounded bg-gray-200 mb-3" />
      <div className="h-5 w-1/2 rounded bg-gray-200 mb-3" />
      <div className="h-8 w-full rounded-full bg-gray-200" />
    </div>
  );
};

export default SkeletonCard;
