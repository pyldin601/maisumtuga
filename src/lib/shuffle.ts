/** Fisher–Yates shuffle. Returns a new array; the input is left untouched. */
export function shuffle<T>(values: readonly T[]): T[] {
  const shuffledValues = [...values];

  for (let index = shuffledValues.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledValues[index], shuffledValues[swapIndex]] = [shuffledValues[swapIndex], shuffledValues[index]];
  }

  return shuffledValues;
}
