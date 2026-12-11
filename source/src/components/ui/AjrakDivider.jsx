import { useId } from 'react';

/**
 * A slim Ajrak-inspired band — Sindh's block-printed cloth, in its traditional colours
 * (deep crimson, indigo, black and ivory). Used as an 8 px tall divider between sections.
 * The pattern repeats across the full width; nothing in it moves, nothing to click.
 */
export default function AjrakDivider({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const id = `ajrak-${uid}`;
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`block h-2 w-full overflow-hidden ${className}`}
      style={{ background: 'linear-gradient(to right, #FBF5EA, #FBF5EA)' }}
    >
      <svg viewBox="0 0 48 8" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={id} x="0" y="0" width="48" height="8" patternUnits="userSpaceOnUse">
            {/* Indigo field bands, top and bottom */}
            <rect x="0" y="0" width="48" height="1.2" fill="#2E3A8C" />
            <rect x="0" y="6.8" width="48" height="1.2" fill="#2E3A8C" />
            {/* Crimson central band with ivory rosettes */}
            <rect x="0" y="2.4" width="48" height="3.2" fill="#9E1B32" />
            {/* Black hair-line rules at the inside edges */}
            <rect x="0" y="2.1" width="48" height="0.3" fill="#0C0806" />
            <rect x="0" y="5.6" width="48" height="0.3" fill="#0C0806" />
            {/* Repeating four-point stars and dots */}
            {[4, 16, 28, 40].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},2.9 ${cx + 1.2},4 ${cx},5.1 ${cx - 1.2},4`}
                  fill="#FBF5EA"
                />
                <circle cx={cx + 6} cy="4" r="0.6" fill="#FBF5EA" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect x="0" y="0" width="48" height="8" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
