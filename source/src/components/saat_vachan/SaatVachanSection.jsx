import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import ScallopedFrame from '../ui/ScallopedFrame';

/**
 * Saat Vachan: the seven promises spoken during the phere, one card each, swipeable on phones.
 * Pure text — no API, no icons — so it stays tiny and works offline. The titles and meanings are
 * in src/strings.js so the three languages stay together; the numbers are drawn in the UI.
 */
export default function SaatVachanSection() {
  const { t } = useLanguage();
  const vachans = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    n,
    title: t(`vachan${n}Title`),
    meaning: t(`vachan${n}Meaning`),
  }));

  return (
    <section id="saat-vachan" className="relative bg-ivory-deep px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="saat-vachan-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="saat-vachan-heading" eyebrow={t('saatVachanEyebrow')} title={t('saatVachanTitle')} intro={t('saatVachanIntro')} />
        <ol
          aria-label={t('saatVachanTitle')}
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-3 pt-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {vachans.map((v) => (
            <li
              key={v.n}
              className="flex w-[calc(100%-1.75rem)] max-w-[22rem] shrink-0 snap-center md:w-[calc((100%-1.5rem)/2)] md:max-w-none lg:w-[calc((100%-3rem)/3)]"
            >
              <ScallopedFrame className="h-full w-full md:transition-transform md:duration-300 md:hover:-translate-y-1" contentClassName="flex h-full flex-col items-center justify-center px-7 pb-10 pt-9 text-center sm:px-8">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold bg-sindoor font-display text-2xl font-semibold text-ivory shadow-[0_6px_14px_rgba(158,27,50,0.3)]">
                  {v.n}
                </span>
                <h3 className="mt-4 font-display text-[1.35rem] font-semibold leading-tight text-crimson">{v.title}</h3>
                <p className="mt-3 font-sans text-[15px] font-medium leading-snug text-charcoal">{v.meaning}</p>
              </ScallopedFrame>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
