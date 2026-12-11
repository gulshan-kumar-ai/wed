import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import ScallopedFrame from '../ui/ScallopedFrame';
import SectionHeading from '../ui/SectionHeading';
import { MOTIFS } from '../ui/MotifIcons';
import CalendarMenu from './CalendarMenu';
import { formatEventDay, formatEventShortDay, formatTime, formatTimeRange } from './calendar';

function Detail({ label, children }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-gold/35 py-2.5 text-start first:border-t-0 sm:grid-cols-[7.5rem_1fr]">
      <dt className="pt-0.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-crimson">{label}</dt>
      <dd className="font-sans text-[15px] font-medium leading-snug text-charcoal">{children}</dd>
    </div>
  );
}

function ProvisionalTag() {
  const { t } = useLanguage();
  return (
    <span className="ms-2 inline-block rounded-full bg-saffron/15 px-2 py-0.5 align-middle font-sans text-xs font-semibold text-saffron-dark">
      {t('provisional')}
    </span>
  );
}

const muhuratText = (event, timeZone, language) =>
  event.muhurat && (typeof event.muhurat === 'string' ? event.muhurat : formatTimeRange(event.muhurat.start, event.muhurat.end, timeZone, language));

/* An event's time may not be announced yet (start / end null): its day then comes from `date`. */
const dayOf = (event) => event.start ?? event.date;
const isTimed = (event) => !!(event.start && event.end);

