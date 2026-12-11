import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Toran from '../hero/art/Toran';
import { OmMedallion } from '../ui/SacredEmblem';
import { useAmbient } from '../../hooks/useAmbient';

/* Two views of the chowk in public/art/village/ (relative paths, so the card also works from disk) */
const TOP = { webp: 'art/village/om-chowk-top.webp', fallback: 'art/village/om-chowk-top.png', width: 1240, height: 1122 };
const FRONT = { webp: 'art/village/om-chowk.webp', fallback: 'art/village/om-chowk.png', width: 1240, height: 1015 };

function View({ image, alt, onError }) {
  return (
    <picture>
      <source srcSet={image.webp} type="image/webp" />
      <img
        src={image.fallback}
        alt={alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        draggable="false"
        onError={onError}
        className="h-auto w-full drop-shadow-[0_18px_28px_rgba(110,50,20,0.28)]"
      />
    </picture>
  );
}

/**
 * Our native village: Om Chowk in Chelhar, told by the camera alone.
 *
 * As the page arrives the camera comes down from above onto the chowk (the view that shows its
 * top); then, while the screen holds, it circles round to the front and settles in close.
 * A tall section with a sticky screen inside: `enter` runs while the section scrolls into view,
 * `p` while it is pinned. Only transforms and opacity move, so phones stay smooth.
 */
export default function VillageScene({ wedding }) {
  const { village } = wedding;
  const ref = useRef(null);
  const animate = useAmbient(ref);
  const [missing, setMissing] = useState(false);

  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // 1 · Down from above onto the top view
  const descendY = useTransform(enter, [0, 1], ['-45%', '0%']);
  const descendScale = useTransform(enter, [0, 1], [1.35, 1]);
  const topFade = useTransform(enter, [0.1, 0.55], [0, 1]);

  // 2 · Round the chowk: the top view swings away to one side as the front view swings in from the other
  const topX = useTransform(p, [0.12, 0.62], ['0%', '-42%']);
  const topTurn = useTransform(p, [0.12, 0.62], [0, 48]);
  // A short hand-over in mid-turn, so the two views never hang over each other as a double image
  const topOut = useTransform(p, [0.36, 0.44], [1, 0]);
  const frontX = useTransform(p, [0.12, 0.62], ['42%', '0%']);
  const frontTurn = useTransform(p, [0.12, 0.62], [-48, 0]);
  const frontIn = useTransform(p, [0.34, 0.42], [0, 1]);

  // 3 · Settle at the front, coming in a little closer
  const frontScale = useTransform(p, [0.12, 0.62, 1], [0.9, 1, 1.08]);
  const glowScale = useTransform(p, [0, 1], [0.8, 1.15]);

  if (!village) return null;

  return (
    <section ref={ref} id="village" className="relative h-[260svh] sm:h-[300svh]" aria-labelledby="village-heading">
      <h2 id="village-heading" className="sr-only">
        {village.title}, {village.place}: {village.eyebrow}
      </h2>
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#FFF6E8_0%,#FBE3BF_48%,#F2C48F_100%)]">
        {/* Marigold toran along the top edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[clamp(70px,10vw,140px)]" aria-hidden="true">
          <Toran className="h-full w-full" animate={animate} />
        </div>

        {/* Warm light behind the chowk */}
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, x: '-50%', y: '-50%' }}
          className="pointer-events-none absolute left-1/2 top-[55%] aspect-square w-[min(130vw,100svh,1000px)] rounded-full bg-[radial-gradient(circle,rgba(255,236,190,0.95)_0%,rgba(255,214,150,0.5)_38%,rgba(255,214,150,0)_68%)]"
        />

        {/* The chowk, centred between the toran and the floating menu */}
        <div className="relative z-10 flex w-full justify-center pb-[max(5rem,9svh)] pt-[clamp(70px,10vw,140px)] short:pb-4 short:pt-12">
          <motion.div
            style={{ y: descendY, scale: descendScale, transformOrigin: '50% 100%' }}
            className="relative w-[min(94vw,calc(58svh*1.22),720px)] will-change-transform [perspective:1400px]"
          >
            {/* Soft shadow where the chowk meets the ground */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[3%] left-1/2 h-[9%] w-[92%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(110,60,20,0.35)_0%,rgba(110,60,20,0)_70%)]"
            />

            {missing ? (
              <div className="flex aspect-[1240/1015] items-end justify-center pb-[8%]">
                <OmMedallion className="w-1/2" shadow="drop-shadow-[0_8px_24px_rgba(169,50,38,0.3)]" />
              </div>
            ) : (
              <>
                {/* Front view: lays out the box, and is where the camera comes to rest */}
                <motion.div
                  style={{ x: frontX, rotateY: frontTurn, scale: frontScale, opacity: frontIn, transformOrigin: '50% 100%' }}
                  className="will-change-transform"
                >
                  <View image={FRONT} alt={village.alt} onError={() => setMissing(true)} />
                </motion.div>
                {/* Top view: where the camera starts, looking down on the chowk */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: topX, rotateY: topTurn, opacity: topOut, transformOrigin: '50% 100%' }}
                  className="absolute inset-x-0 bottom-0 will-change-transform"
                >
                  <motion.div style={{ opacity: topFade }}>
                    <View image={TOP} alt="" />
                  </motion.div>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
