import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import ScallopedFrame from '../ui/ScallopedFrame';
import CardCarousel from '../ui/CardCarousel';

/**
 * Saat Vachan: the seven promises spoken during the phere, one card each, swipeable on phones
 * and navigated with arrows/dots on desktop & tablets.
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
        <div className="mt-8">
          <CardCarousel
            label={t('saatVachanTitle')}
            count={vachans.length}
            itemLabels={vachans.map((v) => `${v.n}. ${v.title}`)}
            prevLabel={t('prevPromise')}
            nextLabel={t('nextPromise')}
          >
            {vachans.map((v) => (
              <li
                key={v.n}
                className="flex w-[calc(100%-1.75rem)] max-w-[22rem] shrink-0 snap-center md:w-[calc((100%-1.5rem)/2)] md:max-w-none md:snap-start lg:w-[calc((100%-3rem)/3)]"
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
          </CardCarousel>
        </div>
      </div>
    </section>
  );
}
