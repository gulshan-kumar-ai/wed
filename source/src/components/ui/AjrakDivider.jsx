import { useId } from 'react';

/**
 * An Ajrak-inspired band — Sindh's block-printed cloth, in its traditional colours
 * (deep crimson, indigo, black and ivory). Repeats 1:1 in CSS pixels across the full width.
 */
export default function AjrakDivider({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const id = `ajrak-${uid}`;
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`block h-7 w-full overflow-hidden bg-[#1C2A63] ${className}`}
    >
      <svg width="100%" height="28" className="block h-7 w-full">
        <defs>
          <pattern id={id} x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            {/* Indigo top & bottom borders */}
            <rect x="0" y="0" width="28" height="28" fill="#1C2A63" />
            {/* Fine white beaded border lines */}
            {[3.5, 10.5, 17.5, 24.5].map((x) => (
              <g key={x}>
                <circle cx={x} cy="2.1" r="0.85" fill="#FBF5EA" />
                <circle cx={x} cy="25.9" r="0.85" fill="#FBF5EA" />
              </g>
            ))}
            {/* Black block-print outline rules */}
            <rect x="0" y="3.8" width="28" height="0.9" fill="#120B08" />
            <rect x="0" y="23.3" width="28" height="0.9" fill="#120B08" />
            {/* Deep crimson central field */}
            <rect x="0" y="4.7" width="28" height="18.6" fill="#8E172C" />
            {/* Indigo diamond medallions at tile seam (0 and 28) with crisp white border */}
            {[0, 28].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},6.5 ${cx + 7.5},14 ${cx},21.5 ${cx - 7.5},14`}
                  fill="#1C2A63"
                  stroke="#FBF5EA"
                  strokeWidth="0.9"
                />
                {/* 4-point white star inside the indigo diamond */}
                <path
                  d={`M${cx} 10.4 L${cx + 1.1} 12.9 L${cx + 3.6} 14 L${cx + 1.1} 15.1 L${cx} 17.6 L${cx - 1.1} 15.1 L${cx - 3.6} 14 L${cx - 1.1} 12.9 Z`}
                  fill="#FBF5EA"
                />
              </g>
            ))}
            {/* Central 8-petal Ajrak flower/star in white with indigo & crimson center */}
            <g transform="translate(14 14)">
              {[0, 90, 180, 270].map((deg) => (
                <path
                  key={`c-${deg}`}
                  d="M0 0 C1.6 -2.2 1.6 -4.6 0 -6.4 C-1.6 -4.6 -1.6 -2.2 0 0 Z"
                  fill="#FBF5EA"
                  transform={`rotate(${deg})`}
                />
              ))}
              {[45, 135, 225, 315].map((deg) => (
                <path
                  key={`d-${deg}`}
                  d="M0 0 C1.1 -1.6 1.1 -3.4 0 -4.8 C-1.1 -3.4 -1.1 -1.6 0 0 Z"
                  fill="#FBF5EA"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="2.2" fill="#1C2A63" />
              <circle cx="0" cy="0" r="0.9" fill="#FBF5EA" />
            </g>
            {/* Tiny white accents at the crimson corners between flowers and diamonds */}
            {[7, 21].map((x) => (
              <g key={x}>
                <circle cx={x} cy="7.2" r="0.75" fill="#FBF5EA" />
                <circle cx={x} cy="20.8" r="0.75" fill="#FBF5EA" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="28" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
