import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Toran from '../hero/art/Toran';
import { OmMedallion } from '../ui/SacredEmblem';
import { useAmbient } from '../../hooks/useAmbient';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useLanguage } from '../../i18n';

/* Two pictures of the chowk in public/art/village/ (relative paths, so the card also works from disk) */
const TOP = { webp: 'art/village/om-chowk-top.webp', fallback: 'art/village/om-chowk-top.png', width: 1240, height: 1122 };
const FRONT = { webp: 'art/village/om-chowk.webp', fallback: 'art/village/om-chowk.png', width: 1240, height: 1015 };

/**
 * The 3D chowk (src/village3d/) is built as its own file, art/village/chowk3d.js, and fetched only
 * when the page is near, so three.js stays out of the card itself.
 */
function loadChowk() {
  if (import.meta.env.DEV) return import('../../village3d/chowk3d.js');
  return import(/* @vite-ignore */ new URL('art/village/chowk3d.js', document.baseURI).href);
}

/** The pictures stand in where 3D would struggle or can't load: opened from disk, data saver, very weak phones */
function canFly() {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') return false;
  const nav = window.navigator;
  if (nav.connection?.saveData) return false;
  // Only a single core is too weak. Not "2 or fewer": Safari on every iPhone and iPad reports 2,
  // whatever the device has (WebKit caps it there against fingerprinting), which ruled them all out.
  if (nav.hardwareConcurrency && nav.hardwareConcurrency < 2) return false;
  if (nav.deviceMemory && nav.deviceMemory < 2) return false;
  return typeof window.WebGLRenderingContext !== 'undefined';
}

function View({ image, alt, onError, lazy = true, className = '' }) {
  return (
    <picture>
      <source srcSet={image.webp} type="image/webp" />
      <img
        src={image.fallback}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        draggable="false"
        onError={onError}
        className={`h-auto w-full drop-shadow-[0_18px_28px_rgba(110,50,20,0.28)] ${className}`}
      />
    </picture>
  );
}

/**
 * The chowk in 3D, with the page's scroll flying the camera round it. Loads when the page is
 * within two screens, draws only while it is on screen, and reports back if it can't run.
 */
function Chowk3D({ sectionRef, p, orbit = false, onReady, onFail }) {
  const canvasRef = useRef(null);
  const chowkRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    let cancelled = false;
    let resizer;
    let watcher;

    const start = () =>
      loadChowk()
        .then(({ createChowk }) => {
          if (cancelled) return;
          const lite = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
          const chowk = createChowk(canvas, { lite, orbit, onReady, onLost: onFail });
          chowkRef.current = chowk;
          chowk.resize();
          chowk.setTarget(p.get());
          resizer = new ResizeObserver(() => chowk.resize());
          resizer.observe(canvas);
          watcher = new IntersectionObserver(([e]) => chowk.setVisible(e.isIntersecting), { rootMargin: '10% 0px' });
          watcher.observe(section);
        })
        .catch(() => {
          if (!cancelled) onFail();
        });

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start();
      },
      { rootMargin: '200% 0px' },
    );
    near.observe(section);

    return () => {
      cancelled = true;
      near.disconnect();
      resizer?.disconnect();
      watcher?.disconnect();
      chowkRef.current?.dispose();
      chowkRef.current = null;
    };
    // The callbacks are state setters and `p` a motion value: all stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(p, 'change', (v) => chowkRef.current?.setTarget(v));

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

/**
 * Where 3D can't run: the earlier version, the top picture coming down and swinging round to the front one.
 */
