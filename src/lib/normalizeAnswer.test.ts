import { describe, expect, it } from 'vitest';

import { normalizeAnswer } from './normalizeAnswer.ts';

describe('normalizeAnswer', () => {
  it('trims surrounding whitespace', () => {
    expect(normalizeAnswer('  falo ')).toBe('falo');
  });

  it('lowercases the answer', () => {
    expect(normalizeAnswer('Falo')).toBe('falo');
  });

  it('strips accents and cedillas', () => {
    expect(normalizeAnswer('falámos')).toBe('falamos');
    expect(normalizeAnswer('começas')).toBe('comecas');
    expect(normalizeAnswer('pôs')).toBe('pos');
    expect(normalizeAnswer('vêm')).toBe('vem');
  });

  it('keeps interior spaces intact', () => {
    expect(normalizeAnswer('não te deites')).toBe('nao te deites');
  });
});
