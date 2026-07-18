import { useEffect, useState } from 'react';

/**
 * Reveals `text` one character at a time and returns the number of currently
 * visible characters. Shows the full text immediately when the user prefers
 * reduced motion.
 */
export function useTypewriter(text: string, speed: number): number {
  const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [visibleLength, setVisibleLength] = useState(() => (shouldReduceMotion ? text.length : 0));

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setVisibleLength((length) => {
        if (length >= text.length) {
          window.clearInterval(intervalId);
          return length;
        }

        return length + 1;
      });
    }, speed);

    return () => window.clearInterval(intervalId);
  }, [shouldReduceMotion, speed, text.length]);

  return visibleLength;
}
