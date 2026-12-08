/**
 * Inline SVG art for the Radha-Krishna invitation: reusable motifs (peacock
 * feather, bansuri flute, lotus, Mughal arch, bells, diyas, wax seal, tassels)
 * and the gold line-art scenes shown until the real pictures are added.
 * Every gradient id is made unique per instance (useSvgId), so copies never clash.
 */
import { useId } from 'react';

export const useSvgId = () => `rk${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

const GOLD = '#C9A24B';
const GOLD_LIGHT = '#EBD38E';
const GOLD_DARK = '#8C6A2A';
const PLUM = '#3B2350';
const MAUVE = '#6B4A86';
const LAVENDER = '#B79BD0';
const PINK = '#E7B3C9';
const BLUSH = '#F6D9E6';
const GLOW = '#FFB85C';

/** Deterministic pseudo-random numbers, so decorations look the same on every visit. */
export function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function GoldStops() {
  return (
    <>
      <stop offset="0" stopColor={GOLD_DARK} />
      <stop offset="0.45" stopColor={GOLD_LIGHT} />
      <stop offset="0.6" stopColor={GOLD} />
      <stop offset="1" stopColor={GOLD_DARK} />
    </>
  );
}

const svgProps = { 'aria-hidden': true, focusable: 'false' };

/* ── Peacock feather ─────────────────────────────────────────────────── */

function FeatherShape({ p }) {
  return (
    <g>
      <path
        d="M20 3C31 11 34 27 27 40C24 46 21.5 50 20 56C18.5 50 16 46 13 40C6 27 9 11 20 3Z"
        fill={`url(#${p}vane)`}
        stroke={`url(#${p}gold)`}
        strokeWidth="1"
      />
      <path
        d="M20 47L12 39M20 42L10.5 32M20 37L10 25M20 32L11.5 18M20 47L28 39M20 42L29.5 32M20 37L30 25M20 32L28.5 18"
        stroke={GOLD}
        strokeWidth=".55"
        strokeLinecap="round"
        opacity=".75"
        fill="none"
      />
      <path d="M20 70C20.6 58 20.2 44 20 30" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <ellipse cx="20" cy="22" rx="7" ry="9" fill={GOLD_LIGHT} />
      <ellipse cx="20" cy="22.6" rx="5.3" ry="7" fill="#2D7A78" />
      <ellipse cx="20" cy="23.4" rx="3.5" ry="4.8" fill="#1F3D72" />
      <ellipse cx="20" cy="24" rx="1.7" ry="2.4" fill="#10183A" />
      <ellipse cx="18.7" cy="21.2" rx=".8" ry="1.2" fill="#FFF4D6" opacity=".85" />
    </g>
  );
}

function FeatherDefs({ p }) {
  return (
    <>
      <linearGradient id={`${p}gold`} x1="0" y1="0" x2="1" y2="1">
        <GoldStops />
      </linearGradient>
      <radialGradient id={`${p}vane`} cx="50%" cy="38%" r="62%">
        <stop offset="0" stopColor={GOLD_LIGHT} stopOpacity=".6" />
        <stop offset="1" stopColor={GOLD} stopOpacity=".1" />
      </radialGradient>
    </>
  );
}

export function PeacockFeather({ className }) {
  const p = useSvgId();
  return (
    <svg className={className} viewBox="0 0 40 72" {...svgProps}>
      <defs>
        <FeatherDefs p={p} />
      </defs>
      <FeatherShape p={p} />
    </svg>
  );
}

/** Small gold crest above every section heading: a peacock feather between two flourishes. */
export function Crest({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-crest ${className}`} viewBox="0 0 120 72" {...svgProps}>
      <defs>
        <FeatherDefs p={p} />
      </defs>
      <g fill="none" stroke={GOLD} strokeWidth=".9" strokeLinecap="round">
        <path d="M51 60C40 60 31 56 23 50C17 46 11 47 9 51C7 55 12 58 15 55" />
        <path d="M69 60C80 60 89 56 97 50C103 46 109 47 111 51C113 55 108 58 105 55" />
        <path d="M46 64C40 66 34 66 30 64M74 64C80 66 86 66 90 64" opacity=".7" />
      </g>
      <circle cx="4.5" cy="51" r="1.4" fill={GOLD} />
      <circle cx="115.5" cy="51" r="1.4" fill={GOLD} />
      <g transform="translate(40 0)">
        <FeatherShape p={p} />
      </g>
    </svg>
  );
}

/* ── Bansuri flute divider ───────────────────────────────────────────── */

export function FluteDivider({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-flute ${className}`} viewBox="0 0 280 30" {...svgProps}>
      <defs>
        <linearGradient id={`${p}l`} gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="90" y2="0">
          <stop offset="0" stopColor={GOLD} stopOpacity="0" />
          <stop offset="1" stopColor={GOLD} />
        </linearGradient>
        <linearGradient id={`${p}r`} gradientUnits="userSpaceOnUse" x1="190" y1="0" x2="276" y2="0">
          <stop offset="0" stopColor={GOLD} />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}f`} gradientUnits="userSpaceOnUse" x1="0" y1="11" x2="0" y2="17">
          <stop offset="0" stopColor="#F6E7B4" />
          <stop offset=".45" stopColor={GOLD} />
          <stop offset="1" stopColor="#7A5A20" />
        </linearGradient>
      </defs>
      <path d="M4 14H90" stroke={`url(#${p}l)`} strokeWidth="1" />
      <path d="M190 14H276" stroke={`url(#${p}r)`} strokeWidth="1" />
      <path d="M90 14l4-3 4 3-4 3zM182 14l4-3 4 3-4 3z" fill={GOLD} />
      <rect x="100" y="11" width="80" height="6" rx="3" fill={`url(#${p}f)`} />
      <path d="M104.5 11v6M107.5 11v6M172.5 11v6M175.5 11v6" stroke="#6E4F1C" strokeWidth=".8" />
      <ellipse cx="115" cy="14" rx="1.6" ry="1.1" fill={PLUM} />
      {[127, 135, 143, 151, 159, 166].map((x) => (
        <circle key={x} cx={x} cy="14" r="1.15" fill={PLUM} />
      ))}
      <path d="M176 17c1.4 2.6-.6 4.2.6 6.6" stroke={GOLD} strokeWidth=".8" fill="none" />
      <path d="M174.6 23.4h4.2l-.6 4.4h-3z" fill={GOLD} />
      <path d="M175.4 27.8v1.6M176.7 27.8v1.8M178 27.8v1.6" stroke={GOLD} strokeWidth=".5" />
    </svg>
  );
}

/* ── Lotus ───────────────────────────────────────────────────────────── */

export function LotusShape({ x = 0, y = 0, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path d="M32 36C18 34 6 26 2 16C14 16 26 24 32 36Z" fill="#C97FA3" />
      <path d="M32 36C46 34 58 26 62 16C50 16 38 24 32 36Z" fill="#C97FA3" />
      <path d="M32 36C22 30 14 18 16 6C26 12 32 24 32 36Z" fill={PINK} />
      <path d="M32 36C42 30 50 18 48 6C38 12 32 24 32 36Z" fill={PINK} />
      <path d="M32 36C26 26 26 12 32 1C38 12 38 26 32 36Z" fill={BLUSH} />
      <g fill="none" stroke={GOLD} strokeWidth=".7" opacity=".85">
        <path d="M32 36C26 26 26 12 32 1C38 12 38 26 32 36Z" />
        <path d="M32 36C22 30 14 18 16 6M32 36C42 30 50 18 48 6" />
      </g>
      <ellipse cx="32" cy="36.5" rx="7" ry="1.8" fill={GOLD} opacity=".8" />
    </g>
  );
}

