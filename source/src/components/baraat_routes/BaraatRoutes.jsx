import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import { formatMonthDay } from '../events/calendar';

/* Three towns across Sindh inside a 640×480 cartographic canvas so it reads crisply on phones & desktop.
   Kunri sits in the centre; Mithi lies northeast in the Thar desert and Karachi southwest by the coast. */
const PLACES = {
  kunri: { x: 320, y: 240, label: 'Kunri' },
  mithi: { x: 406, y: 134, label: 'Mithi' },
  karachi: { x: 234, y: 346, label: 'Karachi' },
};

/* Smooth routes from Kunri to each destination, matched to each couple's baraat event. */
const ROUTES = [
  {
    id: 'to-mithi',
    eventId: 'baraat-grouve',
    coupleIdx: 0,
    place: PLACES.mithi,
    labelSide: 'right',
    d: 'M320 240 C 340 182, 368 148, 406 134',
  },
  {
    id: 'to-karachi',
    eventId: 'baraat-gulshan',
    coupleIdx: 1,
    place: PLACES.karachi,
    labelSide: 'left',
    d: 'M320 240 C 300 298, 272 332, 234 346',
  },
];

/** Four-corner royal diamond & arc filigree for the parchment map frame. */
function CornerFiligree({ x, y, sx = 1, sy = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} stroke="#C9A24B" fill="none">
      <path d="M0 24 C0 9, 9 0, 24 0" strokeWidth="1.4" strokeOpacity="0.85" />
      <path d="M5 17 C5 10, 10 5, 17 5" stroke="#9E1B32" strokeWidth="0.9" strokeOpacity="0.55" />
      <polygon points="7,3 11,7 7,11 3,7" fill="#C9A24B" fillOpacity="0.85" stroke="none" />
      <circle cx="7" cy="7" r="1.4" fill="#9E1B32" stroke="none" />
    </g>
  );
}

/** Heirloom cartographic compass rose balancing the upper-left corner of the map. */
function CompassRose({ cx, cy }) {
  return (
    <g transform={`translate(${cx} ${cy})`} aria-hidden="true">
      <circle cx="0" cy="0" r="28" fill="#FFFDF7" fillOpacity="0.55" stroke="#C9A24B" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="0" cy="0" r="22" fill="none" stroke="#9E1B32" strokeWidth="0.6" strokeOpacity="0.35" strokeDasharray="2 3" />
      {/* Minor diagonal rays */}
      <polygon points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3" fill="#C9A24B" fillOpacity="0.35" transform="rotate(45)" />
      {/* Primary cardinal star — north point accented in crimson */}
      <polygon points="0,-24 4.2,-4.2 0,0" fill="#9E1B32" />
      <polygon points="0,-24 -4.2,-4.2 0,0" fill="#C9A24B" />
      <polygon points="24,0 4.2,4.2 0,0" fill="#C9A24B" />
      <polygon points="24,0 4.2,-4.2 0,0" fill="#8A6824" />
      <polygon points="0,24 4.2,4.2 0,0" fill="#8A6824" />
      <polygon points="0,24 -4.2,4.2 0,0" fill="#C9A24B" />
      <polygon points="-24,0 -4.2,-4.2 0,0" fill="#C9A24B" />
      <polygon points="-24,0 -4.2,4.2 0,0" fill="#8A6824" />
      <circle cx="0" cy="0" r="3.2" fill="#FBF5EA" stroke="#9E1B32" strokeWidth="1.2" />
      <text x="0" y="-31" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="11" fontWeight="700" fill="#9E1B32">N</text>
      <text x="33" y="3.5" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="9.5" fontWeight="600" fill="#6E4E2E">E</text>
      <text x="0" y="38" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="9.5" fontWeight="600" fill="#6E4E2E">S</text>
      <text x="-33" y="3.5" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="9.5" fontWeight="600" fill="#6E4E2E">W</text>
    </g>
  );
}

