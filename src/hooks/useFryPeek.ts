import { useState } from 'react';

import { storageKeys } from '../lib/storageKeys.ts';

const hintPeekThreshold = 5;

function readSessionNumber(key: string): number {
  const value = Number(window.sessionStorage.getItem(key));

  return Number.isFinite(value) ? value : 0;
}

interface FryPeekState {
  isFryVisible: boolean;
  registerHintPeek(): void;
}

/**
 * Easter egg: after enough translation-hint peeks in one browser session,
 * Fry peeks in from the corner — exactly once.
 */
export function useFryPeek(): FryPeekState {
  const [isFryVisible, setIsFryVisible] = useState(false);

  function registerHintPeek(): void {
    if (window.sessionStorage.getItem(storageKeys.fryShown) === 'true') {
      return;
    }

    const nextHintPeekCount = readSessionNumber(storageKeys.fryHintPeekCount) + 1;

    window.sessionStorage.setItem(storageKeys.fryHintPeekCount, String(nextHintPeekCount));

    if (nextHintPeekCount >= hintPeekThreshold) {
      window.sessionStorage.setItem(storageKeys.fryShown, 'true');
      setIsFryVisible(true);
    }
  }

  return { isFryVisible, registerHintPeek };
}
