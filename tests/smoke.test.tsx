import { render, screen } from '@testing-library/react';
import App from '../src/App';
import { PLATFORMS } from '../src/data';
import { describe, it, expect } from 'vitest';

describe('Smoke Tests', () => {
  it('renders the main title', () => {
    render(<App />);
    expect(screen.getByText(/Domine sua infraestrutura/i)).toBeInTheDocument();
  });

  it('contains the expected number of platforms', () => {
    expect(PLATFORMS.length).toBeGreaterThanOrEqual(33);
  });

  it('has valid platform data', () => {
    PLATFORMS.forEach(platform => {
      expect(platform.id).toBeDefined();
      expect(platform.name).toBeDefined();
      expect(platform.supportedDistros).toBeDefined();
    });
  });
});