/** Origin town pin (Kunri) with royal halo rings and a pill badge nestled neatly above-left. */
function OriginTown({ x, y, label }) {
  const pillW = 86;
  const pillH = 34;
  const pillX = x - 104;
  const pillY = y - 50;
  return (
    <g>
      {/* Subtle connector curve from the badge corner to the town medallion */}
      <path
        d={`M ${pillX + pillW - 4} ${pillY + pillH - 2} Q ${x - 12} ${y - 16}, ${x - 6} ${y - 6}`}
        fill="none"
        stroke="#C9A24B"
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      {/* Concentric celebratory town medallion */}
      <circle cx={x} cy={y} r={19} fill="#E8A33D" fillOpacity="0.16" />
      <circle cx={x} cy={y} r={12.5} fill="#FFFDF8" stroke="#C9A24B" strokeWidth="1.4" />
      <circle cx={x} cy={y} r={8.5} fill="#9E1B32" stroke="#D4AF37" strokeWidth="1.6" />
      <circle cx={x} cy={y} r={3.2} fill="#FBF5EA" />
      {/* Soft elevation shadow & pill frame */}
      <rect x={pillX + 1.5} y={pillY + 2.5} width={pillW} height={pillH} rx="17" fill="#5C331D" fillOpacity="0.1" />
      <rect
        x={pillX}
        y={pillY}
        width={pillW}
        height={pillH}
        rx="17"
        fill="#FFFDF8"
        stroke="#C9A24B"
        strokeWidth="1.3"
      />
      <rect
        x={pillX + 3}
        y={pillY + 3}
        width={pillW - 6}
        height={pillH - 6}
        rx="14"
        fill="none"
        stroke="#9E1B32"
        strokeOpacity="0.22"
        strokeWidth="0.7"
      />
      <text
        x={pillX + pillW / 2}
        y={pillY + 23}
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
        fontSize="22"
        fontWeight="700"
        fill="#3B2416"
      >
        {label}
      </text>
    </g>
  );
}

