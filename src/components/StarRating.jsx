import React from 'react';
import { Star } from 'lucide-react';
import { formatCount } from '../utils/formatters';

const StarRating = ({ rating = 0, reviewCount, size = 'sm', showValue = false }) => {
  const iconClass =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const textClass =
    size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rating >= star - 0.25;
          return (
            <Star
              key={star}
              className={`${iconClass} ${
                filled
                  ? 'fill-[#ffa41c] text-[#ffa41c]'
                  : 'fill-gray-200 text-gray-300'
              }`}
            />
          );
        })}
      </div>
      {showValue && (
        <span className={`${textClass} font-medium text-[#0f1111]`}>
          {Number(rating).toFixed(1)}
        </span>
      )}
      {typeof reviewCount === 'number' && (
        <span className={`${textClass} text-[#007185] hover:text-[#c45500]`}>
          ({formatCount(reviewCount)})
        </span>
      )}
    </div>
  );
};

export default StarRating;
