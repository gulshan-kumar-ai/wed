import { useLanguage } from '../../i18n';
import { dayAndTown, weddingDays } from '../../config/weddingDays';

/**
 * The two weddings, one line each: "Grouve & Payal — 19 January 2027 · Mithi".
 * tone="light" on the hero's ivory, tone="dark" on the red invitation card.
 */
export default function WeddingDays({ wedding, tone = 'light', className = '' }) {
  const { language } = useLanguage();
  const dark = tone === 'dark';
  return (
    <ul className={`flex flex-col items-center gap-[0.15em] ${className}`}>
      {weddingDays(wedding, language).map((d) => (
        <li key={d.couple} className="max-w-full text-balance">
          <bdi className={`font-display text-[1.18em] font-semibold italic ${dark ? 'text-ivory' : 'text-crimson'}`}>{d.couple}</bdi>
          <span className={dark ? 'text-gold-light' : 'text-saffron-dark'}> — </span>
          <span className="inline-block max-w-full">{dayAndTown(d)}</span>
        </li>
      ))}
    </ul>
  );
}
