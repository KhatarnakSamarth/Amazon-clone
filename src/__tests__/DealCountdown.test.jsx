import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DealCountdown from '../components/DealCountdown';

describe('DealCountdown', () => {
  it('renders countdown timer label', () => {
    render(<DealCountdown />);
    expect(screen.getByText(/Ends in/i)).toBeInTheDocument();
  });
});
