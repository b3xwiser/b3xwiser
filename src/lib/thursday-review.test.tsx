import { describe, it, expect } from 'vitest';
import { THURSDAY_REVIEW_URL } from '@/components/intake/IntakeChrome';
describe('Thursday review link', () => {
  it('is the exact scheduler URL with no query or personal data', () => {
    expect(THURSDAY_REVIEW_URL).toBe('https://hi.b3xwiser.com/schedule/6b1037fb7c322919a7f877e4');
    expect(new URL(THURSDAY_REVIEW_URL).search).toBe('');
  });
});

import { render, screen } from '@testing-library/react';
import { ThankYou } from '@/components/intake/IntakeChrome';
describe('success screen scheduler', () => {
  it('embeds the scheduler with a titled iframe, fixed URL and a fallback link', () => {
    render(<ThankYou />);
    const frame = screen.getByTitle('B3xWiser Intake Review scheduler');
    expect(frame.getAttribute('src')).toBe(THURSDAY_REVIEW_URL);
    expect(screen.getByRole('link', { name: 'Open it in a new tab' }).getAttribute('href')).toBe(THURSDAY_REVIEW_URL);
  });
});
