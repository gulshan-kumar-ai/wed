import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import ScallopedFrame from '../ui/ScallopedFrame';

const Chevron = ({ back }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${back ? 'rotate-180' : ''} rtl:-scale-x-100`} aria-hidden="true">
    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Saat Vachan: the seven promises spoken during the phere, one card each, swipeable on phones
 * and navigated with arrows/dots on desktop & tablets.
 */
export default function SaatVachanSection() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });

  const vachans = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    n,
    title: t(`vachan${n}Title`),
    meaning: t(`vachan${n}Meaning`),
  }));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(list.children).forEach((item, i) => {
        const r = item.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - middle);
        if (d < distance) {
          distance = d;
          nearest = i;
        }
      });
      setActive(nearest);
      const room = list.scrollWidth - list.clientWidth;
      const at = Math.abs(list.scrollLeft);
      setEdges({ start: at < 4, end: at > room - 4, fits: room < 4 });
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
  }, []);

  const show = (i) => {
    const list = listRef.current;
    const item = list?.children[Math.max(0, Math.min(vachans.length - 1, i))];
    if (!item) return;
    const box = list.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    list.scrollBy({ left: r.left + r.width / 2 - (box.left + box.width / 2), behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow = 'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/70 bg-ivory text-crimson shadow-sm transition hover:bg-gold-pale focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron disabled:opacity-35';

  return (
    <section id="saat-vachan" className="relative bg-ivory-deep px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="saat-vachan-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="saat-vachan-heading" eyebrow={t('saatVachanEyebrow')} title={t('saatVachanTitle')} intro={t('saatVachanIntro')} />
        <div
          className="relative -mx-5 mt-8 sm:-mx-8"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 20px, #000 calc(100% - 20px), transparent 100%)',
          }}
        >
          <ol
            ref={listRef}
            aria-label={t('saatVachanTitle')}
            tabIndex={0}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-3 pt-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:scroll-px-8 sm:px-8 md:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {vachans.map((v) => (
              <li
                key={v.n}
                className="flex w-[calc(100%-1.75rem)] max-w-[22rem] shrink-0 snap-center md:w-[calc((100%-1.5rem)/2)] md:max-w-none lg:w-[calc((100%-3rem)/3)]"
              >
                <ScallopedFrame className="h-full w-full md:transition-transform md:duration-300 md:hover:-translate-y-1" contentClassName="flex h-full flex-col items-center justify-center px-7 pb-10 pt-9 text-center sm:px-8">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold bg-sindoor font-display text-2xl font-semibold text-ivory shadow-[0_6px_14px_rgba(158,27,50,0.3)]">
                    {v.n}
                  </span>
                  <h3 className="mt-4 font-display text-[1.35rem] font-semibold leading-tight text-crimson">{v.title}</h3>
                  <p className="mt-3 font-sans text-[15px] font-medium leading-snug text-charcoal">{v.meaning}</p>
                </ScallopedFrame>
              </li>
            ))}
          </ol>
        </div>
        {!edges.fits && (
          <div className="mt-3 flex items-center justify-center gap-2">
            <button type="button" className={arrow} onClick={() => show(active - 1)} disabled={edges.start} aria-label={t('prevCeremony')}>
              <Chevron back />
            </button>
            <div className="flex items-center">
              {vachans.map((v, i) => (
                <button
                  key={v.n}
                  type="button"
                  onClick={() => show(i)}
                  aria-label={`${v.n}. ${v.title}`}
                  aria-current={i === active ? 'true' : undefined}
                  className="group grid h-11 w-6 place-items-center focus:outline-none"
                >
                  <span
                    className={`block h-2 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-saffron ${i === active ? 'w-5 bg-crimson' : 'w-2 bg-gold/70'}`}
                  />
                </button>
              ))}
            </div>
            <button type="button" className={arrow} onClick={() => show(active + 1)} disabled={edges.end} aria-label={t('nextCeremony')}>
              <Chevron />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
