import { type RefObject, useEffect } from 'react';

/**
 * Calls `onDismiss` on any pointerdown outside the referenced element while
 * `isActive` is true. Pass a stable `onDismiss` (e.g. wrapped in useCallback)
 * to avoid re-subscribing on every render.
 */
export function useOutsideDismiss(ref: RefObject<HTMLElement | null>, isActive: boolean, onDismiss: () => void): void {
  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent): void => {
      if (ref.current?.contains(event.target as Node)) {
        return;
      }

      onDismiss();
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isActive, onDismiss, ref]);
}
