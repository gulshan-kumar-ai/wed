import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Toran from '../hero/art/Toran';
import Ornament from '../ui/Ornament';
import { OmMedallion } from '../ui/SacredEmblem';
import { useAmbient } from '../../hooks/useAmbient';

/* The picture lives in public/art/village/ (relative paths, so the card also works from disk). */
const CHOWK = { webp: 'art/village/om-chowk.webp', fallback: 'art/village/om-chowk.png', width: 1386, height: 1135 };

/**
 * Our native village: Om Chowk in Chelhar, under a marigold toran in warm evening light.
 *
 * Built as a scroll stage like the other scenes (a tall section with a sticky screen inside),
 * so the chowk can later be moved around as the guest scrolls: everything is driven from `p`,
 * the scroll progress through the section (0 as the stage pins, 1 as it lets go).
 */
export default function VillageScene({ wedding }) {
  const { village } = wedding;
  const ref = useRef(null);
  const animate = useAmbient(ref);
  const [missing, setMissing] = useState(false);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  // For now a gentle arrival: the chowk rises into place and the light behind it opens up
  const chowkY = useTransform(p, [0, 0.55], ['14%', '0%']);
  const chowkScale = useTransform(p, [0, 0.55], [0.9, 1]);
  const glowScale = useTransform(p, [0.1, 0.7], [0.75, 1.1]);
  const textOpacity = useTransform(p, [0.15, 0.4], [0, 1]);
  const textY = useTransform(p, [0.15, 0.4], [24, 0]);

  if (!village) return null;

  return (
    <section ref={ref} id="village" className="relative h-[150svh] sm:h-[180svh]" aria-labelledby="village-heading">
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#FFF6E8_0%,#FBE3BF_48%,#F2C48F_100%)]">
        {/* Marigold toran along the top edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[clamp(70px,10vw,140px)]" aria-hidden="true">
          <Toran className="h-full w-full" animate={animate} />
        </div>

        {/* Heading */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-20 flex flex-col items-center px-6 pt-[max(6.5rem,15svh)] text-center sm:pt-[max(8rem,17svh)]"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-saffron-dark sm:text-[13px] rtl:text-sm rtl:tracking-normal">
            {village.eyebrow}
          </p>
          <h2 id="village-heading" dir="ltr" className="mt-3 font-display text-[clamp(2.4rem,7vw,4.2rem)] font-semibold leading-none text-crimson">
            {village.title}
          </h2>
          <p dir="ltr" className="mt-2 font-display text-[clamp(1.15rem,2.6vw,1.6rem)] italic text-charcoal">
            {village.place}
          </p>
          <Ornament className="mt-4 h-3 w-48" />
        </motion.div>

        {/* The chowk, standing on the ground line, with warm light behind it */}
        {/* Bottom room on phones keeps the plinth clear of the floating menu */}
        <div className="relative z-10 mt-auto flex w-full justify-center pb-[max(6rem,11svh)] lg:pb-[max(1.5rem,5svh)] short:pb-4">
          <motion.div
            aria-hidden="true"
            style={{ scale: glowScale, x: '-50%' }}
            className="pointer-events-none absolute bottom-[12%] left-1/2 aspect-square w-[min(120vw,90svh,900px)] rounded-full bg-[radial-gradient(circle,rgba(255,236,190,0.95)_0%,rgba(255,214,150,0.5)_38%,rgba(255,214,150,0)_68%)]"
          />
          <motion.div
            style={{ y: chowkY, scale: chowkScale, transformOrigin: '50% 100%' }}
            className="relative w-[min(88vw,calc(50svh*1.22),620px)] will-change-transform"
          >
            {/* Soft shadow where the chowk meets the ground */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[3%] left-1/2 h-[9%] w-[92%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(110,60,20,0.35)_0%,rgba(110,60,20,0)_70%)]"
            />
            {missing ? (
              <div className="flex aspect-[1386/1135] items-end justify-center pb-[8%]">
                <OmMedallion className="w-1/2" shadow="drop-shadow-[0_8px_24px_rgba(169,50,38,0.3)]" />
              </div>
            ) : (
              <picture>
                <source srcSet={CHOWK.webp} type="image/webp" />
                <img
                  src={CHOWK.fallback}
                  alt={village.alt}
                  width={CHOWK.width}
                  height={CHOWK.height}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  onError={() => setMissing(true)}
                  className="h-auto w-full drop-shadow-[0_18px_28px_rgba(110,50,20,0.28)]"
                />
              </picture>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