function ChowkPictures({ enter, p, alt }) {
  const [missing, setMissing] = useState(false);
  const descendY = useTransform(enter, [0, 1], ['-45%', '0%']);
  const descendScale = useTransform(enter, [0, 1], [1.35, 1]);
  const topFade = useTransform(enter, [0.1, 0.55], [0, 1]);
  const topX = useTransform(p, [0.1, 0.5], ['0%', '-42%']);
  const topTurn = useTransform(p, [0.1, 0.5], [0, 48]);
  const topOut = useTransform(p, [0.28, 0.36], [1, 0]);
  const frontX = useTransform(p, [0.1, 0.5], ['42%', '0%']);
  const frontTurn = useTransform(p, [0.1, 0.5], [-48, 0]);
  const frontIn = useTransform(p, [0.26, 0.34], [0, 1]);
  const frontScale = useTransform(p, [0.1, 0.5, 0.8, 1], [0.9, 1, 1.04, 0.92]);
  const frontY = useTransform(p, [0.8, 1], ['0%', '9%']);

  return (
    <ChowkFrame>
      <motion.div
        style={{ y: descendY, scale: descendScale, transformOrigin: '50% 100%' }}
        className="relative w-[min(94vw,calc(58svh*1.22),720px)] will-change-transform [perspective:1400px]"
      >
        <GroundShadow />
        {missing ? (
          <div className="flex aspect-[1240/1015] items-end justify-center pb-[8%]">
            <OmMedallion className="w-1/2" shadow="drop-shadow-[0_8px_24px_rgba(169,50,38,0.3)]" />
          </div>
        ) : (
          <>
            <motion.div
              style={{ x: frontX, y: frontY, rotateY: frontTurn, scale: frontScale, opacity: frontIn, transformOrigin: '50% 100%' }}
              className="will-change-transform"
            >
              <View image={FRONT} alt={alt} onError={() => setMissing(true)} />
            </motion.div>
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
    </ChowkFrame>
  );
}

/** Centres a picture of the chowk between the toran and the floating menu */
function ChowkFrame({ children }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center pb-[max(5rem,9svh)] pt-[clamp(70px,10vw,140px)] short:pb-4 short:pt-12">
      {children}
    </div>
  );
}

function GroundShadow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[3%] left-1/2 h-[9%] w-[92%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(110,60,20,0.35)_0%,rgba(110,60,20,0)_70%)]"
    />
  );
}

/**
 * Phones: the chowk in a frame the size of its front picture, whole and centred. Where 3D can run it
 * turns once round while the frame passes up the screen (the front view as it crosses the middle),
 * the picture holding its place until the 3D is ready. Where 3D can't run the picture eases in a
 * little as it scrolls in; with reduced motion it simply stands.
 */
function PhoneChowk({ sectionRef, alt, turn, still, onFail }) {
  const [ready, setReady] = useState(false);
  const { scrollYProgress: pass } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const easeIn = useTransform(pass, [0, 0.45], [1.08, 1]);
  return (
    <div className="relative w-full">
      <GroundShadow />
      <motion.div
        style={turn || still ? undefined : { scale: easeIn }}
        className={`transition-opacity duration-700 ${turn && ready ? 'opacity-0' : 'opacity-100'}`}
      >
        <View image={FRONT} alt={turn ? '' : alt} />
      </motion.div>
      {turn && (
        <>
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <Chowk3D sectionRef={sectionRef} p={pass} orbit onReady={() => setReady(true)} onFail={onFail} />
          </div>
          <span className="sr-only">{alt}</span>
        </>
      )}
    </div>
  );
}

/**
 * Our native village: Om Chowk in Chelhar, Sindh, as one continuous flight round the monument.
 *
 * A tall section with a sticky screen inside; its scroll (`p`, 0…1 while the screen holds) flies
 * the camera: from close above the canopy, down through the arches to the Oms, out to the front,
 * once round the chowk, and back to the front.
 * The chowk is drawn in 3D where the device can (see src/village3d/); elsewhere the two pictures
 * tell the same story, and with reduced motion the front picture simply stands.
 * On phones (held either way) the chowk stands once, centred and whole, with its caption under it,
 * and turns once round as the page scrolls past it (PhoneChowk): a short page there.
 */
