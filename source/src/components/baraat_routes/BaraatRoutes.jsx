import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import { formatMonthDay } from '../events/calendar';

/* Three towns on the map, inside a taller 600×480 viewBox so it reads clearly on a phone.
   Kunri is the home town in the centre; Mithi sits north-east and Karachi south-west. */
const PLACES = {
  kunri: { x: 300, y: 245, label: 'Kunri' },
  mithi: { x: 398, y: 118, label: 'Mithi' },
  karachi: { x: 202, y: 368, label: 'Karachi' },
};

/* Smooth curves from Kunri to each destination, matched to each couple's baraat event. */
const ROUTES = [
  {
    id: 'to-mithi',
    eventId: 'baraat-grouve',
    coupleIdx: 0,
    place: PLACES.mithi,
    labelSide: 'right',
    d: 'M300 245 C 328 168, 358 128, 398 118',
  },
  {
    id: 'to-karachi',
    eventId: 'baraat-gulshan',
    coupleIdx: 1,
    place: PLACES.karachi,
    labelSide: 'left',
    d: 'M300 245 C 272 320, 240 358, 202 368',
  },
];

/** Origin town pin with its name neatly above. */
function OriginTown({ x, y, label }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill="#9E1B32" stroke="#C9A24B" strokeWidth="2" />
      <circle cx={x} cy={y} r={3.4} fill="#FBF5EA" />
      <rect x={x - 38} y={y - 42} width="76" height="28" rx="8" fill="#FBF5EA" fillOpacity="0.92" />
      <text
        x={x}
        y={y - 21}
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
        fontSize="24"
        fontWeight="700"
        fill="#3B2416"
      >
        {label}
      </text>
    </g>
  );
}

/** Destination pin with a flat, easy-to-read label card next to it (town, couple, date). */
function DestinationPin({ place, couple, dateLabel, side, language }) {
  const { x, y, label } = place;
  const right = side === 'right';
  const boxW = 176;
  const boxH = 86;
  const boxX = right ? x + 16 : x - 16 - boxW;
  const boxY = y - 43;
  const textX = right ? boxX + 12 : boxX + boxW - 12;
  const anchor = right ? 'start' : 'end';

  return (
    <g>
      <circle cx={x} cy={y} r={10} fill="#9E1B32" stroke="#C9A24B" strokeWidth="2.2" />
      <circle cx={x} cy={y} r={3.6} fill="#FBF5EA" />
      <rect
        x={boxX}
        y={boxY}
        width={boxW}
        height={boxH}
        rx="10"
        fill="#FBF5EA"
        fillOpacity="0.94"
        stroke="#C9A24B"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <text
        x={textX}
        y={boxY + 26}
        textAnchor={anchor}
        fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
        fontSize="24"
        fontWeight="700"
        fill="#3B2416"
      >
        {label}
      </text>
      {couple && (
        <text
          x={textX}
          y={boxY + 52}
          textAnchor={anchor}
          direction="ltr"
          unicodeBidi="bidi-override"
          fontFamily="'Cormorant Garamond', serif"
          fontSize="21"
          fontWeight="700"
          fill="#9E1B32"
        >
          {couple.groom} &amp; {couple.bride}
        </text>
      )}
      {dateLabel && (
        <text
          x={textX}
          y={boxY + 75}
          textAnchor={anchor}
          direction={language === 'en' ? 'ltr' : 'rtl'}
          fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
          fontSize="19"
          fontWeight="600"
          fill="#5C3A1E"
        >
          {dateLabel}
        </text>
      )}
    </g>
  );
}

