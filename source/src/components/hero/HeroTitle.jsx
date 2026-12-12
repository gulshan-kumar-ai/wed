import { motion } from 'framer-motion';
import SacredEmblem from '../ui/SacredEmblem';
import Ornament from '../ui/Ornament';
import WeddingDays from '../ui/WeddingDays';
import { brideFormal, brideFull, groomFormal, groomFull } from '../ui/names';
import { useLanguage } from '../../i18n';
import { useIntro } from '../../intro';

const isDevanagari = (s) => /[ऀ-ॿ]/.test(s);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const rise = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  // Clear the filter once risen: even blur(0px) left in place made the turning Om medallion
  // inside redraw the whole title on every frame.
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, transitionEnd: { filter: 'none' } },
};

/** Honorific (Dr., Engr.) set before the full name; names stay left-to-right in every language. */
function Name({ title, name }) {
  return (
    <span dir="ltr" className="text-halo max-w-full text-balance font-display font-semibold leading-[1.06] text-crimson">
      {title && <span className="mr-[0.22em] text-[0.7em] font-medium text-saffron-dark">{title}</span>}
      {name}
    </span>
  );
}

function Couple({ couple, weds }) {
  return (
    <motion.span variants={rise} className="flex flex-col items-center">
      <Name title={couple.groomTitle} name={groomFull(couple)} />
      <span className="text-halo my-[0.04em] font-display text-[0.5em] font-medium italic leading-tight text-saffron-dark rtl:text-[0.62em]">{weds}</span>
      <Name title={couple.brideTitle} name={brideFull(couple)} />
    </motion.span>
  );
}

/** Emblem, subtitle, the two couples' names, where the celebrations begin and the two wedding days. */
export default function HeroTitle({ wedding, style }) {
  const { t } = useLanguage();
  const { opened } = useIntro();
  const { invocation, subtitle, couples, startLine, emblem } = wedding;
  const [first, second] = couples;

  return (
    <motion.div
      data-hero-title=""
      style={style}
      className="absolute inset-x-0 top-0 z-20 flex w-full max-w-full flex-col items-center overflow-x-clip px-3 pt-[max(3.75rem,8.5svh)] text-center will-change-transform sm:px-5 sm:pt-[clamp(64px,10svh,112px)] short:pt-[13svh]"
    >
      {/* Soft ivory halo keeps text legible over the art */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[8svh] -z-10 h-[66svh] w-[min(980px,130vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(253,248,240,0.74)_0%,rgba(253,248,240,0.42)_45%,rgba(253,248,240,0)_70%)]"
      />

      <motion.div variants={container} initial="hidden" animate={opened ? 'show' : 'hidden'} className="flex w-full max-w-full flex-col items-center">
        <motion.div variants={rise}>
          <SacredEmblem om={emblem.om} swastika={emblem.swastika} />
        </motion.div>

        {invocation && (
          <motion.p
            variants={rise}
            dir="ltr"
            className={`text-halo mt-[1.4svh] text-crimson-dark ${
              isDevanagari(invocation)
                ? 'font-deva text-[clamp(0.9rem,2svh,1.05rem)] tracking-wide'
                : 'font-display text-[clamp(1rem,2.4svh,1.25rem)] font-semibold tracking-[0.12em]'
            }`}
            lang={isDevanagari(invocation) ? 'sa' : undefined}
          >
            {invocation}
          </motion.p>
        )}

        <motion.p
          variants={rise}
          className="text-halo mt-[1.6svh] font-caps text-[clamp(0.78rem,1.7svh,0.95rem)] font-semibold uppercase tracking-[0.3em] text-saffron-dark rtl:font-display rtl:text-[clamp(1.1rem,2.5svh,1.35rem)]"
        >
          {subtitle}
        </motion.p>

        {/* Full names with honorifics scale cleanly across 320px phones, tablets, and desktops without clipping */}
        <h1 className="mt-[1.6svh] flex w-full max-w-[96vw] flex-col items-center text-[clamp(1.22rem,min(5.2vw,4.1svh),2.3rem)] lg:flex-row lg:items-center lg:justify-center lg:gap-[0.42em] lg:text-[clamp(1.85rem,min(2.7vw,6svh),3.5rem)] short:flex-row short:items-center short:justify-center short:gap-[0.45em] short:text-[clamp(1rem,5.2svh,1.6rem)]">
          <span className="sr-only">
            {groomFormal(first)} {t('weds')} {brideFormal(first)}, {groomFormal(second)} {t('weds')} {brideFormal(second)}
          </span>
          <span aria-hidden="true" className="contents">
            <Couple couple={first} weds={t('weds')} />
            <motion.span
              variants={rise}
              className="gold-foil my-[0.12em] font-display text-[1em] font-medium italic leading-none lg:my-0 lg:text-[1.25em] short:my-0 short:text-[1.25em]"
            >
              &amp;
            </motion.span>
            <Couple couple={second} weds={t('weds')} />
          </span>
        </h1>

        <motion.div variants={rise} className="mt-[1.6svh] flex w-full max-w-full flex-col items-center px-2 [@media(max-height:640px)]:mt-[1svh]">
          <Ornament className="h-3 w-[min(240px,60vw)] short:hidden" />
          <p className="text-halo mt-[1.2svh] max-w-full text-balance font-display text-[clamp(1rem,min(4.4vw,2.6svh),1.5rem)] font-medium italic leading-snug text-charcoal [@media(max-height:640px)]:mt-[0.8svh]">{startLine}</p>
          {/* The two weddings, one line each (side by side on phones held sideways) */}
          <WeddingDays
            wedding={wedding}
            className="text-halo mt-[0.6svh] max-w-full font-sans text-[clamp(0.75rem,min(3.3vw,1.8svh),0.95rem)] font-semibold text-charcoal-soft rtl:text-[clamp(0.9rem,2svh,1.1rem)] short:flex-row short:gap-x-[1.4em]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
