import React, { useState } from 'react';
import { Package } from 'lucide-react';

const ProductImage = ({ src, alt = '', className = '', loading = 'lazy' }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 text-gray-300 ${className}`}
        role="img"
        aria-label={alt || 'Product image unavailable'}
      >
        <Package className="w-10 h-10" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default ProductImage;