export function Lotus({ className = '' }) {
  return (
    <svg className={`rk-lotus ${className}`} viewBox="0 0 64 40" {...svgProps}>
      <LotusShape />
    </svg>
  );
}

export function LotusDivider({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-lotus-divider ${className}`} viewBox="0 0 200 26" {...svgProps}>
      <defs>
        <linearGradient id={`${p}l`} gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="80" y2="0">
          <stop offset="0" stopColor={GOLD} stopOpacity="0" />
          <stop offset="1" stopColor={GOLD} />
        </linearGradient>
        <linearGradient id={`${p}r`} gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="190" y2="0">
          <stop offset="0" stopColor={GOLD} />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M10 18H80" stroke={`url(#${p}l)`} strokeWidth="1" />
      <path d="M120 18H190" stroke={`url(#${p}r)`} strokeWidth="1" />
      <circle cx="84" cy="18" r="1.4" fill={GOLD} />
      <circle cx="116" cy="18" r="1.4" fill={GOLD} />
      <LotusShape x={84} y={-1} scale={0.5} />
    </svg>
  );
}

export function LotusRow({ className = '' }) {
  return (
    <svg className={`rk-lotus-row ${className}`} viewBox="0 0 320 48" {...svgProps}>
      <path d="M0 44C60 38 100 46 160 42C220 38 260 46 320 42" stroke={GOLD} strokeWidth=".8" fill="none" opacity=".7" />
      <LotusShape x={14} y={18} scale={0.55} opacity={0.85} />
      <LotusShape x={70} y={10} scale={0.8} />
      <LotusShape x={132} y={2} scale={1.1} />
      <LotusShape x={200} y={10} scale={0.8} />
      <LotusShape x={268} y={18} scale={0.55} opacity={0.85} />
    </svg>
  );
}

/* ── Diya ────────────────────────────────────────────────────────────── */

function DiyaShape({ p, x = 0, y = 0, scale = 1, glow = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {glow && <circle cx="20" cy="20" r="19" fill={`url(#${p}glow)`} />}
      <g className="rk-flame">
        <path d="M20 5C24 13 26.5 19 20 27C13.5 19 16 13 20 5Z" fill={`url(#${p}flame)`} />
        <path d="M20 14C22 18 22.5 21 20 25C17.5 21 18 18 20 14Z" fill="#FFF6DA" />
      </g>
      <path d="M5 28C7 37 33 37 35 28C29 31 11 31 5 28Z" fill={`url(#${p}bowl)`} />
      <path d="M5 28C11 31 29 31 35 28" stroke={GOLD_LIGHT} strokeWidth=".8" fill="none" />
      <path d="M33.5 28.5c2.5-1.6 4.4-1.5 5.5-.6-1.4.3-2.9 1.4-4.6 2.6z" fill={GOLD} />
      <ellipse cx="20" cy="36" rx="6" ry="1.6" fill={GOLD_DARK} />
    </g>
  );
}

function DiyaDefs({ p }) {
  return (
    <>
      <radialGradient id={`${p}glow`}>
        <stop offset="0" stopColor={GLOW} stopOpacity=".75" />
        <stop offset=".45" stopColor={GLOW} stopOpacity=".25" />
        <stop offset="1" stopColor={GLOW} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}flame`} cx="50%" cy="70%" r="65%">
        <stop offset="0" stopColor="#FFF3C4" />
        <stop offset=".55" stopColor={GLOW} />
        <stop offset="1" stopColor="#E8742A" />
      </radialGradient>
      <linearGradient id={`${p}bowl`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={GOLD_LIGHT} />
        <stop offset=".5" stopColor={GOLD} />
        <stop offset="1" stopColor="#6E4F1C" />
      </linearGradient>
    </>
  );
}

export function Diya({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-diya ${className}`} viewBox="0 0 40 40" {...svgProps}>
      <defs>
        <DiyaDefs p={p} />
      </defs>
      <DiyaShape p={p} />
    </svg>
  );
}

/* ── Hanging bell / hanging diya (swing from the arches) ─────────────── */

export function Hanging({ variant = 'bell', className = '', style }) {
  const p = useSvgId();
  return (
    <svg className={`rk-hanging rk-swing ${className}`} style={style} viewBox="0 0 30 96" {...svgProps}>
      <defs>
        <linearGradient id={`${p}g`} x1="0" y1="0" x2="1" y2="1">
          <GoldStops />
        </linearGradient>
        <DiyaDefs p={p} />
      </defs>
      <path d="M15 0V46" stroke={GOLD} strokeWidth="1.6" strokeDasharray="2.2 2.2" />
      <circle cx="15" cy="47.5" r="2.2" fill={`url(#${p}g)`} />
      {variant === 'bell' ? (
        <g>
          <path d="M15 50C9 50 8 58 7 64C6.6 67 5.6 69 4 70.5H26C24.4 69 23.4 67 23 64C22 58 21 50 15 50Z" fill={`url(#${p}g)`} />
          <path d="M9 58C10 54 12 52.6 14 52.2" stroke="#FFF4D0" strokeWidth=".9" fill="none" opacity=".8" strokeLinecap="round" />
          <rect x="3" y="70" width="24" height="2.6" rx="1.3" fill={GOLD_DARK} />
          <circle cx="15" cy="75.5" r="2.4" fill={GOLD} />
          <path d="M13.5 78l-1.5 12M15 78v14M16.5 78l1.5 12" stroke={PINK} strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="15" cy="78.4" r="1.6" fill="#D46A9C" />
        </g>
      ) : (
        <g>
          <path d="M15 50L5 66M15 50L25 66M15 50V64" stroke={GOLD} strokeWidth=".8" />
          <DiyaShape p={p} x={-5} y={46} scale={1} glow />
          <circle cx="15" cy="88" r="1.8" fill={PINK} />
        </g>
      )}
    </svg>
  );
}

/* ── Mughal (cusped) arch ────────────────────────────────────────────── */

const ARCH_W = 360;
const ARCH_H = 150;

function bezierPoint([a, b, c, d], t) {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
}