/** A royal baraat ghodi (horse) with the groom (dulha) riding it, facing right (+x), hooves at y=0. */
function Horse() {
  return (
    <g transform="translate(0 -3) scale(1.15)">
      {/* Flowing horse tail */}
      <path
        d="M-17 -20 Q-26 -19 -27 -8 Q-23 -11 -18 -14 Z"
        fill="#2B170D"
      />
      {/* Back legs (left planted, right stepping) */}
      <path
        d="M-14 -13 L-17 -6 L-18 0 M-10 -13 L-9 -6 L-11 -1"
        stroke="#3B2416"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Front legs (one planted, one raised in a proud prance) */}
      <path
        d="M8 -13 L9 -6 L8 0 M11 -15 L18 -13 L16 -6"
        stroke="#3B2416"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Hooves */}
      <circle cx="-18" cy="0" r="1.5" fill="#1F120A" />
      <circle cx="8" cy="0" r="1.5" fill="#1F120A" />
      <circle cx="16" cy="-6" r="1.5" fill="#1F120A" />
      {/* Horse barrel, hindquarters, chest and arched neck */}
      <path
        d="M-18 -19 C-18 -23, -12 -24, -4 -23 L7 -23 C11 -25, 14 -31, 17 -35 L20 -35 L20 -25 C17 -20, 14 -13, 8 -12 L-13 -12 C-17 -12, -18 -15, -18 -19 Z"
        fill="#5C331D"
        stroke="#2B170D"
        strokeWidth="0.9"
      />
      {/* Horse head, ears and muzzle */}
      <path
        d="M17 -35 L18 -40 L20 -36 L22 -40 L22 -34 L28 -27 L25 -24 L20 -26 Z"
        fill="#5C331D"
        stroke="#2B170D"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* Flowing dark mane */}
      <path
        d="M17 -35 C13 -32, 11 -27, 9 -23 L12 -23 C14 -27, 16 -31, 18 -34 Z"
        fill="#2B170D"
      />
      {/* Crimson & gold royal saddlecloth (jhool) */}
      <path
        d="M-13 -23 L6 -23 L5 -13 L-13 -13 Z"
        fill="#9E1B32"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Groom's seated leg & mojari */}
      <path
        d="M-3 -23 L1 -17 L3 -16"
        stroke="#FFF8EB"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="3.5" cy="-15.5" r="1.3" fill="#D4AF37" />
      {/* Groom's torso (ivory sherwani with crimson stole) */}
      <path
        d="M-6 -23 L-5 -35 C-4 -37, 2 -37, 3 -34 L2 -23 Z"
        fill="#FFF8EB"
        stroke="#C9A24B"
        strokeWidth="0.9"
      />
      <path d="M-4 -35 L2 -24" stroke="#9E1B32" strokeWidth="2.2" strokeLinecap="round" />
      {/* Groom's arm holding gold reins */}
      <path
        d="M1 -32 L7 -31"
        stroke="#FFF8EB"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M7 -31 L24 -27" stroke="#D4AF37" strokeWidth="1.1" fill="none" />
      {/* Groom's head */}
      <circle cx="-1" cy="-39.5" r="3.6" fill="#C98D5E" />
      {/* Royal crimson & gold safa (turban) with kalgi plume */}
      <path
        d="M-5 -40 C-5 -45, 3 -45, 3 -40 Z"
        fill="#9E1B32"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      <path d="M-1 -44 Q1 -49 3 -48" stroke="#D4AF37" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

/**
 * Two baraat routes on one map: Grouve's from Kunri to Mithi, Gulshan's from Kunri to Karachi,
 * each as a dotted curve, each with a royal baraat horse and groom trotting along it on scroll.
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

  const timeZone = wedding.timeZone || 'Asia/Karachi';
  const routes = ROUTES.map((r) => {
    const couple = wedding.couples?.[r.coupleIdx];
    const event = wedding.events?.find((e) => e.id === r.eventId);
    const w = wedding.rsvp?.weddings?.[r.coupleIdx];
    const rawDate = event?.start ?? event?.date ?? w?.to;
    const dateLabel = rawDate ? formatMonthDay(rawDate, timeZone, language) : '';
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
        <div className="mx-auto mt-8 w-full max-w-2xl">
          <svg
            viewBox="0 0 600 480"
            direction="ltr"
            className="h-auto w-full"
            role="img"
            aria-label={t('baraatRoutesAlt')}
          >
            {/* Soft parchment plane */}
            <rect x="0" y="0" width="600" height="480" rx="14" fill="#FBF5EA" />
            <rect x="6" y="6" width="588" height="468" rx="10" fill="none" stroke="#C9A24B" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 6" />
            {/* Dotted routes, drawn behind the towns and horses */}
            {routes.map((r) => (
              <path
                key={r.id}
                d={r.d}
                fill="none"
                stroke="#9E1B32"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="1 8"
              />
            ))}
            {/* Destination pins and flat couple + date labels */}
            {routes.map((r) => (
              <DestinationPin
                key={r.id + '-pin'}
                place={r.place}
                couple={r.couple}
                dateLabel={r.dateLabel}
                side={r.labelSide}
                language={language}
              />
            ))}
            {/* Origin pin */}
            <OriginTown {...PLACES.kunri} />
            {/* The horses with grooms — one per route, positioned along it at `p` of the way */}
            {routes.map((r) => (
              <HorseOnPath key={r.id + '-horse'} d={r.d} p={p} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

/** Puts a horse and groom along the SVG path `d` (from 14% to 84%), facing the way it's moving. */
function HorseOnPath({ d, p }) {
  const [pt, setPt] = useState(null);
  const pathRef = useRef(null);
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const pos = 0.14 + p * 0.65;
    const at = len * pos;
    const t0 = Math.max(0, Math.min(len - 2, at - 1));
    const t1 = Math.min(len, t0 + 2);
    const a = path.getPointAtLength(at);
    const p0 = path.getPointAtLength(t0);
    const p1 = path.getPointAtLength(t1);
    const angle = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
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