/** The details a calendar app needs for one ceremony, in the guest's language. */
function toCalendarEvent(event, venue, { t, language, timeZone, confirmed }) {
  const muhurat = muhuratText(event, timeZone, language);
  const timed = isTimed(event);
  return {
    id: event.id,
    title: event.title,
    // A route runs from its departure (start) to its arrival (end). With only the start known the
    // entry starts then and has no end yet (none is made up); with no time at all, an all-day entry.
    ...(event.start ? { start: event.start, end: event.end } : { date: event.date }),
    location: venue ? `${venue.name ?? t('venueTba')}${t('comma')}${venue.address}` : '',
    tentative: !confirmed || !timed,
    details: [
      event.description,
      event.hostedBy && t('calHosted', { v: event.hostedBy }),
      event.dressCode && t('calDress', { v: event.dressCode }),
      muhurat && t('calMuhurat', { v: muhurat }),
      event.start && !event.end && event.route && `${t('arrives', { place: event.route.to })}: ${t('timeTba')}`,
      !event.start && t('calTimeTba'),
      event.start && !confirmed && t('calProvisional'),
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

function EventCard({ event, venue, timeZone, index, confirmed }) {
  const { t, language } = useLanguage();
  const Icon = MOTIFS[event.motif] ?? MOTIFS.lotus;
  const muhurat = muhuratText(event, timeZone, language);
  // One time ("Departs Kunri"), or "Time to be announced" until it is known
  const at = (iso) =>
    iso ? (
      <>
        {formatTime(iso, timeZone, language)}
        {!confirmed && <ProvisionalTag />}
      </>
    ) : (
      t('timeTba')
    );

  return (
    <motion.li
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <ScallopedFrame className="h-full" contentClassName="flex h-full flex-col items-center px-7 pb-10 pt-11 text-center sm:px-10">
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-saffron-dark">
          {t('ceremony')} {String(index + 1).padStart(2, '0')}
        </span>
        <Icon className="mt-4 h-16 w-16" />
        <h3 className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-crimson sm:text-[2.1rem]">{event.title}</h3>
        {event.subtitle && <p className="font-display text-xl italic text-saffron-dark">({event.subtitle})</p>}
        <p className="mt-3 max-w-sm font-sans text-[15px] leading-relaxed text-charcoal">{event.description}</p>

        {event.image && (
          <picture className="mt-5 block w-full max-w-sm">
            <source srcSet={event.image.webp} type="image/webp" />
            {/* multiply blends the illustration's white background into the ivory card */}
            <img
              src={event.image.fallback}
              width={event.image.width}
              height={event.image.height}
              alt={event.image.alt}
              loading="lazy"
              decoding="async"
              className="h-auto w-full mix-blend-multiply"
            />
          </picture>
        )}

        <dl className="mt-6 w-full max-w-sm">
          <Detail label={t('date')}>{formatEventDay(dayOf(event), timeZone, language)}</Detail>
          {event.route ? (
            // A procession: when it leaves and when it arrives, as a drive can take hours
            <>
              <Detail label={t('departs', { place: event.route.from })}>{at(event.start)}</Detail>
              <Detail label={t('arrives', { place: event.route.to })}>{at(event.end)}</Detail>
            </>
          ) : (
            <>
              {/* For the Vivah the time is the shubh muhurat of the phere */}
              <Detail label={event.phere ? t('muhurat') : t('time')}>
                {event.phere && `${t('phere')} · `}
                {isTimed(event) ? (
                  <>
                    {formatTimeRange(event.start, event.end, timeZone, language)}
                    {!confirmed && <ProvisionalTag />}
                  </>
                ) : (
                  t('timeTba')
                )}
              </Detail>
              {venue && (
                <Detail label={t('venue')}>
                  {venue.name ?? t('venueTba')}
                  {t('comma')}
                  {venue.town ?? t('kunri')}
                </Detail>
              )}
            </>
          )}
          {event.hostedBy && <Detail label={t('hostedBy')}>{event.hostedBy}</Detail>}
          {muhurat && (
            <Detail label={t('muhurat')}>
              {t('phere')} · {muhurat}
              {!confirmed && <ProvisionalTag />}
            </Detail>
          )}
          {event.dressCode && <Detail label={t('dressCode')}>{event.dressCode}</Detail>}
        </dl>
      </ScallopedFrame>
    </motion.li>
  );
}

/**
 * The ceremonies in order, two to a row (one on mobile), numbered from the list, with one calendar
 * button below them that counts them from the list too.
 */
export default function EventsSection({ wedding }) {
  const { events, venues, timeZone, timingsConfirmed } = wedding;
  const { t, language } = useLanguage();
  const venueById = Object.fromEntries(venues.map((v) => [v.id, v]));
  const confirmed = !!timingsConfirmed;
  // Facebook/Instagram/Android app web views often can't save files; tell those guests what to do
  const inAppBrowser = typeof navigator !== 'undefined' && /; wv\)|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent);
  const calendarEvents = events.map((e) => ({
    ...toCalendarEvent(e, venueById[e.venueId], { t, language, timeZone, confirmed }),
    short: e.short,
    day: formatEventShortDay(dayOf(e), timeZone, language),
  }));

  return (
    <section id="events" className="relative bg-ivory px-5 py-24 sm:px-8 sm:py-28" aria-labelledby="events-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(212,175,55,0.35)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading id="events-heading" eyebrow={t('celebrationsEyebrow')} title={t('celebrationsTitle')} />
        {!confirmed && (
          <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 rounded-2xl border border-saffron/40 bg-saffron/10 px-5 py-3 text-center font-sans text-[15px] font-medium leading-relaxed text-charcoal">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-saffron-dark" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {t('provisionalNote')}
          </p>
        )}
        <ol className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          {events.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              venue={venueById[event.venueId]}
              timeZone={timeZone}
              index={i}
              confirmed={confirmed}
              />
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <CalendarMenu
            events={calendarEvents}
            label={t('allToCalendar', { n: events.length })}
            fileName="pamoora-wedding.ics"
            calendarName={wedding.subtitle}
          />
          {inAppBrowser && (
            <p className="max-w-md rounded-xl bg-saffron/10 px-4 py-2 font-sans text-sm leading-relaxed text-charcoal">{t('inAppCalendarHint')}</p>
          )}
        </div>
      </div>
    </section>
  );
}
