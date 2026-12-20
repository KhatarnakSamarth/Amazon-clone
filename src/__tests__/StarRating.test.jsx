import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StarRating from '../components/StarRating';

describe('StarRating', () => {
  it('renders accessible rating label and review count', () => {
    render(<StarRating rating={4.5} reviewCount={1234} showValue />);
    expect(screen.getByLabelText('Rated 4.5 out of 5 stars')).toBeInTheDocument();
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('(1,234)')).toBeInTheDocument();
  });
});