/** Destination pin with an embossed heirloom keepsake card (town, couple, and baraat date). */
function DestinationPin({ place, couple, dateLabel, side, language, cardGradId }) {
  const { x, y, label } = place;
  const right = side === 'right';
  const boxW = 196;
  const boxH = 98;
  const boxX = right ? x + 16 : x - 16 - boxW;
  const boxY = y - boxH / 2;
  const textX = right ? boxX + 22 : boxX + boxW - 22;
  const lineX1 = right ? boxX + 22 : boxX + 16;
  const lineX2 = right ? boxX + boxW - 16 : boxX + boxW - 22;
  const anchor = right ? 'start' : 'end';

  return (
    <g>
      {/* Connector stem linking destination medallion to its card */}
      <line
        x1={x}
        y1={y}
        x2={right ? boxX : boxX + boxW}
        y2={y}
        stroke="#C9A24B"
        strokeWidth="1.4"
        strokeOpacity="0.75"
      />
      {/* Concentric destination medallion */}
      <circle cx={x} cy={y} r={17} fill="#9E1B32" fillOpacity="0.11" />
      <circle cx={x} cy={y} r={10.5} fill="#9E1B32" stroke="#D4AF37" strokeWidth="2.2" />
      <circle cx={x} cy={y} r={3.6} fill="#FBF5EA" />

      {/* Offset drop shadow */}
      <rect x={boxX + 2} y={boxY + 4} width={boxW} height={boxH} rx="12" fill="#5C331D" fillOpacity="0.09" />
      {/* Parchment keepsake card */}
      <rect
        x={boxX}
        y={boxY}
        width={boxW}
        height={boxH}
        rx="12"
        fill={`url(#${cardGradId})`}
        stroke="#C9A24B"
        strokeOpacity="0.82"
        strokeWidth="1.35"
      />
      {/* Delicate inner hairline rule & side crimson accent bar */}
      <rect
        x={boxX + 4}
        y={boxY + 4}
        width={boxW - 8}
        height={boxH - 8}
        rx="8.5"
        fill="none"
        stroke="#9E1B32"
        strokeOpacity="0.2"
        strokeWidth="0.75"
      />
      <rect
        x={right ? boxX + 10 : boxX + boxW - 12.5}
        y={boxY + 14}
        width="2.5"
        height={boxH - 28}
        rx="1.25"
        fill="#9E1B32"
        fillOpacity="0.72"
      />
      <text
        x={textX}
        y={boxY + 31}
        textAnchor={anchor}
        fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
        fontSize="23"
        fontWeight="700"
        fill="#3B2416"
      >
        {label}
      </text>
      <line
        x1={lineX1}
        y1={boxY + 40}
        x2={lineX2}
        y2={boxY + 40}
        stroke="#C9A24B"
        strokeOpacity="0.4"
        strokeWidth="0.85"
      />
      {couple && (
        <text
          x={textX}
          y={boxY + 61}
          textAnchor={anchor}
          direction="ltr"
          unicodeBidi="bidi-override"
          fontFamily="'Cormorant Garamond', serif"
          fontSize="19.5"
          fontWeight="700"
          fill="#9E1B32"
        >
          {couple.groom} &amp; {couple.bride}
        </text>
      )}
      {dateLabel && (
        <text
          x={textX}
          y={boxY + 84}
          textAnchor={language === 'en' ? anchor : right ? 'end' : 'start'}
          direction={language === 'en' ? 'ltr' : 'rtl'}
          fontFamily="'Cormorant Garamond', 'Noto Naskh Arabic', serif"
          fontSize="18"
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
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const bgGradId = `${uid}-parchment`;
  const cardGradId = `${uid}-card`;
  const sectionRef = useRef(null);
  const pathRefs = useRef([]);
  const horseRefs = useRef([]);

  // Drive the baraat horses directly via SVG transform attributes on scroll (zero React re-renders)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const lengths = ROUTES.map((_, i) => pathRefs.current[i]?.getTotalLength?.() ?? 0);
    const apply = (p) => {
      const clamped = Math.min(1, Math.max(0, p));
      ROUTES.forEach((_, i) => {
        const path = pathRefs.current[i];
        const horse = horseRefs.current[i];
        const len = lengths[i];
        if (!path || !horse || !len) return;
        const pos = 0.20 + clamped * 0.48;
        const at = len * pos;
        const t0 = Math.max(0, Math.min(len - 2, at - 1));
        const t1 = Math.min(len, t0 + 2);
        const a = path.getPointAtLength(at);
        const p0 = path.getPointAtLength(t0);
        const p1 = path.getPointAtLength(t1);
        const angle = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
        const flip = angle > 90 || angle < -90 ? ' scale(1 -1)' : '';
        horse.setAttribute('transform', `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)}) rotate(${angle.toFixed(2)})${flip}`);
      });
    };

    if (reduce) {
      apply(1);
      return undefined;
    }

    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const h = window.innerHeight || 800;
      // 0 while entering, 1 when the section's centre crosses the window's centre
      const progress = 1 - Math.max(0, Math.min(1, (r.top + r.height / 2) / h));
      apply(progress * 1.3);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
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
      className="relative bg-ivory px-4 py-14 sm:px-8 sm:py-20"
      aria-labelledby="baraat-routes-heading"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          id="baraat-routes-heading"
          eyebrow={t('baraatRoutesEyebrow')}
          title={t('baraatRoutesTitle')}
          intro={t('baraatRoutesIntro')}
        />
        <div className="mx-auto mt-8 w-full max-w-3xl rounded-[1.5rem] border border-gold/70 bg-gradient-to-b from-[#F8ECD6] to-[#EEDBB8] p-1.5 shadow-[0_24px_60px_rgba(80,30,10,0.13)] sm:p-2">
          <svg
            viewBox="0 0 640 480"
            direction="ltr"
            className="h-auto w-full rounded-[1.25rem]"
            role="img"
            aria-label={t('baraatRoutesAlt')}
          >
            <defs>
              <radialGradient id={bgGradId} cx="50%" cy="46%" r="64%">
                <stop offset="0%" stopColor="#FFFDF8" />
                <stop offset="58%" stopColor="#F9EFE0" />
                <stop offset="100%" stopColor="#EFE0C2" />
              </radialGradient>
              <linearGradient id={cardGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#F7EBDA" />
              </linearGradient>
            </defs>

            {/* Warm illuminated parchment background */}
            <rect x="0" y="0" width="640" height="480" rx="18" fill={`url(#${bgGradId})`} />

            {/* Subtle geographic washes: Thar sands northeast & Arabian Sea delta southwest */}
            <path
              d="M365 14 L626 14 L626 260 C555 245, 485 185, 415 110 C388 78, 372 44, 365 14 Z"
              fill="#E8A33D"
              fillOpacity="0.065"
            />
            <path
              d="M14 275 C65 305, 118 355, 155 412 C170 434, 182 452, 195 466 L14 466 Z"
              fill="#3B5875"
              fillOpacity="0.065"
            />
            {/* Delicate Thar dune & Arabian Sea contour lines */}
            <g fill="none" stroke="#C9A24B" strokeWidth="0.9" strokeOpacity="0.32" strokeLinecap="round">
              <path d="M470 54 Q502 42 536 54 T602 52" />
              <path d="M510 210 Q542 198 574 210" />
              <path d="M460 296 Q492 284 524 296" />
            </g>
            <g fill="none" stroke="#3B5875" strokeWidth="0.9" strokeOpacity="0.22" strokeLinecap="round">
              <path d="M36 426 Q64 418 92 426 T148 426" />
              <path d="M48 442 Q76 434 104 442" />
            </g>

            {/* Faint atlas meridian & parallel gridlines */}
            <g stroke="#C9A24B" strokeOpacity="0.18" strokeWidth="0.75" strokeDasharray="3 7">
              <line x1="160" y1="16" x2="160" y2="464" />
              <line x1="320" y1="16" x2="320" y2="464" />
              <line x1="480" y1="16" x2="480" y2="464" />
              <line x1="16" y1="120" x2="624" y2="120" />
              <line x1="16" y1="240" x2="624" y2="240" />
              <line x1="16" y1="360" x2="624" y2="360" />
            </g>

            {/* Double cartographic border & four-corner royal filigree */}
            <rect x="8" y="8" width="624" height="464" rx="14" fill="none" stroke="#C9A24B" strokeOpacity="0.7" strokeWidth="1.4" />
            <rect x="14" y="14" width="612" height="452" rx="10" fill="none" stroke="#9E1B32" strokeOpacity="0.32" strokeWidth="0.9" />
            <CornerFiligree x={14} y={14} sx={1} sy={1} />
            <CornerFiligree x={626} y={14} sx={-1} sy={1} />
            <CornerFiligree x={14} y={466} sx={1} sy={-1} />
            <CornerFiligree x={626} y={466} sx={-1} sy={-1} />

            {/* Compass rose in upper-left & traditional diamond scale ornament in lower-right */}
            <CompassRose cx={78} cy={78} />
            <g transform="translate(520 416)" aria-hidden="true" opacity="0.72">
              <line x1="-58" y1="0" x2="58" y2="0" stroke="#C9A24B" strokeWidth="1" />
              <line x1="-58" y1="5" x2="58" y2="5" stroke="#9E1B32" strokeOpacity="0.45" strokeWidth="0.8" />
              <rect x="-58" y="0" width="29" height="5" fill="#9E1B32" fillOpacity="0.45" />
              <rect x="0" y="0" width="29" height="5" fill="#C9A24B" fillOpacity="0.55" />
              <polygon points="0,-16 5,-9 0,-2 -5,-9" fill="none" stroke="#9E1B32" strokeWidth="1.1" />
              <circle cx="0" cy="-9" r="1.8" fill="#C9A24B" />
              <circle cx="-58" cy="2.5" r="2" fill="#C9A24B" />
              <circle cx="58" cy="2.5" r="2" fill="#C9A24B" />
            </g>

            {/* Illuminated processional routes behind towns & horses */}
            {routes.map((r) => (
              <g key={r.id}>
                <path
                  d={r.d}
                  fill="none"
                  stroke="#E8A33D"
                  strokeOpacity="0.22"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d={r.d}
                  fill="none"
                  stroke="#C9A24B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path
                  d={r.d}
                  fill="none"
                  stroke="#9E1B32"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="1 9"
                />
              </g>
            ))}

            {/* Destination pins and embossed couple + date keepsake cards */}
            {routes.map((r) => (
              <DestinationPin
                key={r.id + '-pin'}
                place={r.place}
                couple={r.couple}
                dateLabel={r.dateLabel}
                side={r.labelSide}
                language={language}
                cardGradId={cardGradId}
              />
            ))}

            {/* Origin pin */}
            <OriginTown {...PLACES.kunri} />

            {/* Royal baraat ghodi + groom trotting along each curve on scroll */}
            {routes.map((r, i) => (
              <g key={r.id + '-horse'}>
                <path ref={(el) => (pathRefs.current[i] = el)} d={r.d} fill="none" stroke="none" />
                <g ref={(el) => (horseRefs.current[i] = el)}>
                  <Horse />
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
