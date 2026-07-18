import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { useEffect, useState } from 'react';

import { firebaseAuth, googleAuthProvider } from '../../firebase.ts';
import { storageKeys } from '../../lib/storageKeys.ts';
import DockButton from '../dock/DockButton.tsx';

function readCachedIsSignedIn(): boolean {
  return window.localStorage.getItem(storageKeys.authIsSignedIn) === 'true';
}

function writeCachedIsSignedIn(isSignedIn: boolean): void {
  window.localStorage.setItem(storageKeys.authIsSignedIn, String(isSignedIn));
}

function getAuthLabel(isSignedIn: boolean, isSubmitting: boolean): string {
  if (isSubmitting) {
    return isSignedIn ? 'a sair...' : 'a entrar...';
  }

  return isSignedIn ? 'sair' : 'entrar com google';
}

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [cachedIsSignedIn, setCachedIsSignedIn] = useState(readCachedIsSignedIn);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(firebaseAuth, (nextUser) => {
      const nextIsSignedIn = Boolean(nextUser);

      setUser(nextUser);
      setCachedIsSignedIn(nextIsSignedIn);
      setIsAuthReady(true);
      writeCachedIsSignedIn(nextIsSignedIn);
    });
  }, []);

  const handleSignIn = async () => {
    setIsSubmitting(true);

    try {
      await signInWithPopup(firebaseAuth, googleAuthProvider);
    } catch {
      // The user can close the popup; keep the quiz flow unchanged.
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setIsSubmitting(true);

    try {
      await signOut(firebaseAuth);
    } catch {
      // Auth state remains authoritative via onAuthStateChanged.
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSignedIn = Boolean(user) || (!isAuthReady && cachedIsSignedIn);
  const label = getAuthLabel(isSignedIn, isSubmitting);

  return (
    <DockButton disabled={isSubmitting} label={label} onClick={isSignedIn ? handleSignOut : handleSignIn}>
      {isSignedIn ? (
        <>
          <path d="M14 4h-4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
          <path d="M11 12h10m-4-4 4 4-4 4" />
        </>
      ) : (
        <>
          <path d="M10 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
          <path d="M3 12h8m-4-4 4 4-4 4" />
        </>
      )}
    </DockButton>
  );
}