export default function VillageScene({ wedding }) {
  const { village } = wedding;
  const ref = useRef(null);
  const animate = useAmbient(ref);
  const reduce = useReducedMotion();
  const { t } = useLanguage();
  const phone = useMediaQuery('(max-width: 767px), (orientation: landscape) and (max-height: 500px)');
  // 'fly' (3D) or 'pictures'
  const [mode, setMode] = useState(() => (canFly() ? 'fly' : 'pictures'));
  const [ready, setReady] = useState(false);

  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const glowScale = useTransform(p, [0, 0.5, 1], [0.75, 1.1, 1]);

  if (!village) return null;
  const heading = (
    <h2 id="village-heading" className="sr-only">
      {village.title}, {village.place}, {village.region}: {village.eyebrow}
    </h2>
  );
  const toran = (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[clamp(70px,10vw,140px)]" aria-hidden="true">
      <Toran className="h-full w-full" animate={animate} />
    </div>
  );
  const sky = 'bg-[linear-gradient(180deg,#FFF6E8_0%,#FBE3BF_48%,#F2C48F_100%)]';

  // Phones: the chowk, turning as it passes, with "Om Chowk, Chelhar: Our native village" under it
  if (phone) {
    return (
      <section
        ref={ref}
        id="village"
        className={`relative overflow-hidden px-4 pb-10 pt-[calc(clamp(70px,10vw,140px)+1.5rem)] ${sky}`}
        aria-labelledby="village-heading"
      >
        {heading}
        {toran}
        <figure className="mx-auto flex w-full max-w-[30rem] flex-col items-center short:max-w-[24rem]">
          <PhoneChowk
            sectionRef={ref}
            alt={village.alt}
            turn={!reduce && mode === 'fly'}
            still={!!reduce}
            onFail={() => setMode('pictures')}
          />
          <figcaption className="mt-5 text-balance text-center font-display text-[clamp(1.3rem,5.6vw,1.65rem)] font-semibold italic leading-snug text-crimson-dark">
            {t('villageCaption', { name: village.title, place: village.place, what: village.eyebrow })}
          </figcaption>
        </figure>
      </section>
    );
  }

  // Reduced motion: the front picture, standing still
  if (reduce) {
    return (
      <section ref={ref} id="village" className={`relative h-[100svh] min-h-[34rem] overflow-hidden ${sky}`} aria-labelledby="village-heading">
        {heading}
        {toran}
        <ChowkFrame>
          <div className="relative w-[min(94vw,calc(50svh*1.22),680px)]">
            <GroundShadow />
            <View image={FRONT} alt={village.alt} />
          </div>
        </ChowkFrame>
      </section>
    );
  }

  const fly = mode === 'fly';
  return (
    <section ref={ref} id="village" className={`relative ${fly ? 'h-[460svh] sm:h-[540svh]' : 'h-[300svh] sm:h-[340svh]'}`} aria-labelledby="village-heading">
      {heading}
      <div className={`sticky top-0 h-[100svh] w-full overflow-hidden ${sky}`}>
        {toran}

        {/* Warm light behind the chowk */}
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, x: '-50%', y: '-50%' }}
          className="pointer-events-none absolute left-1/2 top-[55%] aspect-square w-[min(130vw,100svh,1000px)] rounded-full bg-[radial-gradient(circle,rgba(255,236,190,0.95)_0%,rgba(255,214,150,0.5)_38%,rgba(255,214,150,0)_68%)]"
        />

        {fly ? (
          <>
            <div className={`absolute inset-0 z-10 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <Chowk3D sectionRef={ref} p={p} onReady={() => setReady(true)} onFail={() => setMode('pictures')} />
            </div>
            {/* Until the 3D chowk is ready (usually before the page is reached), the front picture holds its place */}
            {!ready && (
              <ChowkFrame>
                <div className="relative w-[min(94vw,calc(50svh*1.22),680px)]">
                  <View image={FRONT} alt="" />
                </div>
              </ChowkFrame>
            )}
            <span className="sr-only">{village.alt}</span>
          </>
        ) : (
          <ChowkPictures enter={enter} p={p} alt={village.alt} />
        )}

      </div>
    </section>
  );
}
