import { startTransition, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useIntro } from '../intro';

/**
 * Whether a scene's ambient loops (flickering diyas, swaying garlands, petals…)
 * should run: only once the opening doors are open (the scenes behind them can't be
 * seen), while the scene is on or near the screen, and never when the visitor prefers
 * reduced motion. Infinite Framer Motion loops keep running
 * once started, so scenes remount their art with `key={String(animate)}` to stop them.
 *
 * The switch happens a quarter of a screen before the scene comes into view (and after
 * it has left), and React rebuilds the art in small steps between frames, so a scroll
 * never stalls while a large scene is swapped.
 */
export function useAmbient(ref) {
  const reduce = useReducedMotion();
  const { opened } = useIntro();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => startTransition(() => setInView(entry.isIntersecting)),
      { rootMargin: '25% 0px 25% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return inView && opened && !reduce;
}
