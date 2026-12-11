import { useId } from 'react';
import { mehrabPath } from '../layout/mehrab';
import { LotusIcon, MarigoldIcon } from '../ui/MotifIcons';
import Tilt3D from '../ui/Tilt3D';

const W = 200;
const H = 280;
const OPTS = { spring: 0.42, lobes: 3, depth: 0.6 };

/** A bride's monogram letter in gold script, inside the arch instead of the lotus silhouette. */
function BrideMonogram({ letter }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute left-1/2 top-[54%] h-[64%] w-[72%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <defs>
        <linearGradient id="brideMonoFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2E3B8" />
          <stop offset="0.5" stopColor="#C9A24B" />
          <stop offset="1" stopColor="#8B6B1F" />
        </linearGradient>
      </defs>
      {/* Gentle encircling flourish above and below the letter */}
      <path d="M18 28 Q50 16 82 28" stroke="#C9A24B" strokeWidth="0.8" fill="none" opacity="0.7" />
      <path d="M18 78 Q50 90 82 78" stroke="#C9A24B" strokeWidth="0.8" fill="none" opacity="0.7" />
      <circle cx="50" cy="20" r="1.6" fill="#C9A24B" />
      <circle cx="50" cy="85" r="1.6" fill="#C9A24B" />
      <text
        x="50"
        y="66"
        textAnchor="middle"
        fontFamily="'Great Vibes', 'Noto Naskh Arabic', cursive"
        fontSize="62"
        fill="url(#brideMonoFill)"
      >
        {letter}
      </text>
    </svg>
  );
}

function Caption({ title, name, role }) {
  return (
    <figcaption className="mt-4 text-center">
      {title && (
        <span dir="ltr" className="block font-display text-xl font-medium leading-none text-saffron-dark">
          {title}
        </span>
      )}
      <span dir="ltr" className="mt-1 block text-balance font-display text-[clamp(1.08rem,4.1vw,1.85rem)] font-semibold leading-tight text-crimson">
        {name}
      </span>
      <span className="mt-2 block font-sans text-xs font-semibold uppercase tracking-[0.24em] text-saffron-dark">{role}</span>
    </figcaption>
  );
}

/**
 * Portrait inside a scalloped royal arch with a double gold border.
 * Until a photo is added it shows a small gilded mehrab with a lotus (bride) or
 * marigold (groom) motif, which reads as ornament rather than a missing photo.
 */
export default function ArchPortrait({ name, title, role, photo, alt, monogram, tone = 'saffron', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const inner = mehrabPath(W - 16, H - 12, { ...OPTS, x: 8, y: 8 });
  const outer = mehrabPath(W, H, OPTS);

  if (!photo) {
    const Motif = tone === 'crimson' ? LotusIcon : MarigoldIcon;
    const letter = monogram ? monogram.trim()[0]?.toUpperCase() : null;
    return (
      <figure className={`flex flex-col items-center ${className}`}>
        <Tilt3D className="w-[min(9.5rem,78%)]" maxTilt={7}>
          <div className="relative w-full" aria-hidden="true">
            <svg viewBox={`-6 -10 ${W + 12} ${H + 16}`} className="w-full">
              <path d={outer} fill="#FFFCF5" stroke="#D4AF37" strokeWidth="2.5" />
              <path d={inner} fill={tone === 'crimson' ? '#A93226' : '#E67E22'} fillOpacity="0.07" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="2 5" />
            </svg>
            {/* Brides' cards: a gold monogram letter in place of the lotus silhouette */}
            {tone === 'crimson' && letter ? (
              <BrideMonogram letter={letter} />
            ) : (
              <Motif className="absolute left-1/2 top-[56%] h-[42%] w-[60%] -translate-x-1/2 -translate-y-1/2" />
            )}
          </div>
        </Tilt3D>
        <Caption title={title} name={name} role={role} />
      </figure>
    );
  }

  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <Tilt3D className="w-full" maxTilt={7}>
        <svg viewBox={`-22 -26 ${W + 44} ${H + 30}`} className="w-full drop-shadow-[0_16px_28px_rgba(80,30,10,0.22)]" role="img" aria-label={alt}>
          <defs>
            <clipPath id={`clip-${uid}`}>
              <path d={inner} />
            </clipPath>
          </defs>
          <path d={outer} fill="#FFFCF5" stroke="#D4AF37" strokeWidth="2" />
          <g clipPath={`url(#clip-${uid})`}>
            <image href={photo} x="-30" y="-30" width={W + 60} height={H + 60} preserveAspectRatio="xMidYMid slice" />
          </g>
          <path d={inner} fill="none" stroke="#D4AF37" strokeWidth="3" />
          <path d={inner} fill="none" stroke="#FFF3C4" strokeWidth="0.8" />
        </svg>
      </Tilt3D>
      <Caption title={title} name={name} role={role} />
    </figure>
  );
}
