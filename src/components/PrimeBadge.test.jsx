import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PrimeBadge from './PrimeBadge';

describe('PrimeBadge', () => {
  it('renders accessible prime label', () => {
    render(<PrimeBadge />);
    expect(screen.getByLabelText('Prime eligible')).toBeInTheDocument();
    expect(screen.getByText('prime')).toBeInTheDocument();
  });
});
