import { quizVerbTimeOptions } from '../data/verbTime.ts';
import type { QuizVerbType, VerbTimeShortName } from '../data/verbTypes.ts';
import { storageKeys } from '../lib/storageKeys.ts';

export function readQuizVerbType(): QuizVerbType {
  const storedVerbType = localStorage.getItem(storageKeys.quizVerbType);

  if (storedVerbType === 'regular' || storedVerbType === 'irregular' || storedVerbType === 'both') {
    return storedVerbType;
  }

  return 'both';
}

export function writeQuizVerbType(verbType: QuizVerbType): void {
  localStorage.setItem(storageKeys.quizVerbType, verbType);
}

function isQuizVerbTime(value: string): value is VerbTimeShortName {
  return quizVerbTimeOptions.some((time) => time === value);
}

export function readQuizVerbTimes(): readonly VerbTimeShortName[] {
  const storedVerbTimes = localStorage.getItem(storageKeys.quizVerbTimes);

  if (!storedVerbTimes) {
    return quizVerbTimeOptions;
  }

  const parsedVerbTimes = JSON.parse(storedVerbTimes) as unknown;

  if (!Array.isArray(parsedVerbTimes)) {
    return quizVerbTimeOptions;
  }

  const verbTimes = parsedVerbTimes.filter((value): value is VerbTimeShortName => {
    return typeof value === 'string' && isQuizVerbTime(value);
  });

  return verbTimes.length > 0 ? verbTimes : quizVerbTimeOptions;
}

export function writeQuizVerbTimes(verbTimes: readonly VerbTimeShortName[]): void {
  localStorage.setItem(storageKeys.quizVerbTimes, JSON.stringify(verbTimes));
}
