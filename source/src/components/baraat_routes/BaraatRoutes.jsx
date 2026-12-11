import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';

/* Three towns on the map, as a share of the 800×420 viewBox. Kunri is the home town, in the middle;
   Mithi is a short ride east, Karachi a long ride west. Positions are approximate, chosen so the
   two curves don't cross and both labels stay readable on a 360-px phone. */
const PLACES = {
  kunri: { x: 400, y: 230, label: 'Kunri' },
  mithi: { x: 640, y: 150, label: 'Mithi' },
  karachi: { x: 110, y: 280, label: 'Karachi' },
};

/* Smooth curves from Kunri to each destination, as cubic Beziers. The second control point sits
   above or below so the path arcs gently. */
const ROUTES = [
  {
    id: 'to-mithi',
    coupleIdx: 0,
    d: 'M400 230 C 490 170, 560 115, 640 150',
  },
  {
    id: 'to-karachi',
    coupleIdx: 1,
    d: 'M400 230 C 290 340, 190 335, 110 280',
  },
];

/** A dot marking a town, with its name just above (so the dot is never covered by the label). */
function Town({ x, y, label, highlight }) {
  return (
    <g>
      <circle cx={x} cy={y} r={highlight ? 9 : 7} fill="#9E1B32" stroke="#C9A24B" strokeWidth="1.6" />
      <circle cx={x} cy={y} r={highlight ? 3.2 : 2.6} fill="#FBF5EA" />
      <text
        x={x}
        y={y - 14}
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
        fontSize="20"
        fontWeight="600"
        fill="#3B2416"
      >
        {label}
      </text>
    </g>
  );
}

/** A small galloping horse glyph (viewed from the side). Faces the direction it's moving. */
function Horse() {
  return (
    <g transform="translate(-14 -10) scale(0.9)">
      {/* Body */}
      <path
        d="M4 18 Q6 10 14 9 L22 8 Q26 6 29 10 L29 14 L26 15 L22 13 L13 15 L10 20 Z"
        fill="#3B2416"
        stroke="#9E1B32"
        strokeWidth="0.8"
      />
      {/* Head */}
      <path d="M29 10 L33 7 L33 12 L31 14 Z" fill="#3B2416" />
      {/* Mane */}
      <path d="M22 8 L19 3 L21 8 L17 4 L20 9 Z" fill="#9E1B32" />
      {/* Legs — a brisk gait */}
      <path d="M10 20 L9 26 M14 20 L16 26 M22 16 L22 25 M26 15 L28 24" stroke="#3B2416" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tail */}
      <path d="M4 18 Q-2 18 -1 12" stroke="#3B2416" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

/**
 * Two baraat routes on one map: Grouve's from Kunri to Mithi, Gulshan's from Kunri to Karachi,
 * each as a dotted curve, each with a small horse that trots along it as the section scrolls into
 * view. The horse starts at Kunri and reaches its destination when the section is centred. With
 * reduced motion on, the horses rest at the destination.
 */
export default function BaraatRoutes({ wedding }) {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [p, setP] = useState(reduce ? 1 : 0); // 0 at start-of-viewport, 1 when centred

  useEffect(() => {
    if (reduce) {
      setP(1);
      return undefined;
    }
    const section = sectionRef.current;
    if (!section) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const h = window.innerHeight || 800;
      // 0 while entering, 1 when the section's centre crosses the window's centre
      const t = 1 - Math.max(0, Math.min(1, (r.top + r.height / 2) / h));
      setP(Math.min(1, Math.max(0, t * 1.3)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [reduce]);

  const routes = ROUTES.map((r) => {
    const couple = wedding.couples?.[r.coupleIdx];
    const w = wedding.rsvp?.weddings?.[r.coupleIdx];
    const dateLabel = w?.from
      ? new Date(w.from).toLocaleDateString(language, { day: 'numeric', month: 'long' })
      : '';
    return { ...r, couple, dateLabel };
  });

  return (
    <section
      ref={sectionRef}
      id="baraat-routes"
      className="relative bg-ivory px-5 py-14 sm:px-8 sm:py-20"
      aria-labelledby="baraat-routes-heading"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          id="baraat-routes-heading"
          eyebrow={t('baraatRoutesEyebrow')}
          title={t('baraatRoutesTitle')}
          intro={t('baraatRoutesIntro')}
        />
        <figure className="mx-auto mt-8 w-full max-w-3xl">
          <svg
            viewBox="0 0 800 420"
            className="h-auto w-full"
            role="img"
            aria-label={t('baraatRoutesAlt')}
          >
            {/* Soft parchment plane */}
            <rect x="0" y="0" width="800" height="420" fill="#FBF5EA" />
            <rect x="4" y="4" width="792" height="412" fill="none" stroke="#C9A24B" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 6" />
            {/* Dotted routes, drawn behind the towns */}
            {routes.map((r) => (
              <path
                key={r.id}
                d={r.d}
                fill="none"
                stroke="#9E1B32"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="1 7"
              />
            ))}
            {/* Labels: couple + date, each along its path */}
            {routes.map((r) => (
              <g key={r.id + '-label'}>
                <path id={`baraat-label-${r.id}`} d={r.d} fill="none" />
                <text
                  fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
                  fontSize="16"
                  fontWeight="600"
                  fill="#9E1B32"
                >
                  <textPath href={`#baraat-label-${r.id}`} startOffset="50%" textAnchor="middle">
                    {r.couple ? `${r.couple.groom} & ${r.couple.bride} · ${r.dateLabel}` : ''}
                  </textPath>
                </text>
              </g>
            ))}
            {/* The horses — one per route, positioned along it at `p` of the way */}
            {routes.map((r) => (
              <HorseOnPath key={r.id + '-horse'} d={r.d} p={p} />
            ))}
            <Town {...PLACES.karachi} highlight />
            <Town {...PLACES.mithi} highlight />
            <Town {...PLACES.kunri} highlight />
          </svg>
          <figcaption className="mt-4 text-center font-sans text-sm text-charcoal-soft">
            {t('baraatRoutesCaption')}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Puts a horse at p (0-1) along the SVG path `d`, facing the way it's moving. */
function HorseOnPath({ d, p }) {
  const [pt, setPt] = useState(null);
  const pathRef = useRef(null);
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const a = path.getPointAtLength(len * p);
    const b = path.getPointAtLength(Math.min(len, len * p + 1));
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    setPt({ x: a.x, y: a.y, angle });
  }, [d, p]);
  return (
    <>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      {pt && (
        <g transform={`translate(${pt.x} ${pt.y}) rotate(${pt.angle}) ${pt.angle > 90 || pt.angle < -90 ? 'scale(1 -1)' : ''}`}>
          <Horse />
        </g>
      )}
    </>
  );
}
