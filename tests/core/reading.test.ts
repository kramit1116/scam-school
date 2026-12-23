import { describe, expect, it } from 'vitest';
import { reading, sentences } from '../../src/core/reading.ts';

describe('reading level', () => {
  it('splits Hindi and English sentences', () => {
    expect(sentences('फ़ोन काटें। फिर पूछें।')).toHaveLength(2);
    expect(sentences('Ring cybercrime.gov.in now. Do it!')).toHaveLength(2);
  });
  it.each(['hi', 'en'] as const)('%s: short sentences, none over 18 words', (lang) => {
    const r = reading(lang);
    expect(r.average).toBeLessThanOrEqual(10);
    expect(r.longest.words, r.longest.text).toBeLessThanOrEqual(18);
  });
});
