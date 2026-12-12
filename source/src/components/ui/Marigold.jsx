/**
 * Marigold heads seen from the front, for the garlands: three rings of ruffled petals, each ring
 * shaded from a sunlit centre to a deeper edge, a darker heart, and a soft shadow underneath so a
 * flower in a garland reads as hanging in front of the one behind it.
 *
 * Each picture that uses them draws <MarigoldDefs id=…/> once in its <defs> and places flowers with
 * bloom(): every flower is a <use> of one of three drawings, so a garland of hundreds stays light.
 * The ids carry the picture's own prefix: the garlands repeat on the page, and an id shared with a
 * hidden copy would paint nothing.
 */

const KINDS = {
  orange: { light: '#FFB54D', mid: '#F07F1C', edge: '#C2530A', heart: '#8A3805' },
  gold: { light: '#FFDC6E', mid: '#F5B51E', edge: '#C98806', heart: '#946004' },
  saffron: { light: '#FFC46A', mid: '#E8761E', edge: '#A9450A', heart: '#7A3005' },
};
export const MARIGOLDS = Object.keys(KINDS);

/** A ring of `n` rounded petals around radius `r`, centred on 0,0, as path data. `wobble` varies each
 *  petal's reach a little (from a fixed sequence), as real petals never sit in a perfect circle. */
function ruffle(r, n, phase = 0, wobble = 0) {
  const f = (v) => Math.round(v * 100) / 100;
  const reach = Array.from({ length: n }, (_, i) => r * (1 + wobble * Math.sin(i * 2.399 + phase * 7)));
  const at = (i) => {
    const a = phase + (i / n) * Math.PI * 2;
    return `${f(Math.cos(a) * reach[i % n])} ${f(Math.sin(a) * reach[i % n])}`;
  };
  const rb = f(2 * r * Math.sin(Math.PI / n) * 0.62);
  let d = `M${at(0)}`;
  for (let i = 1; i <= n; i += 1) d += `A${rb} ${rb} 0 0 1 ${at(i)}`;
  return `${d}Z`;
}

// Four rings of petals, each a little irregular and turned against the one below
const RINGS = [ruffle(9.7, 18, 0, 0.05), ruffle(7.6, 15, 0.21, 0.06), ruffle(5.4, 12, 0.47, 0.07), ruffle(3.3, 8, 0.12, 0.08)];
const SHADOW = ruffle(10, 18, 0, 0.05);

/** The three flower drawings and their shading, for a picture's <defs>. */
export function MarigoldDefs({ id }) {
  return MARIGOLDS.map((kind) => {
    const c = KINDS[kind];
    const shade = `${id}-${kind}-shade`;
    return (
      <g key={kind}>
        {/* Lit from above and a little to the left */}
        <radialGradient id={shade} cx="0.5" cy="0.5" r="0.55" fx="0.4" fy="0.34">
          <stop offset="0" stopColor={c.light} />
          <stop offset="0.55" stopColor={c.mid} />
          <stop offset="1" stopColor={c.edge} />
        </radialGradient>
        <symbol id={`${id}-${kind}`} viewBox="-11 -11 22 22" overflow="visible">
          <path d={SHADOW} fill="#3A1003" fillOpacity="0.34" transform="translate(0.8 1.4)" />
          {RINGS.map((ring, i) => (
            // each ring shaded from its own sunlit centre to a deeper petal edge
            <path key={i} d={ring} fill={`url(#${shade})`} stroke={c.edge} strokeOpacity={0.35 + i * 0.08} strokeWidth={0.55 - i * 0.05} />
          ))}
          <circle r="1.2" fill={c.heart} fillOpacity="0.85" />
          <circle cx="-0.4" cy="-0.5" r="0.45" fill={c.light} fillOpacity="0.8" />
        </symbol>
      </g>
    );
  });
}

/** One flower of radius `r` at x, y, turned by `turn` degrees so neighbours never look stamped. */
export function bloom(id, { x, y, r, kind = 'orange', turn = 0, key }) {
  const round = (v) => Math.round(v * 10) / 10;
  return (
    <use
      key={key}
      href={`#${id}-${kind}`}
      x={round(x - r)}
      y={round(y - r)}
      width={round(r * 2)}
      height={round(r * 2)}
      transform={turn ? `rotate(${Math.round(turn)} ${round(x)} ${round(y)})` : undefined}
    />
  );
}

/** A brass bell with its clapper, hanging from x, y (the top of its loop), for a picture's art. */
export function BrassBell({ x, y, s = 1, gold }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="1.5" r="1.6" fill="none" stroke={`url(#${gold})`} strokeWidth="1" />
      <path d="M-7 15 Q-7 4 0 3.5 Q7 4 7 15 L8.5 17 H-8.5 Z" fill={`url(#${gold})`} />
      <path d="M-4.5 13 Q-4.6 6.5 -1 5.4" fill="none" stroke="#FFF3C4" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
      <circle cx="0" cy="18.6" r="1.7" fill="#7A5A12" />
    </g>
  );
}

/** Antique gold, from a bright edge to a deep fold, for bells, beads and finials. */
export function GoldGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#F6E39A" />
      <stop offset="0.45" stopColor="#D4AF37" />
      <stop offset="1" stopColor="#8B6B1F" />
    </linearGradient>
  );
}
