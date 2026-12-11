import { useId } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';

/** Each icon gets its own gold gradient id, so two icons on the page never share (or lose) one. */
function useGold() {
  const id = `guide-gold-${useId().replace(/:/g, '')}`;
  return {
    props: {
      viewBox: '0 0 64 64',
      fill: 'none',
      stroke: `url(#${id})`,
      strokeWidth: 2.2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      className: 'h-14 w-14',
    },
    defs: (
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E3C25C" />
          <stop offset="1" stopColor="#9C7A1E" />
        </linearGradient>
      </defs>
    ),
  };
}

function TravelIcon() {
  const gold = useGold();
  return (
    <svg {...gold.props}>
      {gold.defs}
      <path d="M8 44 H56" stroke="#BF9E3D" />
      <path d="M12 44 V30 a4 4 0 0 1 4 -4 H40 l8 8 h4 a4 4 0 0 1 4 4 V44" fill="#E67E22" fillOpacity="0.12" />
      <circle cx="20" cy="46" r="5" fill="#FDF8F0" />
      <circle cx="46" cy="46" r="5" fill="#FDF8F0" />
      <path d="M18 26 V20 M30 26 V20 M14 20 H34" stroke="#A93226" />
      <path d="M40 18 l6 -6 m0 0 l2 8 m-2 -8 l-8 2" stroke="#A93226" strokeWidth="1.6" />
    </svg>
  );
}

function AttireIcon() {
  const gold = useGold();
  return (
    <svg {...gold.props}>
      {gold.defs}
      <circle cx="48" cy="14" r="6" stroke="#E67E22" />
      <path d="M48 4 v2 M48 22 v2 M38 14 h2 M56 14 h2" stroke="#E67E22" strokeWidth="1.6" />
      <path d="M24 10 h12 l4 8 l-6 4 v32 H26 V22 l-6 -4 z" fill="#A93226" fillOpacity="0.12" />
      <path d="M26 30 h8 M26 38 h8 M26 46 h8" strokeWidth="1.4" />
      <path d="M14 24 l6 -6 M46 24 l-6 -6" strokeWidth="1.4" />
    </svg>
  );
}

function HospitalityIcon() {
  const gold = useGold();
  return (
    <svg {...gold.props}>
      {gold.defs}
      <path d="M12 34 c0 -10 8 -18 20 -18 s20 8 20 18" fill="#E67E22" fillOpacity="0.12" />
      {/* plain gold: a box-relative gradient paints nothing on a line with no height */}
      <path d="M8 34 H56" stroke="#BF9E3D" />
      <path d="M32 16 v-4 M28 12 h8" stroke="#A93226" />
      <path d="M18 44 c4 6 10 8 14 8 s10 -2 14 -8" />
      <path d="M24 34 v4 a8 8 0 0 0 16 0 v-4" stroke="#A93226" strokeWidth="1.6" />
    </svg>
  );
}

/** A number still holding the 'X' placeholders (or too short) is not shown to guests. */
export const isRealNumber = (phone = '') => !/x/i.test(phone) && phone.replace(/\D/g, '').length >= 10;

function Coordinator({ c }) {
  const { t } = useLanguage();
  const digits = c.phone.replace(/\D/g, '');
  return (
    <li className="rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-start">
      <p className="font-sans text-[15px] font-semibold text-charcoal">{c.name}</p>
      <p className="font-sans text-[13px] text-charcoal-soft">{c.role}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-crimson px-4 py-2 font-sans text-[13px] font-semibold text-white hover:bg-crimson-dark">
          <span>{t('call')}</span>
          <bdi dir="ltr">{c.phone}</bdi>
        </a>
        <a
          href={`https://wa.me/${digits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#1F7A4D] px-4 py-2 font-sans text-[13px] font-semibold text-white hover:brightness-110"
        >
          {t('whatsapp')}
        </a>
      </div>
    </li>
  );
}

function Column({ icon, title, children, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center rounded-[1.75rem] border border-gold/60 bg-white/55 px-6 py-7 text-center shadow-[0_16px_40px_rgba(80,30,10,0.08)] sm:px-8"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-ivory shadow-inner">
        <span className="scale-[0.65] block">{icon}</span>
      </span>
      <h3 className="mt-3 font-display text-[1.5rem] font-semibold leading-tight text-crimson">{title}</h3>
      <div className="mt-3 w-full">{children}</div>
    </motion.article>
  );
}

function Points({ points }) {
  return (
    <ul className="space-y-3 text-start">
      {points.map((p) => (
        <li key={p} className="flex gap-3 font-sans text-[15px] leading-relaxed text-charcoal">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron" aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/** Who to contact: the real coordinators, else the family's WhatsApp, else "reply to whoever invited you". */
function Contacts({ hospitality, familyWhatsApp }) {
  const { t } = useLanguage();
  const real = hospitality.coordinators.filter((c) => isRealNumber(c.phone));

  if (real.length) {
    return (
      <>
        <p className="font-sans text-[15px] leading-relaxed text-charcoal">{hospitality.intro}</p>
        <ul className="mt-4 space-y-3">
          {real.map((c) => (
            <Coordinator key={c.phone} c={c} />
          ))}
        </ul>
      </>
    );
  }

  return (
    <>
      <p className="font-sans text-[15px] leading-relaxed text-charcoal">{t('contactFallback')}</p>
      {familyWhatsApp && (
        <a
          href={`https://wa.me/${familyWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1F7A4D] px-5 py-3 font-sans text-[13px] font-semibold text-white shadow-md hover:brightness-110"
        >
          {t('messageFamily')}
        </a>
      )}
    </>
  );
}

/** "Things to Know": travel and arrival for out-of-town guests, then who to contact. */
export default function GuestGuide({ wedding }) {
  const { travel, hospitality } = wedding.guide;
  const { t } = useLanguage();
  return (
    <section className="relative bg-ivory-deep px-5 py-12 sm:px-8 sm:py-14" aria-labelledby="guide-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="guide-heading" eyebrow={t('guideEyebrow')} title={t('guideTitle')} intro="" />
        <div className={`mx-auto mt-8 grid gap-6 md:items-start ${travel ? 'max-w-4xl md:grid-cols-2' : 'max-w-md'}`}>
          {travel && (
            <Column icon={<TravelIcon />} title={travel.title} index={0}>
              <Points points={travel.points} />
            </Column>
          )}
          <Column icon={<HospitalityIcon />} title={hospitality.title} index={travel ? 1 : 0}>
            <Contacts hospitality={hospitality} familyWhatsApp={wedding.rsvp.whatsapp} />
          </Column>
        </div>
      </div>
    </section>
  );
}
