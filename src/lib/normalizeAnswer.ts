/**
 * Normalizes a typed answer for comparison: trims surrounding whitespace,
 * lowercases with pt-PT rules, and strips diacritics (so "comecas" matches
 * "começas" and "amos" matches "ámos").
 */
export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase('pt-PT')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}