/** A scalloped arch outline: lobes along a pointed curve, spring line at y=120. */
function archOutline(inset) {
  const x0 = 0.5 + inset;
  const ys = 120;
  const ya = 30 + inset;
  const mid = ARCH_W / 2;
  const ctrl = [
    [x0, ys],
    [x0, ys - 62],
    [mid - 62 + inset * 0.4, ya + 12],
    [mid, ya],
  ];
  const half = Array.from({ length: 201 }, (_, i) => bezierPoint(ctrl, i / 200));
  const full = [...half, ...half.slice(0, -1).reverse().map(([x, y]) => [ARCH_W - x, y])];
  const cum = [0];
  for (let i = 1; i < full.length; i++) cum.push(cum[i - 1] + Math.hypot(full[i][0] - full[i - 1][0], full[i][1] - full[i - 1][1]));
  const total = cum[cum.length - 1];
  const LOBES = 9;
  const nodes = [];
  let j = 0;
  for (let k = 0; k <= LOBES; k++) {
    const target = (total * k) / LOBES;
    while (j < cum.length - 2 && cum[j + 1] < target) j++;
    const span = cum[j + 1] - cum[j] || 1;
    const t = Math.min(1, Math.max(0, (target - cum[j]) / span));
    nodes.push([full[j][0] + (full[j + 1][0] - full[j][0]) * t, full[j][1] + (full[j + 1][1] - full[j][1]) * t]);
  }
  nodes[LOBES] = [ARCH_W - x0, ys];
  const f = (n) => n.toFixed(2);
  let d = `M${f(x0)} ${ARCH_H} L${f(x0)} ${ys}`;
  for (let k = 1; k <= LOBES; k++) {
    const [x, y] = nodes[k];
    const [px, py] = nodes[k - 1];
    const r = Math.hypot(x - px, y - py) * 0.62;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`;
  }
  d += ` L${f(ARCH_W - x0)} ${ARCH_H}`;
  return { d, nodes };
}

const OUTER = archOutline(0);
const INNER = archOutline(6);
/** Where the bells hang from the inner arch (the outermost cusps, clear of the heading), in viewBox units. */
export const ARCH_HANG_POINTS = [INNER.nodes[1], INNER.nodes[8]];
export const ARCH_BOX = { w: ARCH_W, h: ARCH_H };

export function ArchCap() {
  const p = useSvgId();
  return (
    <svg className="rk-arch-cap" viewBox={`0 0 ${ARCH_W} ${ARCH_H}`} {...svgProps}>
      <defs>
        <linearGradient id={`${p}g`} x1="0" y1="0" x2="1" y2="1">
          <GoldStops />
        </linearGradient>
      </defs>
      <path d={`${OUTER.d} Z`} fill={PLUM} />
      <path d={OUTER.d} fill="none" stroke={`url(#${p}g)`} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path d={INNER.d} fill="none" stroke={GOLD} strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".85" />
      {/* lotus-bud finial on the crown of the arch */}
      <path d="M180 4C184.5 9 185 15 180 19C175 15 175.5 9 180 4Z" fill={`url(#${p}g)`} />
      <path d="M176 19.5h8" stroke={GOLD} strokeWidth="1.2" />
      <circle cx="180" cy="2.2" r="1.6" fill={GOLD} />
    </svg>
  );
}

/* ── Bougainvillea spilling over the arch ────────────────────────────── */

const BRACT = 'M0 0C-5.5-3.5-7.5-11.5 0-14C7.5-11.5 5.5-3.5 0 0Z';

export function Bougainvillea({ className = '', flip = false, seed = 7 }) {
  const rnd = seeded(seed);
  const leaves = Array.from({ length: 9 }, () => ({ x: 8 + rnd() * 104, y: 10 + rnd() * 70, r: rnd() * 360, s: 0.7 + rnd() * 0.5 }));
  const florets = Array.from({ length: 11 }, () => ({
    x: 10 + rnd() * 96,
    y: 8 + rnd() * 66,
    r: rnd() * 120,
    s: 0.55 + rnd() * 0.45,
    c: ['#E58FB6', '#D46A9C', '#F2B8D0', PINK][Math.floor(rnd() * 4)],
  }));
  return (
    <svg className={`rk-bougain ${className}`} viewBox="0 0 120 90" style={flip ? { transform: 'scaleX(-1)' } : undefined} {...svgProps}>
      <path d="M2 6C30 10 52 26 70 44C84 58 96 72 112 84" stroke="#4E3A2E" strokeWidth="1.6" fill="none" opacity=".8" />
      <path d="M36 18C40 34 38 48 30 62M70 44C64 56 62 66 64 80" stroke="#4E3A2E" strokeWidth="1" fill="none" opacity=".7" />
      {leaves.map((l, i) => (
        <ellipse key={`l${i}`} cx={l.x} cy={l.y} rx={7 * l.s} ry={3.4 * l.s} transform={`rotate(${l.r} ${l.x} ${l.y})`} fill="#4F6E56" opacity=".9" />
      ))}
      {florets.map((f, i) => (
        <g key={`f${i}`} transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
          {[0, 120, 240].map((a) => (
            <path key={a} d={BRACT} transform={`rotate(${a})`} fill={f.c} stroke="#B4527F" strokeWidth=".5" />
          ))}
          <circle r="1.6" fill="#FFF3D6" />
        </g>
      ))}
    </svg>
  );
}

/* ── Wax seal and tassels ────────────────────────────────────────────── */

export function WaxSeal({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-seal-svg ${className}`} viewBox="0 0 100 100" {...svgProps}>
      <defs>
        <radialGradient id={`${p}wax`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#F8E6AE" />
          <stop offset=".35" stopColor="#D9B45E" />
          <stop offset=".72" stopColor="#B08634" />
          <stop offset="1" stopColor="#6F521C" />
        </radialGradient>
        <radialGradient id={`${p}disc`} cx="42%" cy="36%" r="70%">
          <stop offset="0" stopColor="#F3DC95" />
          <stop offset=".7" stopColor="#C9A24B" />
          <stop offset="1" stopColor="#9A7631" />
        </radialGradient>
      </defs>
      <path
        d="M50 4C58 3 64 8 72 8C80 9 84 16 90 22C95 29 93 36 96 44C99 52 94 58 94 66C93 75 86 80 80 86C74 92 66 91 58 95C50 98 44 94 36 94C27 93 22 87 15 82C9 77 9 69 5 61C2 53 6 46 5 38C5 29 11 24 17 17C23 11 30 11 38 7C42 5 46 4 50 4Z"
        fill={`url(#${p}wax)`}
      />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#8C6A2A" strokeWidth="2.2" opacity=".55" />
      <circle cx="50" cy="50" r="31" fill={`url(#${p}disc)`} />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#FFF1C7" strokeWidth=".8" opacity=".7" />
      <circle cx="50" cy="50" r="26.5" fill="none" stroke="#8C6A2A" strokeWidth=".8" strokeDasharray=".1 3.2" strokeLinecap="round" />
      {/* embossed peacock feather: a light edge above, a shadow below */}
      <g transform="translate(36 22) scale(.7)" fill="none" strokeLinecap="round">
        <g stroke="#FFF4D2" strokeWidth="1.6" opacity=".75" transform="translate(-.7 -.7)">
          <path d="M20 3C31 11 34 27 27 40C24 46 21.5 50 20 56C18.5 50 16 46 13 40C6 27 9 11 20 3Z" />
          <ellipse cx="20" cy="22" rx="6" ry="8" />
          <path d="M20 70V30" />
        </g>
        <g stroke="#7A5A1F" strokeWidth="1.6">
          <path d="M20 3C31 11 34 27 27 40C24 46 21.5 50 20 56C18.5 50 16 46 13 40C6 27 9 11 20 3Z" />
          <ellipse cx="20" cy="22" rx="6" ry="8" />
          <path d="M20 70V30" />
        </g>
        <ellipse cx="20" cy="23" rx="2.6" ry="3.6" fill="#7A5A1F" stroke="none" />
      </g>
      <path className="rk-seal-crack" d="M50 6L46 22L54 33L45 47L55 60L47 74L52 94" fill="none" stroke="#4E3812" strokeWidth="1.8" strokeLinejoin="round" />
      <ellipse cx="36" cy="26" rx="10" ry="5" fill="#FFF6DA" opacity=".35" transform="rotate(-30 36 26)" />
    </svg>
  );
}

export function Tassel({ className = '', style }) {
  const p = useSvgId();
  return (
    <svg className={`rk-tassel ${className}`} style={style} viewBox="0 0 20 80" {...svgProps}>
      <defs>
        <linearGradient id={`${p}g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={GOLD_DARK} />
          <stop offset=".45" stopColor={GOLD_LIGHT} />
          <stop offset="1" stopColor={GOLD_DARK} />
        </linearGradient>
      </defs>
      <path d="M10 0C12 10 8 18 10 27" stroke={GOLD} strokeWidth="1.6" fill="none" />
      <circle cx="10" cy="30" r="4.2" fill={`url(#${p}g)`} />
      <rect x="6" y="33.5" width="8" height="3" rx="1" fill={GOLD_DARK} />
      <path d="M6.2 36C3.6 50 3.4 62 4.2 72H15.8C16.6 62 16.4 50 13.8 36Z" fill={`url(#${p}g)`} />
      <path d="M6.5 37L4.8 72M8.2 37L7.6 74M10 37V75M11.8 37L12.4 74M13.5 37L15.2 72" stroke="#7A5A1F" strokeWidth=".6" opacity=".6" />
    </svg>
  );
}

/* ── Event icons (gold line art) ─────────────────────────────────────── */

export function EventIcon({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  let body;
  switch (type) {
    case 'haldi':
      body = (
        <>
          <path d="M3 12H21C21 17 17 20 12 20C7 20 3 17 3 12Z" />
          <path d="M6 12C7 9.4 9.6 8.4 12 9.2C14.4 8.4 17 9.4 18 12" />
          <path d="M9.5 20L8.6 22H15.4L14.5 20" />
          <path d="M16 9L20.5 3.5" />
          <circle cx="7" cy="5.5" r="1.6" />
          <path d="M7 2.6V3.6M7 7.4V8.4M4.1 5.5H5.1M8.9 5.5H9.9" />
        </>
      );
      break;
    case 'mehndi':
      body = (
        <>
          <path d="M7.5 21.5C6 18.5 5.2 15.5 5.6 12.5L5.8 8.2C5.9 6.8 7.9 6.8 8 8.2L8.2 11.5" />
          <path d="M8.2 11.5V4.2C8.2 2.8 10.4 2.8 10.4 4.2V11" />
          <path d="M10.4 11V3.2C10.4 1.8 12.6 1.8 12.6 3.2V11" />
          <path d="M12.6 11V4.4C12.6 3 14.8 3 14.8 4.4V12.6" />
          <path d="M14.8 12.6C15.8 11 17.6 10.2 18.8 11C18 13.2 16.8 15.8 15.8 18C14.8 20.4 13.2 21.5 11 21.5H7.5" />
          <circle cx="11" cy="15.4" r="2.1" />
          <circle cx="11" cy="15.4" r=".5" fill="currentColor" />
          <path d="M9.3 6.5h.01M11.5 5.6h.01M13.7 7h.01" strokeWidth="1.6" />
        </>
      );
      break;
    case 'sangeet':
      body = (
        <>
          <ellipse cx="5" cy="12" rx="2.4" ry="5" />
          <ellipse cx="19" cy="12" rx="2.4" ry="5" />
          <path d="M5 7C9 5.6 15 5.6 19 7M5 17C9 18.4 15 18.4 19 17" />
          <path d="M6.8 7.2L9 16.9L11.2 6.4L13.4 17.4L15.6 6.6L17.4 16.4" strokeWidth="1" />
          <path d="M20 4.5L22.5 2M2 21.5L4.5 19" />
        </>
      );
      break;
    case 'diya':
      body = (
        <>
          <path d="M12 2.8C13.9 5.2 14.6 7 14.6 8.6C14.6 10.2 13.4 11.4 12 11.4C10.6 11.4 9.4 10.2 9.4 8.6C9.4 7 10.1 5.2 12 2.8Z" />
          <path d="M12 7.6C12.6 8.4 12.9 9 12.9 9.5C12.9 10 12.5 10.3 12 10.3C11.5 10.3 11.1 10 11.1 9.5C11.1 9 11.4 8.4 12 7.6Z" fill="currentColor" stroke="none" />
          <path d="M3 14H21C20.2 17.6 16.8 19.4 12 19.4C7.2 19.4 3.8 17.6 3 14Z" />
          <path d="M21 14L22.8 12.6" />
          <path d="M9.6 19.4L9 21.6H15L14.4 19.4" />
          <path d="M7 16.3h.01M12 16.8h.01M17 16.3h.01" strokeWidth="1.6" />
        </>
      );
      break;
    case 'feast':
      body = (
        <>
          <ellipse cx="12" cy="16" rx="9.6" ry="4.6" />
          <ellipse cx="12" cy="16" rx="6.6" ry="2.8" />
          <path d="M7.6 15.8C7.6 14 10.2 14 10.2 15.8M10.7 14.9C10.7 13.1 13.3 13.1 13.3 14.9M13.8 15.8C13.8 14 16.4 14 16.4 15.8" />
          <path d="M8.9 10.6C8.2 9.6 9.6 8.6 8.9 7.6M12 9.6C11.3 8.6 12.7 7.6 12 6.6M15.1 10.6C14.4 9.6 15.8 8.6 15.1 7.6" />
        </>
      );
      break;
    case 'horse':
      body = (
        <>
          <path d="M5.2 21.6C4.9 16.4 5.9 12 8.4 8.4L9.4 3.4L11.6 5.4C14.6 5.8 17.4 8.1 19.6 11.6C20.4 12.9 20 14.6 18.5 14.6C16.9 14.6 15.6 13.8 14.5 12.8C13.1 14.6 13.4 18 15.9 21.6" />
          <path d="M5.2 21.6H15.9" />
          <path d="M8.6 6.9C7.3 7.1 6.4 8 6.1 9.2M7.6 9.9C6.3 10.2 5.5 11.1 5.2 12.3M6.9 13.1C5.8 13.4 5 14.3 4.8 15.4" />
          <path d="M11.6 5.4C11.7 3.6 12.8 2.3 14.6 1.9" />
          <path d="M13.9 8.6h.01" strokeWidth="1.9" />
          <path d="M18.5 12.5h.01" strokeWidth="1.6" />
          <path d="M12.6 6.6C13.8 8.6 14.6 10.6 14.5 12.8" strokeWidth=".9" />
        </>
      );
      break;
    default:
      body = (
        <>
          <path d="M7.4 11.2C4.4 13.6 4.6 20.2 12 21C19.4 20.2 19.6 13.6 16.6 11.2Z" />
          <path d="M9 9H15V11.2H9Z" />
          <ellipse cx="12" cy="5.6" rx="2.8" ry="3.2" />
          <path d="M9 9C7.4 7.2 5.4 6.8 3.4 7.6M9.6 9C8.6 6.6 7.4 5.4 5.6 4.6M15 9C16.6 7.2 18.6 6.8 20.6 7.6M14.4 9C15.4 6.6 16.6 5.4 18.4 4.6" />
          <path d="M7 15.2H17" />
          <path d="M10 17.6h.01M12 17.6h.01M14 17.6h.01" strokeWidth="1.6" />
        </>
      );
  }
  return (
    <svg viewBox="0 0 24 24" {...common} {...svgProps}>
      {body}
    </svg>
  );
}

/* ── Small gold palace (venue) ───────────────────────────────────────── */

export function PalaceLine({ className = '' }) {
  return (
    <svg className={`rk-palace ${className}`} viewBox="0 0 160 66" fill="none" stroke={GOLD} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...svgProps}>
      <path d="M4 62H156" />
      <path d="M12 62V32M9.5 32H14.5M12 32C10 29 10.5 26 12 24C13.5 26 14 29 12 32ZM12 24V21" />
      <path d="M148 62V32M145.5 32H150.5M148 32C146 29 146.5 26 148 24C149.5 26 150 29 148 32ZM148 24V21" />
      <path d="M20 62V42H50M110 42H140V62" />
      <path d="M26 42C26 35 31 32 35 31C39 32 44 35 44 42M35 31V27" />
      <path d="M116 42C116 35 121 32 125 31C129 32 134 35 134 42M125 31V27" />
      <path d="M24 62V52C24 48 30 48 30 52V62M40 62V52C40 48 46 48 46 52V62" />
      <path d="M114 62V52C114 48 120 48 120 52V62M130 62V52C130 48 136 48 136 52V62" />
      <path d="M50 62V34H110V62" />
      <path d="M62 34C62 20 72 14 80 12C88 14 98 20 98 34" />
      <path d="M60 34H100M80 12V6M78.5 6H81.5" />
      <circle cx="80" cy="4.2" r="1.3" fill={GOLD} stroke="none" />
      <path d="M56 62V48C56 43 64 43 64 48V62M96 62V48C96 43 104 43 104 48V62" />
      <path d="M73 62V45C73 38 87 38 87 45V62" />
      <path d="M50 38H110" opacity=".6" />
    </svg>
  );
}

/* ── Flowering kadamba tree (cover page, left) ───────────────────────── */

export function FloweringTree({ className = '' }) {
  const p = useSvgId();
  const rnd = seeded(23);
  const clusters = [
    [70, 40, 26],
    [42, 70, 22],
    [96, 74, 20],
    [60, 104, 18],
    [26, 118, 15],
    [88, 120, 14],
  ];
  const blossoms = [];
  clusters.forEach(([cx, cy, r]) => {
    for (let i = 0; i < 16; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * r;
      blossoms.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.8, s: 1.6 + rnd() * 2.6, k: rnd() });
    }
  });
  return (
    <svg className={`rk-tree ${className}`} viewBox="0 0 120 300" {...svgProps}>
      <defs>
        <linearGradient id={`${p}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2A1838" />
          <stop offset="1" stopColor="#4A2E5E" />
        </linearGradient>
      </defs>
      <path d="M8 300C16 252 12 214 24 180C34 150 40 128 56 104C66 88 70 66 70 44L76 46C78 70 74 92 64 110C50 134 44 156 36 184C26 220 30 256 24 300Z" fill={`url(#${p}t)`} stroke={GOLD} strokeWidth=".7" />
      <g fill="none" stroke="#3A2550" strokeWidth="3.4" strokeLinecap="round">
        <path d="M46 132C38 118 34 102 40 72" />
        <path d="M60 106C74 98 88 92 96 76" />
        <path d="M30 170C22 158 20 140 26 118" />
        <path d="M54 118C66 120 80 120 88 120" />
      </g>
      <g fill="none" stroke={GOLD} strokeWidth=".5" strokeLinecap="round" opacity=".6">
        <path d="M46 132C38 118 34 102 40 72M60 106C74 98 88 92 96 76M30 170C22 158 20 140 26 118" />
      </g>
      {blossoms.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={b.k > 0.82 ? GOLD_LIGHT : b.k > 0.45 ? PINK : BLUSH} opacity={b.k > 0.82 ? 0.95 : 0.88} />
      ))}
      {blossoms
        .filter((_, i) => i % 5 === 0)
        .map((b, i) => (
          <circle key={`c${i}`} cx={b.x} cy={b.y} r={b.s * 0.35} fill={GOLD} />
        ))}
    </svg>
  );
}

/* ── Sheer pink drapes framing a picture ─────────────────────────────── */

export function Drapes({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={`rk-drapes ${className}`} viewBox="0 0 300 260" preserveAspectRatio="none" {...svgProps}>
      <defs>
        <linearGradient id={`${p}d`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={BLUSH} stopOpacity=".92" />
          <stop offset=".6" stopColor={PINK} stopOpacity=".6" />
          <stop offset="1" stopColor={PINK} stopOpacity=".25" />
        </linearGradient>
        <linearGradient id={`${p}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BLUSH} stopOpacity=".95" />
          <stop offset="1" stopColor={PINK} stopOpacity=".75" />
        </linearGradient>
      </defs>
      <g>
        <path d="M0 0H78C66 40 48 86 40 124C36 150 38 176 30 210C26 228 20 246 18 260H0Z" fill={`url(#${p}d)`} />
        <path d="M14 6C20 60 22 100 24 132M30 8C38 54 34 100 32 132M48 8C46 50 40 96 36 128" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth="1" fill="none" />
        <path d="M24 140C22 180 16 220 8 258M32 140C30 186 28 224 22 258" stroke="#C98AA8" strokeOpacity=".45" strokeWidth="1" fill="none" />
        <ellipse cx="34" cy="134" rx="10" ry="4.5" fill={GOLD} transform="rotate(-12 34 134)" />
        <path d="M30 138l-3 16M34 138v18M38 138l3 16" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" />
      </g>
      <g transform="translate(300 0) scale(-1 1)">
        <path d="M0 0H78C66 40 48 86 40 124C36 150 38 176 30 210C26 228 20 246 18 260H0Z" fill={`url(#${p}d)`} />
        <path d="M14 6C20 60 22 100 24 132M30 8C38 54 34 100 32 132M48 8C46 50 40 96 36 128" stroke="#FFFFFF" strokeOpacity=".45" strokeWidth="1" fill="none" />
        <path d="M24 140C22 180 16 220 8 258M32 140C30 186 28 224 22 258" stroke="#C98AA8" strokeOpacity=".45" strokeWidth="1" fill="none" />
        <ellipse cx="34" cy="134" rx="10" ry="4.5" fill={GOLD} transform="rotate(-12 34 134)" />
        <path d="M30 138l-3 16M34 138v18M38 138l3 16" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" />
      </g>
      <path d="M0 0H300V14Q270 40 240 14Q210 40 180 14Q150 40 120 14Q90 40 60 14Q30 40 0 14Z" fill={`url(#${p}v)`} />
      <path d="M0 14Q30 40 60 14Q90 40 120 14Q150 40 180 14Q210 40 240 14Q270 40 300 14" stroke={GOLD} strokeWidth="1.2" fill="none" />
      {[60, 120, 180, 240].map((x) => (
        <g key={x}>
          <circle cx={x} cy="15" r="2.6" fill={GOLD} />
          <path d={`M${x} 17v9`} stroke={GOLD} strokeWidth="1.2" />
          <path d={`M${x - 2} 26h4l-1 5h-2z`} fill={GOLD} />
        </g>
      ))}
    </svg>
  );
}

/* ── Radha & Krishna (gold line art) ─────────────────────────────────── */

/** The couple in a 300 × 400 space: Krishna with his flute and peacock crown, Radha beside him. */
function Couple({ p }) {
  const outline = { stroke: GOLD, strokeWidth: 1.1, strokeLinejoin: 'round' };
  const arm = (d, color) => (
    <>
      <path d={d} stroke={GOLD} strokeWidth="9.4" strokeLinecap="round" fill="none" />
      <path d={d} stroke={color} strokeWidth="7.4" strokeLinecap="round" fill="none" />
    </>
  );
  const KRISHNA = '#2E3A74';
  const RADHA = '#4B2B60';
  return (
    <g>
      {/* Radha's dupatta, flowing behind her */}
      <path
        d="M114 120C100 134 90 156 82 182C72 222 56 266 44 318C38 350 40 378 48 394H82C80 360 86 306 98 256C104 228 110 204 116 180Z"
        fill={`url(#${p}veil)`}
        {...outline}
        strokeWidth=".8"
      />
      <path d="M100 160C90 210 76 270 64 340M108 170C100 230 90 300 84 380" stroke={GOLD} strokeWidth=".5" opacity=".45" fill="none" />

      {/* Krishna */}
      <path d="M166 112C163 126 162 138 159 152L168 147C168 136 170 126 172 118ZM190 112C193 126 195 138 198 152L189 147C188 136 186 126 184 118Z" fill="#1E2550" />
      <path d="M164 214C176 210 186 210 192 214C199 236 201 262 199 290C197 320 195 352 197 386L184 388C182 360 180 330 178 302C176 330 172 360 168 388L157 386C159 352 157 320 157 290C156 262 158 236 164 214Z" fill={`url(#${p}pitambar)`} {...outline} />
      <path d="M172 216C170 240 174 262 170 288L177 288C181 262 179 240 181 216Z" fill={PINK} opacity=".9" />
      <path d="M160 146C166 138 190 138 197 146C197 160 193 176 191 192C190 202 189 210 190 218H166C167 210 166 202 164 192C162 176 160 160 160 146Z" fill={KRISHNA} {...outline} />
      <path d="M163 146C166 196 176 234 178 240C180 234 190 196 194 146" stroke={BLUSH} strokeWidth="3" strokeDasharray=".1 5" strokeLinecap="round" fill="none" />
      <path d="M163 146C166 196 176 234 178 240C180 234 190 196 194 146" stroke={GOLD} strokeWidth=".6" fill="none" opacity=".7" />
      <rect x="172.5" y="126" width="11" height="14" rx="4" fill={KRISHNA} />
      <ellipse cx="178" cy="117" rx="12.5" ry="15" fill={KRISHNA} {...outline} />
      <path d="M165 108C164 98 167 90 170 84L174 92L178 72L182 92L186 84C189 90 192 98 191 108Z" fill={`url(#${p}gold)`} stroke={GOLD_DARK} strokeWidth=".6" />
      <circle cx="178" cy="98" r="2.2" fill="#D46A9C" />
      <g transform="translate(176 26) rotate(22 20 56) scale(.8)">
        <FeatherShape p={p} />
      </g>
      <ellipse cx="168" cy="122" rx="1.6" ry="2.4" fill={GOLD_LIGHT} />
      {arm('M162 150C155 164 155 176 162 182C171 172 179 142 188 128', KRISHNA)}
      {arm('M195 150C204 164 216 172 225 162C229 154 231 144 234 135', KRISHNA)}
      <path d="M168 123L258 140" stroke={`url(#${p}flute)`} strokeWidth="3.6" strokeLinecap="round" />
      {[196, 205, 214, 243, 250].map((x) => (
        <circle key={x} cx={x} cy={123 + ((x - 168) * 17) / 90} r=".9" fill={PLUM} />
      ))}
      <path d="M254 140c1 5-1.5 7 0 11" stroke={GOLD} strokeWidth=".9" fill="none" />
      <path d="M252 151h4l-.6 6h-2.8z" fill={PINK} />
      <ellipse cx="163" cy="390" rx="7" ry="3" fill={KRISHNA} {...outline} />
      <ellipse cx="191" cy="390" rx="7" ry="3" fill={KRISHNA} {...outline} />

      {/* Radha */}
      <path d="M115 198C121 195 129 195 134 198C144 236 156 300 170 386Q150 397 122 395Q96 397 74 386C88 300 104 236 115 198Z" fill={`url(#${p}lehenga)`} {...outline} />
      <path d="M74 386Q96 397 122 395Q150 397 170 386" stroke={GOLD_LIGHT} strokeWidth="3" fill="none" />
      <path d="M77 376Q98 386 122 384Q148 386 167 376" stroke={GOLD} strokeWidth=".8" strokeDasharray="2 2.5" fill="none" />
      <path d="M122 200L119 392M126 200L137 392M118 200L100 390M130 200L153 390" stroke={GOLD} strokeWidth=".5" opacity=".55" />
      <path d="M112 152C118 146 132 146 138 152C137 166 134 182 132 200H116C115 182 113 166 112 152Z" fill={RADHA} {...outline} />
      <path d="M113 152C122 168 128 186 131 200" stroke={PINK} strokeWidth="5" opacity=".55" fill="none" />
      <rect x="119" y="140" width="10" height="12" rx="4" fill={RADHA} />
      <ellipse cx="124" cy="133" rx="11.5" ry="14" fill={RADHA} transform="rotate(10 124 133)" {...outline} />
      <path d="M109 133C107 116 121 107 134 115C140 119 141 127 139 136C136 130 132 123 124 121C116 121 112 127 109 133Z" fill={`url(#${p}veil)`} {...outline} strokeWidth=".8" />
      <circle cx="127" cy="121.5" r="1.8" fill={GOLD_LIGHT} />
      <circle cx="133" cy="138" r="1.3" fill={GOLD_LIGHT} />
      {arm('M136 155C145 168 152 170 161 160', RADHA)}
      {arm('M113 156C106 172 106 188 116 196', RADHA)}
      <LotusShape x={106} y={186} scale={0.36} />
    </g>
  );
}

function SceneDefs({ p }) {
  return (
    <>
      <FeatherDefs p={p} />
      <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={LAVENDER} />
        <stop offset=".5" stopColor={MAUVE} />
        <stop offset="1" stopColor={PLUM} />
      </linearGradient>
      <radialGradient id={`${p}moon`}>
        <stop offset="0" stopColor="#FFF4F8" stopOpacity=".95" />
        <stop offset=".55" stopColor={BLUSH} stopOpacity=".75" />
        <stop offset=".85" stopColor={PINK} stopOpacity=".25" />
        <stop offset="1" stopColor={PINK} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${p}water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A3C78" />
        <stop offset="1" stopColor="#24163A" />
      </linearGradient>
      <linearGradient id={`${p}pitambar`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F3D98C" />
        <stop offset=".6" stopColor="#D9B45E" />
        <stop offset="1" stopColor="#A47E33" />
      </linearGradient>
      <linearGradient id={`${p}lehenga`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#D79BBD" />
        <stop offset=".55" stopColor="#B57CA8" />
        <stop offset="1" stopColor="#8E5A8E" />
      </linearGradient>
      <linearGradient id={`${p}veil`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={BLUSH} stopOpacity=".75" />
        <stop offset="1" stopColor={PINK} stopOpacity=".35" />
      </linearGradient>
      <linearGradient id={`${p}flute`} gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="144">
        <stop offset="0" stopColor="#F6E7B4" />
        <stop offset="1" stopColor={GOLD_DARK} />
      </linearGradient>
      <DiyaDefs p={p} />
    </>
  );
}

function Stars({ count, w, h, seed }) {
  const rnd = seeded(seed);
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} cx={rnd() * w} cy={rnd() * h} r={0.5 + rnd() * 1.1} fill="#FFF8EE" opacity={0.35 + rnd() * 0.5} />
  ));
}

/** Fallback for rk-cover: the couple standing before a rising moon. */
export function CoverScene({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={className} viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <SceneDefs p={p} />
      </defs>
      <rect width="300" height="400" fill={`url(#${p}sky)`} />
      <Stars count={26} w={300} h={220} seed={5} />
      <circle cx="150" cy="160" r="128" fill={`url(#${p}moon)`} />
      <circle cx="150" cy="160" r="104" fill="none" stroke={GOLD} strokeWidth=".7" opacity=".6" />
      <circle cx="150" cy="160" r="96" fill="none" stroke={GOLD} strokeWidth=".6" strokeDasharray="1 4" opacity=".6" />
      <rect y="372" width="300" height="28" fill={`url(#${p}water)`} />
      <path d="M0 372H300" stroke={GOLD} strokeWidth=".6" opacity=".6" />
      <Couple p={p} />
      <LotusShape x={6} y={360} scale={0.7} />
      <LotusShape x={246} y={362} scale={0.6} />
    </svg>
  );
}

/** Fallback for rk-envelope-art: Krishna's flute and Radha leaning close, framed by lotuses. */
export function FluteScene({ className = '', view = '52 52 220 220' }) {
  const p = useSvgId();
  return (
    <svg className={className} viewBox={view} preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <SceneDefs p={p} />
      </defs>
      <rect x="0" y="0" width="300" height="400" fill={`url(#${p}sky)`} />
      <Stars count={18} w={300} h={160} seed={11} />
      <circle cx="160" cy="146" r="112" fill={`url(#${p}moon)`} />
      <Couple p={p} />
      <LotusShape x={52} y={236} scale={0.75} />
      <LotusShape x={120} y={244} scale={0.6} />
      <LotusShape x={214} y={236} scale={0.75} />
    </svg>
  );
}

function FloatingDiyas({ p, items }) {
  return items.map(([x, y, s], i) => (
    <g key={i}>
      <ellipse cx={x + 20 * s} cy={y + 46 * s} rx={10 * s} ry={2 * s} fill={GLOW} opacity=".25" />
      <DiyaShape p={p} x={x} y={y} scale={s} />
    </g>
  ));
}

/** Fallback for rk-mandap: the couple under a floral mandap on a lake of floating diyas. */
export function MandapScene({ className = '' }) {
  const p = useSvgId();
  return (
    <svg className={className} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <SceneDefs p={p} />
        <linearGradient id={`${p}dome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B3A74" />
          <stop offset="1" stopColor={PLUM} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${p}sky)`} />
      <Stars count={30} w={400} h={120} seed={31} />
      <circle cx="318" cy="46" r="34" fill={`url(#${p}moon)`} />
      <path d="M0 160C30 148 60 152 90 146C120 140 140 150 170 150C230 150 270 140 310 146C350 152 380 146 400 150V170H0Z" fill="#2E1C40" />
      <rect y="166" width="400" height="94" fill={`url(#${p}water)`} />
      <g opacity=".25" transform="translate(0 338) scale(1 -1)">
        <path d="M126 92C130 60 170 44 200 40C230 44 270 60 274 92Z" fill={BLUSH} />
        <rect x="134" y="92" width="8" height="78" fill={BLUSH} />
        <rect x="258" y="92" width="8" height="78" fill={BLUSH} />
      </g>
      <rect x="116" y="164" width="168" height="8" rx="2" fill={PLUM} stroke={GOLD} strokeWidth=".8" />
      <rect x="156" y="96" width="5" height="68" fill="#4A2E5E" />
      <rect x="239" y="96" width="5" height="68" fill="#4A2E5E" />
      <rect x="134" y="94" width="8" height="70" fill={`url(#${p}gold)`} />
      <rect x="258" y="94" width="8" height="70" fill={`url(#${p}gold)`} />
      <path d="M126 92C130 60 170 44 200 40C230 44 270 60 274 92Z" fill={`url(#${p}dome)`} stroke={GOLD} strokeWidth="1" />
      <path d="M150 88C156 66 178 54 200 52C222 54 244 66 250 88" stroke={GOLD} strokeWidth=".6" fill="none" opacity=".6" />
      <rect x="122" y="90" width="156" height="6" rx="2" fill={`url(#${p}gold)`} />
      <path d="M196 40C196 32 204 32 204 40ZM200 31V22" stroke={GOLD} strokeWidth="1" fill={GOLD} />
      <circle cx="200" cy="21" r="2" fill={GOLD} />
      <path d="M140 100Q170 126 200 100Q230 126 260 100" stroke={PINK} strokeWidth="3.4" strokeDasharray=".1 4.6" strokeLinecap="round" fill="none" />
      <path d="M140 100Q170 118 200 100Q230 118 260 100" stroke={GOLD_LIGHT} strokeWidth="2.6" strokeDasharray=".1 5" strokeLinecap="round" fill="none" />
      <path d="M138 98V160M262 98V160" stroke={PINK} strokeWidth="3" strokeDasharray=".1 5" strokeLinecap="round" />
      {/* the couple, seated by the sacred fire */}
      <path d="M170 164C170 146 176 138 184 138C192 138 196 146 196 164Z" fill="#2E3A74" stroke={GOLD} strokeWidth=".8" />
      <circle cx="184" cy="130" r="7" fill="#2E3A74" stroke={GOLD} strokeWidth=".8" />
      <path d="M178 126L181 116L184 122L187 116L190 126Z" fill={GOLD} />
      <path d="M188 116C192 106 196 102 198 98C196 106 194 112 190 118Z" fill="#2D7A78" stroke={GOLD} strokeWidth=".5" />
      <path d="M204 164C204 148 210 141 217 141C224 141 230 148 230 164Z" fill={`url(#${p}lehenga)`} stroke={GOLD} strokeWidth=".8" />
      <circle cx="216" cy="133" r="6.5" fill="#4B2B60" stroke={GOLD} strokeWidth=".8" />
      <path d="M208 136C206 124 216 120 224 126C226 132 228 140 230 150C224 142 220 132 216 128C212 128 210 132 208 136Z" fill={`url(#${p}veil)`} />
      <DiyaShape p={p} x={190} y={136} scale={0.5} />
      <FloatingDiyas
        p={p}
        items={[
          [30, 184, 0.45],
          [78, 214, 0.55],
          [112, 190, 0.38],
          [262, 196, 0.42],
          [300, 222, 0.58],
          [344, 186, 0.42],
          [160, 224, 0.5],
          [214, 232, 0.46],
        ]}
      />
      <LotusShape x={4} y={226} scale={0.6} />
      <LotusShape x={350} y={232} scale={0.55} />
    </svg>
  );
}

/** Fallback for rk-lotus-pond: a glowing pond with lotuses and diyas (a header strip). */
export function LotusPondScene({ className = '' }) {
  const p = useSvgId();
  const pads = [
    [40, 92, 26],
    [118, 102, 20],
    [196, 90, 30],
    [282, 100, 22],
    [360, 92, 26],
  ];
  return (
    <svg className={className} viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <SceneDefs p={p} />
      </defs>
      <rect width="400" height="130" fill={`url(#${p}water)`} />
      <rect width="400" height="40" fill={MAUVE} opacity=".55" />
      <path d="M0 40C80 34 140 44 200 38C260 32 330 44 400 38" stroke={BLUSH} strokeWidth="1" opacity=".5" fill="none" />
      {pads.map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.32} fill="#3E5C56" stroke={GOLD} strokeWidth=".5" opacity=".9" />
          <path d={`M${x} ${y}L${x + r * 0.9} ${y - r * 0.12}`} stroke="#24163A" strokeWidth="1.2" />
        </g>
      ))}
      {[60, 150, 250, 330].map((x, i) => (
        <ellipse key={x} cx={x} cy={118 - (i % 2) * 6} rx="26" ry="3" fill="none" stroke={BLUSH} strokeWidth=".5" opacity=".35" />
      ))}
      <LotusShape x={14} y={56} scale={0.8} />
      <LotusShape x={168} y={46} scale={1} />
      <LotusShape x={334} y={58} scale={0.8} />
      <FloatingDiyas
        p={p}
        items={[
          [92, 66, 0.6],
          [244, 64, 0.62],
          [300, 84, 0.45],
          [128, 90, 0.42],
        ]}
      />
    </svg>
  );
}

/** Fallback for rk-venue: a garden pavilion at dusk with glowing lamps. */
export function VenueScene({ className = '' }) {
  const p = useSvgId();
  const arches = [146, 182, 218];
  return (
    <svg className={className} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" {...svgProps}>
      <defs>
        <SceneDefs p={p} />
        <linearGradient id={`${p}dusk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MAUVE} />
          <stop offset=".6" stopColor="#B887B4" />
          <stop offset="1" stopColor={PINK} />
        </linearGradient>
        <linearGradient id={`${p}win`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE3A3" />
          <stop offset="1" stopColor={GLOW} />
        </linearGradient>
        <linearGradient id={`${p}path`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BLUSH} stopOpacity=".5" />
          <stop offset="1" stopColor={PINK} stopOpacity=".15" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${p}dusk)`} />
      <Stars count={16} w={400} h={70} seed={41} />
      <rect y="196" width="400" height="64" fill="#2B1A3C" />
      <path d="M176 260L192 206H208L224 260Z" fill={`url(#${p}path)`} />
      {/* trees */}
      <g fill="#2B1A3C">
        <path d="M18 200C12 160 22 110 30 90C38 110 48 160 42 200Z" />
        <path d="M358 200C352 160 362 110 370 90C378 110 388 160 382 200Z" />
        <circle cx="74" cy="150" r="34" />
        <circle cx="96" cy="170" r="26" />
        <circle cx="326" cy="150" r="34" />
        <circle cx="304" cy="170" r="26" />
        <rect x="70" y="160" width="7" height="40" />
        <rect x="322" y="160" width="7" height="40" />
      </g>
      {/* string lights */}
      <path d="M40 96Q100 130 150 110M250 110Q300 130 360 96" stroke={GOLD} strokeWidth=".6" fill="none" opacity=".7" />
      {[52, 70, 88, 106, 124, 142, 258, 276, 294, 312, 330, 348].map((x, i) => {
        const left = x < 200;
        const t = left ? (x - 40) / 110 : (x - 250) / 110;
        const y = left ? 96 + 2 * t * (1 - t) * 34 + t * t * 14 : 110 + 2 * t * (1 - t) * 20 - t * t * 14;
        return (
          <g key={i}>
            <circle cx={x} cy={y + 2} r="4" fill={GLOW} opacity=".3" />
            <circle cx={x} cy={y + 2} r="1.4" fill="#FFF0C2" />
          </g>
        );
      })}
      {/* pavilion */}
      <rect x="116" y="196" width="168" height="10" fill={PLUM} stroke={GOLD} strokeWidth=".7" />
      <rect x="130" y="126" width="140" height="70" fill="#4A2E5E" stroke={GOLD} strokeWidth=".8" />
      {arches.map((x) => (
        <g key={x}>
          <path d={`M${x} 196V156C${x} 144 ${x + 18} 144 ${x + 18} 156V196Z`} fill={`url(#${p}win)`} opacity=".92" />
          <path d={`M${x} 196V156C${x} 144 ${x + 18} 144 ${x + 18} 156V196`} stroke={GOLD} strokeWidth=".8" fill="none" />
          <path d={`M${x + 9} 146V160`} stroke={GOLD_DARK} strokeWidth=".6" />
          <circle cx={x + 9} cy="163" r="2.6" fill="#FFF0C2" />
        </g>
      ))}
      <rect x="124" y="118" width="152" height="9" fill={`url(#${p}gold)`} />
      <path d="M170 118C170 92 186 82 200 80C214 82 230 92 230 118Z" fill={PLUM} stroke={GOLD} strokeWidth=".9" />
      <path d="M200 80V70M197 70H203" stroke={GOLD} strokeWidth="1" />
      <circle cx="200" cy="68" r="1.8" fill={GOLD} />
      <path d="M134 118C134 106 140 101 146 100C152 101 158 106 158 118ZM242 118C242 106 248 101 254 100C260 101 266 106 266 118Z" fill={PLUM} stroke={GOLD} strokeWidth=".8" />
      <path d="M146 100V94M254 100V94" stroke={GOLD} strokeWidth=".9" />
      {/* lamp posts */}
      {[150, 250].map((x) => (
        <g key={x}>
          <rect x={x - 1} y="214" width="2" height="34" fill={GOLD_DARK} />
          <circle cx={x} cy="212" r="12" fill={GLOW} opacity=".25" />
          <path d={`M${x - 4} 206h8l-1.4 9h-5.2z`} fill="#FFE3A3" stroke={GOLD} strokeWidth=".6" />
        </g>
      ))}
      <g fill="#3E5C56" opacity=".9">
        <ellipse cx="120" cy="214" rx="30" ry="7" />
        <ellipse cx="280" cy="214" rx="30" ry="7" />
      </g>
      <LotusShape x={10} y={222} scale={0.55} />
      <LotusShape x={354} y={224} scale={0.5} />
    </svg>
  );
}

/* ── Envelope: flap (two faces) and pocket ───────────────────────────── */

/** The triangular flap. "front" points down over the envelope; "back" is the lining, seen once it flips open. */
export function EnvelopeFlap({ side = 'front' }) {
  const p = useSvgId();
  if (side === 'back') {
    return (
      <svg className="rk-flap-svg" viewBox="0 0 400 280" preserveAspectRatio="none" {...svgProps}>
        <defs>
          <linearGradient id={`${p}lin`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={BLUSH} />
            <stop offset="1" stopColor={PINK} />
          </linearGradient>
          <pattern id={`${p}dots`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.3" fill={GOLD} opacity=".55" />
            <path d="M0 0l2 2M16 16l-2-2" stroke={GOLD} strokeWidth=".5" opacity=".4" />
          </pattern>
        </defs>
        <path d="M0 280H400L214 14Q200-2 186 14Z" fill={`url(#${p}lin)`} />
        <path d="M0 280H400L214 14Q200-2 186 14Z" fill={`url(#${p}dots)`} />
        <path d="M0 280H400L214 14Q200-2 186 14Z" fill="none" stroke={GOLD} strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg className="rk-flap-svg" viewBox="0 0 400 280" preserveAspectRatio="none" {...svgProps}>
      <defs>
        <linearGradient id={`${p}flap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7E5B9A" />
          <stop offset=".55" stopColor={MAUVE} />
          <stop offset="1" stopColor="#4A2E64" />
        </linearGradient>
        <linearGradient id={`${p}g`} x1="0" y1="0" x2="1" y2="1">
          <GoldStops />
        </linearGradient>
      </defs>
      <path d="M0 0H400L214 266Q200 282 186 266Z" fill={`url(#${p}flap)`} />
      <path d="M0 0H400L214 266Q200 282 186 266Z" fill="none" stroke={`url(#${p}g)`} strokeWidth="1.6" />
      <path d="M16 8H384L210.6 256Q200 268 189.4 256Z" fill="none" stroke={GOLD} strokeWidth=".7" opacity=".7" />
      <path d="M40 18H360L206 236" fill="none" stroke={GOLD} strokeWidth=".6" strokeDasharray=".1 6" strokeLinecap="round" opacity=".8" />
      <path d="M40 18L194 236" fill="none" stroke={GOLD} strokeWidth=".6" strokeDasharray=".1 6" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function EnvelopePocket() {
  const p = useSvgId();
  return (
    <svg className="rk-pocket-svg" viewBox="0 0 400 500" preserveAspectRatio="none" {...svgProps}>
      <defs>
        <linearGradient id={`${p}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MAUVE} />
          <stop offset=".6" stopColor="#523466" />
          <stop offset="1" stopColor={PLUM} />
        </linearGradient>
        <linearGradient id={`${p}bottom`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A5796" />
          <stop offset="1" stopColor="#4A2E64" />
        </linearGradient>
        <linearGradient id={`${p}g`} x1="0" y1="0" x2="1" y2="1">
          <GoldStops />
        </linearGradient>
      </defs>
      <path d="M0 14Q0 0 14 0L200 74L386 0Q400 0 400 14V486Q400 500 386 500H14Q0 500 0 486Z" fill={`url(#${p}body)`} />
      <path d="M0 14L200 300L0 486Z" fill="#FFFFFF" opacity=".04" />
      <path d="M0 500L200 292L400 500Z" fill={`url(#${p}bottom)`} opacity=".9" />
      <path d="M8 494L200 300L392 494" fill="none" stroke={GOLD} strokeWidth=".9" opacity=".85" />
      <path d="M0 14Q0 0 14 0L200 74L386 0Q400 0 400 14V486Q400 500 386 500H14Q0 500 0 486Z" fill="none" stroke={`url(#${p}g)`} strokeWidth="1.8" />
      <path d="M12 24L200 92L388 24V482Q388 488 382 488H18Q12 488 12 482Z" fill="none" stroke={GOLD} strokeWidth=".7" opacity=".55" />
    </svg>
  );
}

export function MusicIcon({ on }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...svgProps}>
      <path d="M9 17.5V5.5L19 3.5V15.5" />
      <circle cx="6.6" cy="17.5" r="2.5" fill="currentColor" />
      <circle cx="16.6" cy="15.5" r="2.5" fill="currentColor" />
      {!on && <path d="M3.5 3.5L20.5 20.5" strokeWidth="2" />}
    </svg>
  );
}
