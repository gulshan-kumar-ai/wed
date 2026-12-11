import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ArtLayer from '../layout/ArtLayer';
import DuskSkyArt from './art/DuskSkyArt';
import PavilionPondArt from './art/PavilionPondArt';
import LotusForegroundArt from './art/LotusForegroundArt';
import Elephant from './art/Elephant';
import Countdown from './Countdown';
import Ornament from '../ui/Ornament';
import ShareButton from '../ui/ShareButton';
import { OmMedallion, Swastika } from '../ui/SacredEmblem';
import { useAmbient } from '../../hooks/useAmbient';
import { useIsSmallScreen } from '../../hooks/useMediaQuery';
import { useLanguage } from '../../i18n';
import { artwork } from '../../config/artwork';

/* Elephants stand on the near banks, about 700 art units out from centre on desktop. */
const elephantBox = {
  '--ew': 'min(calc(var(--u) * 400), 34vw)',
  width: 'var(--ew)',
  bottom: '-1%',
};
const ELEPHANT_INSET = 'clamp(-4vw, calc(50% - var(--u) * 720), 6%)';

/**
 * Closing scene — a lit temple pavilion over a lotus pond at dusk, floating
 * diyas, elephants framing the sides, the live countdown and the family blessing.
 */
export default function FinaleScene({ wedding }) {
  const ref = useRef(null);
  const animate = useAmbient(ref);
  const small = useIsSmallScreen();
  const animateBig = animate && !small;
  const f = artwork.finale;
  const { finale, couples, footer, music } = wedding;
  const { t } = useLanguage();

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const skyY = useTransform(p, [0, 1], ['-6%', '0%']);
  const pondY = useTransform(p, [0, 1], ['5%', '0%']);
  const lotusY = useTransform(p, [0, 1], ['12%', '0%']);
  const leftX = useTransform(p, [0.2, 1], ['-35%', '0%']);
  const rightX = useTransform(p, [0.2, 1], ['35%', '0%']);
  const textY = useTransform(p, [0.3, 1], [40, 0]);
  // Readable from the first moment it is on screen (at least 0.85), clearing as the scene settles
  const textOpacity = useTransform(p, [0.35, 0.75], [0.85, 1]);

  return (
    <section
      ref={ref}
      className="stage relative flex min-h-[max(100svh,560px)] w-full flex-col overflow-hidden bg-[#1A0810] sm:min-h-[max(100svh,640px)]"
      aria-labelledby="finale-heading"
    >
      <ArtLayer image={f.sky} style={{ y: skyY }}>
        <DuskSkyArt animate={animateBig} />
      </ArtLayer>
      {/* Pavilion, pond and lotuses sit lower than the sky so the countdown has open sky above them */}
      <div className="absolute inset-x-0 bottom-0 top-[20%]">
        <ArtLayer image={f.pavilion} style={{ y: pondY }}>
          {/* The pond fills a phone screen: its shimmer would repaint all of it on every frame */}
          <PavilionPondArt animate={animateBig} />
          {/* …so on phones a soft band of evening light glides over the water instead, moved by the GPU.
              The water starts at art row 660 of 900, i.e. 73% down this layer. */}
          {animate && small && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[73%] overflow-hidden">
              <div
                className="amb amb-sweep absolute inset-y-0 left-0 w-[55%] bg-[linear-gradient(100deg,rgba(255,217,160,0)_0%,rgba(255,217,160,0.18)_50%,rgba(255,217,160,0)_100%)]"
                style={{ '--dur': '11s', '--delay': '1s' }}
              />
            </div>
          )}
        </ArtLayer>
        <ArtLayer image={f.foreground} style={{ y: lotusY }}>
          <LotusForegroundArt animate={animateBig} />
        </ArtLayer>
      </div>

      <motion.div className="pointer-events-none absolute" style={{ ...elephantBox, left: ELEPHANT_INSET, x: leftX }} aria-hidden="true">
        {f.elephant ? <img src={f.elephant} alt="" className="h-auto w-full" /> : <Elephant className="h-auto w-full" animate={animate} />}
      </motion.div>
      <motion.div className="pointer-events-none absolute" style={{ ...elephantBox, right: ELEPHANT_INSET, x: rightX }} aria-hidden="true">
        {f.elephant ? (
          <img src={f.elephant} alt="" className="h-auto w-full -scale-x-100" />
        ) : (
          <Elephant className="h-auto w-full" animate={animate} flip />
        )}
      </motion.div>

      {/* Countdown over the twilight sky, blessing above the elephants: one column, so on a short or
          narrow phone (or with large text) the scene grows taller rather than the two overlapping */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-between gap-6 px-4 pb-[calc(34vw*0.81+0.25rem)] pt-[max(4.5rem,8svh)] lg:pb-[max(1rem,3svh)] short:pb-4">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="flex w-full flex-col items-center text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-saffron-light sm:text-[13px]">{finale.eyebrow}</p>
          <h2 id="finale-heading" className="mt-3 max-w-5xl font-display text-[clamp(1.9rem,4.6vw,3.2rem)] font-semibold leading-[1.08] text-ivory">
            {finale.title}
          </h2>
          {finale.subtitle && (
            <p className="mt-2 font-display text-[clamp(1.1rem,2.4vw,1.5rem)] italic text-gold-light">{finale.subtitle}</p>
          )}
          <div className="mt-[clamp(1rem,3svh,2rem)] w-full">
            <Countdown target={finale.countdownTo} arrivedMessage={finale.arrivedMessage} timeZone={wedding.timeZone} />
          </div>
        </motion.div>

        {/* Closing blessing + couple names + share */}
        <motion.div style={{ opacity: textOpacity }} className="flex justify-center">
          {/* A solid card, so the fairy lights strung across the pavilion never run through the words */}
          <div className="flex w-full max-w-[26rem] flex-col items-center rounded-[1.75rem] border border-gold/40 bg-[rgba(42,15,20,0.95)] px-5 py-5 min-[360px]:px-6 text-center shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:px-10 md:bg-[rgba(42,15,20,0.72)] md:backdrop-blur-sm">
            <Ornament className="h-2.5 w-36" />
            <p className="mt-2 font-display text-base italic text-ivory/90 sm:text-lg">{finale.regards}</p>
            <p className="mt-0.5 text-balance font-display text-[clamp(1.3rem,3.2vw,2rem)] font-semibold leading-tight text-gold-light">{finale.family}</p>

            <div className="mt-3 h-px w-28 bg-gold/30" />

            <div className="mt-3 flex items-center gap-3">
              <Swastika className="h-3 w-3 text-gold/70" />
              <OmMedallion className="h-8 w-8" />
              <Swastika className="h-3 w-3 text-gold/70" />
            </div>
            {/* One couple per line on a phone, side by side when there is room; never broken mid-couple */}
            <p dir="ltr" className="mt-2 flex flex-col items-center font-display text-[clamp(1.05rem,2.4vw,1.4rem)] font-semibold leading-snug text-gold-light sm:flex-row sm:gap-3">
              <span className="whitespace-nowrap">
                {couples[0].groom} &amp; {couples[0].bride}
              </span>
              <span aria-hidden="true" className="my-1 h-1.5 w-1.5 rotate-45 bg-gold/70 sm:my-0" />
              <span className="whitespace-nowrap">
                {couples[1].groom} &amp; {couples[1].bride}
              </span>
            </p>
            {footer?.hashtag && (
              <p dir="ltr" className="mt-2.5 font-sans text-xs font-semibold tracking-[0.18em] text-saffron-light">
                {footer.hashtag}
              </p>
            )}
            <div className="mt-3">
              <ShareButton wedding={wedding} />
            </div>
            {music?.credit && (
              <p className="mt-4 max-w-[22rem] font-sans text-[11px] leading-relaxed text-ivory/50">
                {t('musicCredit')}:{' '}
                <a href={music.credit.source} target="_blank" rel="noopener noreferrer" className="underline decoration-ivory/25 underline-offset-2 hover:text-ivory">
                  <bdi>{music.credit.title}</bdi>
                </a>{' '}
                · <bdi>{music.credit.artist}</bdi> ·{' '}
                <a href={music.credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline decoration-ivory/25 underline-offset-2 hover:text-ivory">
                  {music.credit.license}
                </a>{' '}
                ({t('edited')})
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
