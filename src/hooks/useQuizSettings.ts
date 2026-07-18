import { useCallback, useState } from 'react';

import type { QuizVerbType, VerbTimeShortName } from '../data/verbTypes.ts';
import {
  readQuizVerbTimes,
  readQuizVerbType,
  writeQuizVerbTimes,
  writeQuizVerbType,
} from '../services/quizSettings.ts';

interface QuizSettings {
  quizVerbTimes: readonly VerbTimeShortName[];
  quizVerbType: QuizVerbType;
  setQuizVerbTimes(nextQuizVerbTimes: readonly VerbTimeShortName[]): void;
  setQuizVerbType(nextQuizVerbType: QuizVerbType): void;
}

/** Quiz settings as React state, written through to localStorage. */
export function useQuizSettings(): QuizSettings {
  const [quizVerbType, setQuizVerbTypeState] = useState(readQuizVerbType);
  const [quizVerbTimes, setQuizVerbTimesState] = useState(readQuizVerbTimes);

  const setQuizVerbType = useCallback((nextQuizVerbType: QuizVerbType): void => {
    setQuizVerbTypeState(nextQuizVerbType);
    writeQuizVerbType(nextQuizVerbType);
  }, []);

  const setQuizVerbTimes = useCallback((nextQuizVerbTimes: readonly VerbTimeShortName[]): void => {
    setQuizVerbTimesState(nextQuizVerbTimes);
    writeQuizVerbTimes(nextQuizVerbTimes);
  }, []);

  return { quizVerbTimes, quizVerbType, setQuizVerbTimes, setQuizVerbType };
}
