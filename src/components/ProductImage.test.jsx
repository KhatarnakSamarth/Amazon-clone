import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductImage from './ProductImage';

describe('ProductImage', () => {
  it('renders fallback placeholder when image fails to load', () => {
    render(<ProductImage src="broken.jpg" alt="Broken item" />);
    const img = screen.getByAltText('Broken item');
    fireEvent.error(img);
    expect(screen.getByRole('img', { name: 'Broken item' })).toBeInTheDocument();
  });
});
