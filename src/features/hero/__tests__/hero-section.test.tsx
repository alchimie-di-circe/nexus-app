import { render, screen } from '@testing-library/react';
import { HeroSection }    from '../components/hero-section';
import { describe, it, expect } from 'vitest';

describe('HeroSection', () => {
  it('renders the main heading', () => {
    render(<HeroSection />);
    expect(screen.getByRole('heading', { level: 1 })).toBeDefined();
  });

  it('renders CTA buttons with accessible labels', () => {
    render(<HeroSection />);
    expect(screen.getByLabelText('Explorar características')).toBeDefined();
    expect(screen.getByLabelText('Ver el código en GitHub')).toBeDefined();
  });
});
