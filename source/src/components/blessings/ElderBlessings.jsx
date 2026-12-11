import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import { DiyaDefs, DiyaGlyph, useDiyaIds } from '../hero/art/Diya';

/**
 * A short, respectful section between the mandap passage and Meet the Couples: a single lit
 * diya over a maroon-night background, with "With the eternal blessings of…" in the guest's
 * language. The two grandfathers' names are set in wedding.elders (wedding.js) and shown
 * exactly as written there in every language (names stay in English letters).
 */
export default function ElderBlessings({ wedding }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const ids = useDiyaIds();
  const elders = wedding.elders;
  if (!elders?.paternal || !elders?.maternal) return null;

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-maroon-night px-5 py-14 text-ivory sm:px-8 sm:py-20"
      aria-labelledby="blessings-heading"
    >
      {/* Soft ivory tint behind the diya so the flame reads warmly against the dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,224,160,0.25)_0%,rgba(255,224,160,0)_60%)]"
      />
      <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
        <svg viewBox="-40 -50 80 80" className="h-24 w-auto" aria-hidden="true">
          <defs>
            <DiyaDefs ids={ids} />
          </defs>
          <DiyaGlyph ids={ids} animate={!reduce} seed={1} scale={0.9} />
        </svg>
        <h2 id="blessings-heading" className="mt-4 font-display text-[clamp(1.1rem,3.4vw,1.35rem)] font-semibold tracking-wide text-gold-light">
          {t('blessingsTitle')}
        </h2>
        <p className="mt-3 max-w-[32ch] font-display text-balance text-[clamp(1.1rem,4vw,1.5rem)] italic leading-snug text-ivory">
          {t('blessingsBody', { paternal: elders.paternal, maternal: elders.maternal })}
        </p>
      </div>
    </section>
  );
}
