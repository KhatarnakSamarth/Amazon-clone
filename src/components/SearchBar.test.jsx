import React from 'react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from './SearchBar';

describe('SearchBar', () => {
  it('accepts input and clears query via clear button', () => {
    render(
      <MemoryRouter>
        <SearchBar />
      </MemoryRouter>
    );
    const input = screen.getByLabelText('Search products');
    fireEvent.change(input, { target: { value: 'AirPods' } });
    expect(input.value).toBe('AirPods');

    fireEvent.click(screen.getByLabelText('Clear search'));
    expect(input.value).toBe('');
  });
});
