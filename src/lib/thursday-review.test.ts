import { describe, it, expect } from 'vitest';
import { THURSDAY_REVIEW_URL } from '@/components/intake/IntakeChrome';
describe('Thursday review link', () => {
  it('is the exact scheduler URL with no query or personal data', () => {
    expect(THURSDAY_REVIEW_URL).toBe('https://hi.b3xwiser.com/schedule/6b1037fb7c322919a7f877e4');
    expect(new URL(THURSDAY_REVIEW_URL).search).toBe('');
  });
});
