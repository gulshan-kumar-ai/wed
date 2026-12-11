import { useEffect } from 'react';

/**
 * Marks <html> with `is-scrolling` while the page is moving and for a moment after.
 * The CSS uses it to hold the small loops drawn inside SVG art (swaying garlands, the
 * peacocks' train): unlike the rest they need the main thread on every frame, which a
 * phone wants for the scroll itself. They freeze where they are and carry on after.
 */
export function useScrollingFlag() {
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      if (!timer) root.classList.add('is-scrolling');
      else clearTimeout(timer);
      timer = setTimeout(() => {
        timer = 0;
        root.classList.remove('is-scrolling');
      }, 180);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
      root.classList.remove('is-scrolling');
    };
  }, []);
}
