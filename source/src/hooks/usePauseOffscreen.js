import { useEffect } from 'react';

/**
 * Pauses the never-ending decorations (falling petals, twinkling lights, turning sun rays, the gold
 * shimmer on the event cards) of each part of the page while that part is well off-screen, and lets
 * them carry on as it comes back. Nothing changes on screen: the browser simply has less to redraw
 * on every frame of a scroll. Only animations that repeat forever are touched; one-off entrances are
 * left alone.
 *
 * `selector` picks the parts (e.g. 'main > *'); `deps` re-runs it when parts are added.
 */
export function usePauseOffscreen(selector, deps) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const parts = [...document.querySelectorAll(selector)];
    const paused = new Map(); // part → { anims, svgs } it paused

    const pause = (part) => {
      if (paused.has(part)) return;
      // `.amb` loops are left to CSS: their scenes drop them off-screen already, and once paused from
      // script a CSS animation no longer follows the CSS that holds it during a scroll (see useScrollingFlag)
      const anims = (part.getAnimations?.({ subtree: true }) ?? []).filter(
        (a) =>
          a.playState === 'running' &&
          a.effect?.getTiming?.().iterations === Infinity &&
          !a.effect.target?.classList?.contains('amb'),
      );
      anims.forEach((a) => a.pause());
      // SVG <animate> elements run on the time of their outermost <svg>
      const svgs = [...part.querySelectorAll('svg')].filter(
        (svg) => !svg.ownerSVGElement && svg.querySelector('animate, animateTransform, animateMotion') && !svg.animationsPaused?.(),
      );
      svgs.forEach((svg) => svg.pauseAnimations?.());
      paused.set(part, { anims, svgs });
    };

    const resume = (part) => {
      const was = paused.get(part);
      if (!was) return;
      paused.delete(part);
      was.anims.forEach((a) => {
        if (a.playState === 'paused') a.play();
      });
      was.svgs.forEach((svg) => svg.unpauseAnimations?.());
    };

    // Well ahead of the screen (half a screen above and below), so nothing is ever seen standing still
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? resume(e.target) : pause(e.target))),
      { rootMargin: '50% 0px' },
    );
    parts.forEach((part) => io.observe(part));
    return () => {
      io.disconnect();
      parts.forEach(resume);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
