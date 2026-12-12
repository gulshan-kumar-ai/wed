import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const Chevron = ({ back }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${back ? 'rotate-180' : ''} rtl:-scale-x-100`} aria-hidden="true">
    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Shared horizontal snap carousel with responsive 1/2/3-up stepping, arrow buttons, and dots.
 * Computes reachable scroll stops from the actual scrollable width so every arrow click advances
 * smoothly by one card and every dot corresponds to a distinct stop in both LTR and RTL.
 */
export default function CardCarousel({ labelledBy, label, count, itemLabels, prevLabel, nextLabel, children }) {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const [state, setState] = useState({ active: 0, stops: 1, start: true, end: false, fits: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const items = list.children;
      const room = Math.max(0, list.scrollWidth - list.clientWidth);
      const fits = room < 4;
      let step = 0;
      if (items.length >= 2) {
        const r0 = items[0].getBoundingClientRect();
        const r1 = items[1].getBoundingClientRect();
        step = Math.abs(r1.left - r0.left);
      }
      const stops = !fits && step > 0 ? Math.max(2, Math.min(count, Math.round(room / step) + 1)) : 1;
      const at = Math.abs(list.scrollLeft);
      const unit = stops > 1 ? room / (stops - 1) : 1;
      const active = stops > 1 ? Math.min(stops - 1, Math.max(0, Math.round(at / unit))) : 0;
      setState({
        active,
        stops,
        start: at < 4,
        end: at > room - 4,
        fits,
      });
    };

    const later = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    list.addEventListener('scroll', later, { passive: true });
    const resize = new ResizeObserver(later);
    resize.observe(list);
    return () => {
      list.removeEventListener('scroll', later);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const show = (i) => {
    const list = listRef.current;
    if (!list) return;
    const room = Math.max(0, list.scrollWidth - list.clientWidth);
    const { stops } = state;
    const next = Math.max(0, Math.min(stops - 1, i));
    const target = stops > 1 ? (next === stops - 1 ? room : (room * next) / (stops - 1)) : 0;
    const rtl = getComputedStyle(list).direction === 'rtl';
    list.scrollTo({ left: rtl ? -target : target, behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow =
    'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/70 bg-ivory text-crimson shadow-sm transition hover:bg-gold-pale focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron disabled:opacity-35';

  return (
    <div>
      {/* Soft ivory fade on each edge so the next card peeks in cleanly */}
      <div
        className="relative -mx-5 sm:-mx-8"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)',
        }}
      >
        <ol
          ref={listRef}
          aria-labelledby={labelledBy}
          aria-label={labelledBy ? undefined : label}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-4 pt-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:scroll-px-8 sm:px-8 md:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </ol>
      </div>
      {!state.fits && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button type="button" className={arrow} onClick={() => show(state.active - 1)} disabled={state.start} aria-label={prevLabel}>
            <Chevron back />
          </button>
          <div className="flex items-center">
            {Array.from({ length: state.stops }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => show(i)}
                aria-label={itemLabels?.[i] ?? `${i + 1}`}
                aria-current={i === state.active ? 'true' : undefined}
                className="group grid h-11 w-6 place-items-center focus:outline-none"
              >
                <span
                  className={`block h-2 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-saffron ${
                    i === state.active ? 'w-5 bg-crimson' : 'w-2 bg-gold/70'
                  }`}
                />
              </button>
            ))}
          </div>
          <button type="button" className={arrow} onClick={() => show(state.active + 1)} disabled={state.end} aria-label={nextLabel}>
            <Chevron />
          </button>
        </div>
      )}
    </div>
  );
}
