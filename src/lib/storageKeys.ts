/**
 * Every localStorage/sessionStorage key the app persists.
 * Key values are load-bearing — changing one orphans existing user data.
 */
export const storageKeys = {
  authIsSignedIn: 'maisumtuga.auth.isSignedIn',
  fryHintPeekCount: 'maisumtuga.fry.hintPeekCount',
  fryShown: 'maisumtuga.fry.shown',
  legacyLeitnerProgress: 'leitner-progress',
  quizVerbTimes: 'quizVerbTimes',
  quizVerbType: 'quizVerbType',
  verbReviewSchedules: 'verbReviewSchedules',
} as const;
