import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import Tilt3D from '../ui/Tilt3D';
import { MOTIFS } from '../ui/MotifIcons';
import { mehrabPath } from '../layout/mehrab';
import CalendarMenu from './CalendarMenu';
import {
  eventDateParts,
  formatDayRange,
  formatEventDay,
  formatEventShortDay,
  formatTime,
  formatTimeRange,
  guestDate,
  toEpochMs,
} from './calendar';

/* ─── The ceremonies as a set of small burgundy invitation cards ───
   Every card shows its ceremony, day, time and venue at a glance; the date sits in a little
   gold mehrab arch. On a desktop a card lifts, tilts a touch and its gold frame brightens under
   the mouse. On phones the cards stack. */

// A small colour chip per colour of the ceremony's dress code
const DRESS_CHIPS = {
  sindoor: 'var(--sindoor)',
  marigold: 'var(--marigold)',
  gold: 'var(--gold)',
  ivory: 'var(--ivory)',
  yellow: '#F2C94C',
  green: '#3A7A4F',
  pink: '#D97090',
};

// The date badge: a scalloped mehrab arch with a second, finer arch inside it
const BADGE_W = 60;
const BADGE_H = 100;
const BADGE_OUTER = mehrabPath(BADGE_W - 2, BADGE_H - 2, { x: 1, y: 1, lobes: 3, spring: 0.3 });
const BADGE_INNER = mehrabPath(BADGE_W - 10, BADGE_H - 10, { x: 5, y: 5, lobes: 3, spring: 0.3 });

const EASE = [0.22, 1, 0.36, 1];

function DetailIcon({ kind }) {
  const props = {
    viewBox: '0 0 16 16',
    className: 'mt-[3px] h-3.5 w-3.5 shrink-0 text-gold-light',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.4',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  if (kind === 'time') {
    return (
      <svg {...props}>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4.8v3.4l2.2 1.3" />
      </svg>
    );
  }
  if (kind === 'venue') {
    return (
      <svg {...props}>
        <path d="M8 14s-4.5-3.8-4.5-7.2a4.5 4.5 0 1 1 9 0C12.5 10.2 8 14 8 14z" />
        <circle cx="8" cy="6.8" r="1.5" />
      </svg>
    );
  }
  if (kind === 'host') {
    return (
      <svg {...props}>
        <circle cx="8" cy="5.2" r="2.4" />
        <path d="M3.2 13.5c.6-2.3 2.5-3.6 4.8-3.6s4.2 1.3 4.8 3.6" />
      </svg>
    );
  }
  // dress code: a small paisley
  return (
    <svg {...props}>
      <path d="M9.5 2.5c2.6.6 4 2.9 3.5 5.5-.6 3.2-3.7 5.6-7.2 5.5C3.4 13.4 2 11.9 2.2 10c.2-2 2.4-2.8 3.9-1.8.6-2.3 1.2-4.4 3.4-5.7z" />
      <circle cx="9" cy="8" r="1.2" />
    </svg>
  );
}

/** One line of the card: a gold icon and its text, with the label kept for screen readers. */
function Detail({ icon, label, muted = false, children }) {
  return (
    <div className="flex items-start gap-2">
      <dt className="sr-only">{label}</dt>
      <DetailIcon kind={icon} />
      <dd
        className={
          muted
            ? 'min-w-0 font-sans text-[12.5px] leading-snug text-ivory/70'
            : 'min-w-0 font-sans text-[13.5px] font-medium leading-snug text-ivory/95 sm:text-[14px]'
        }
      >
        {children}
      </dd>
    </div>
  );
}

function DressDots({ colors }) {
  if (!colors?.length) return null;
  return (
    <span className="ms-1.5 inline-flex translate-y-[1px] items-center gap-1 align-baseline" aria-hidden="true">
      {colors.map((c, i) => (
        <span key={i} className="inline-block h-2 w-2 rounded-full ring-1 ring-gold-light/70" style={{ backgroundColor: DRESS_CHIPS[c] || c }} />
      ))}
    </span>
  );
}

function ProvisionalTag() {
  const { t } = useLanguage();
  return (
    <span className="ms-2 inline-block rounded-full bg-marigold/20 px-2 py-px align-middle font-sans text-[11px] font-semibold text-marigold">
      {t('provisional')}
    </span>
  );
}

/** A fine gold flourish for one corner of the card's inner frame (drawn for the top-left). */
function Corner({ className }) {
  return (
    <svg viewBox="0 0 22 22" className={`pointer-events-none absolute h-[18px] w-[18px] text-gold ${className}`} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden="true">
      <path d="M1.5 12.5V7a5.5 5.5 0 0 1 5.5-5.5h5.5" />
      <path d="M5 9.5V8a3 3 0 0 1 3-3h1.5" strokeOpacity="0.7" />
      <path d="M9 9l2.6 2.6" strokeOpacity="0.8" />
      <path d="M13.2 10.6l1.6 1.6-1.6 1.6-1.6-1.6z" fill="currentColor" stroke="none" />
      <circle cx="16" cy="1.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="1.5" cy="16" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** The day in a small gold mehrab: weekday, date, month, and the year (or "night" for a ceremony
 *  that starts after midnight, which guests know as the night before). */
function DateBadge({ iso, timeZone, language }) {
  const d = eventDateParts(iso, timeZone, language);
  return (
    <div className="relative shrink-0" style={{ width: BADGE_W, height: BADGE_H }}>
      <svg viewBox={`0 0 ${BADGE_W} ${BADGE_H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={BADGE_OUTER} fill="rgba(20,4,8,0.28)" stroke="#C9A24B" strokeWidth="1.1" />
        <path d={BADGE_INNER} fill="none" stroke="#C9A24B" strokeOpacity="0.45" strokeWidth="0.7" />
        {d.night ? (
          // a crescent moon in the arch for a night ceremony
          <path d="M31.4 9.4a4 4 0 1 0 2.5 6.1 3.2 3.2 0 0 1-2.5-6.1z" fill="#E2CA82" />
        ) : (
          <path d="M30 10l2.1 2.1-2.1 2.1-2.1-2.1z" fill="#E2CA82" />
        )}
      </svg>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[11px] flex flex-col items-center leading-none">
        <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold-light/90 rtl:text-[11px]">{d.weekday}</span>
        <span className="gold-foil mt-1 font-caps text-[26px] font-semibold leading-none">{d.day}</span>
        <span className="mt-1 font-caps text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-pale rtl:text-[12px]">{d.month}</span>
        <span className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-gold-light/70 rtl:text-[10.5px]">{d.night || d.year}</span>
      </div>
    </div>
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

function EventCard({ event, venue, timeZone, index, confirmed, flag }) {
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
    <article
      className={`event-card group relative flex h-full gap-4 rounded-[14px] border px-4 py-3.5 pe-5 transition-[transform,box-shadow,border-color] duration-500 ease-out motion-reduce:transition-none sm:p-5 sm:pe-6 md:hover:-translate-y-1.5 ${
        flag ? 'border-gold-light' : 'border-gold/70 md:hover:border-gold-light'
      }`}
    >
      {/* The inner frame and its corner flourishes */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-[10px] border border-gold/30 transition-colors duration-500 group-hover:border-gold/55" />
      <Corner className="start-[3px] top-[3px] rtl:-scale-x-100" />
      <Corner className="end-[3px] top-[3px] -scale-x-100 rtl:scale-x-100" />
      <Corner className="bottom-[3px] start-[3px] -scale-y-100 rtl:-scale-100" />
      <Corner className="bottom-[3px] end-[3px] -scale-100 rtl:-scale-y-100" />

      {flag && (
        <span className="absolute -top-[11px] end-6 z-10 inline-flex items-center gap-1.5 rounded-full border border-gold-light bg-gradient-to-b from-gold-pale to-gold-light px-2.5 py-[3px] font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-crimson-dark rtl:text-[11.5px] shadow-[0_4px_10px_rgba(42,15,20,0.35)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sindoor" aria-hidden="true" />
          {flag}
        </span>
      )}

      <DateBadge iso={dayOf(event)} timeZone={timeZone} language={language} />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold/90 rtl:text-[12px]">
            {t('ceremony')} {String(index + 1).padStart(2, '0')}
          </p>
          <Icon className="-my-1 h-6 w-6 shrink-0 opacity-90" />
        </div>

        <h4 className="mt-1 text-balance font-display text-[1.32rem] font-semibold leading-[1.15] text-gold-pale sm:text-[1.42rem]">
          {event.title}
          {event.subtitle && <span className="ms-1.5 font-normal italic text-gold-light/80">({event.subtitle})</span>}
        </h4>

        {/* A gold rule whose line draws itself out as the card arrives */}
        <div aria-hidden="true" className="mb-2 mt-1.5 flex items-center gap-1.5 sm:mb-2.5 sm:mt-2">
          <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
          <motion.span
            className="h-px w-24 origin-left bg-gradient-to-r from-gold via-gold/60 to-transparent rtl:origin-right rtl:bg-gradient-to-l"
            initial={{ scaleX: 0.2 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          />
        </div>

        <dl className="mt-auto flex flex-col gap-1 sm:gap-1.5">
          {/* the full day for screen readers; the badge shows it to everyone else */}
          <div className="sr-only">
            <dt>{t('date')}</dt>
            <dd>{formatEventDay(dayOf(event), timeZone, language)}</dd>
          </div>
          {event.route ? (
            // A procession: when it leaves and when it arrives, as a drive can take hours
            <>
              <Detail icon="time" label={t('time')}>
                {t('departs', { place: event.route.from })} · {at(event.start)}
              </Detail>
              <Detail icon="venue" label={t('venue')}>
                {t('arrives', { place: event.route.to })} · {at(event.end)}
              </Detail>
            </>
          ) : (
            <>
              {/* For the Vivah the time is the shubh muhurat of the phere */}
              <Detail icon="time" label={event.phere ? t('muhurat') : t('time')}>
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
                <Detail icon="venue" label={t('venue')}>
                  {venue.name ?? t('venueTba')}
                  {t('comma')}
                  {venue.town ?? t('kunri')}
                </Detail>
              )}
            </>
          )}
          {muhurat && (
            <Detail icon="time" label={t('muhurat')}>
              {t('phere')} · {muhurat}
              {!confirmed && <ProvisionalTag />}
            </Detail>
          )}
          {event.hostedBy && (
            <Detail icon="host" label={t('hostedBy')}>
              {event.hostedBy}
            </Detail>
          )}
          {event.dressCode && (
            <Detail icon="dress" label={t('dressCode')} muted>
              {event.dressCode}
              <DressDots colors={event.dressColors} />
            </Detail>
          )}
        </dl>
      </div>
    </article>
  );
}

/** Tells the guest what is happening today, or what is next: a tag on that ceremony's card and a
 *  small link to it under the heading. Returns the event and the text, or null when nothing is near. */
function useTodayPointer(events, timeZone, t) {
  const today = guestDate(new Date().toISOString(), timeZone);
  const items = events.map((e) => ({ e, day: guestDate(dayOf(e), timeZone) }));
  const now = items.find((i) => i.day === today);
  if (now) return { event: now.e, text: t('happeningNow') };
  // The nearest future event. All event days are YYYY-MM-DD, so lexical order works.
  const next = items.filter((i) => i.day > today).sort((a, b) => a.day.localeCompare(b.day))[0];
  if (!next) return null;
  // Floor remaining time to whole days so it matches Countdown's days value.
  const ms = toEpochMs(dayOf(next.e), timeZone) - Date.now();
  const n = Math.floor(ms / 86_400_000);
  if (n < 0 || n > 365) return null; // only show once the celebrations are within a year
  if (n === 0) return { event: next.e, text: t('nextUp') };
  const when = t('inNDays', { n });
  return { event: next.e, text: t('nextUp') + ' · ' + when };
}

/**
 * The ceremonies under their wedding (rsvp.weddings in wedding.js), "Grouve & Payal's wedding (16–19 Jan)"
 * and "Gulshan & Prena's wedding (30–31 Jan)": each wedding takes the ceremonies up to its last day.
 * They are numbered from the whole list, and one calendar button below adds them all.
 */
export default function EventsSection({ wedding }) {
  const { events, venues, timeZone, timingsConfirmed, couples, rsvp } = wedding;
  const { t, language } = useLanguage();
  const pointer = useTodayPointer(events, timeZone, t);
  const venueById = Object.fromEntries(venues.map((v) => [v.id, v]));
  const confirmed = !!timingsConfirmed;
  // Facebook/Instagram/Android app web views often can't save files; tell those guests what to do
  const inAppBrowser = typeof navigator !== 'undefined' && /; wv\)|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent);
  const calendarEvents = events.map((e) => ({
    ...toCalendarEvent(e, venueById[e.venueId], { t, language, timeZone, confirmed }),
    short: e.short,
    day: formatEventShortDay(dayOf(e), timeZone, language),
  }));

  const groups = rsvp.weddings.map((w) => ({
    id: w.id,
    title: t('weddingOf', { couple: `${couples[w.couple].groom} & ${couples[w.couple].bride}`, dates: formatDayRange(w.from, w.to, language) }),
    note: w.note || '',
    items: [],
  }));
  events.forEach((event, index) => {
    const day = guestDate(dayOf(event), timeZone);
    const group = groups.find((g, i) => day <= rsvp.weddings[i].to) ?? groups[groups.length - 1];
    group.items.push({ event, index });
  });

  return (
    <section id="events" className="relative bg-ivory px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="events-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(212,175,55,0.35)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading id="events-heading" eyebrow={t('celebrationsEyebrow')} title={t('celebrationsTitle')} />
        {pointer && (
          <p className="mt-6 text-center">
            <a
              href={`#event-${pointer.event.id}`}
              onClick={(e) => {
                const target = document.getElementById(`event-${pointer.event.id}`);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory px-3.5 py-1.5 font-sans text-[12.5px] font-semibold text-crimson transition hover:border-gold hover:bg-gold-pale/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-marigold-deep" aria-hidden="true" />
              {pointer.text} · {pointer.event.short}
            </a>
          </p>
        )}
        {!confirmed && (
          <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 rounded-2xl border border-saffron/40 bg-saffron/10 px-5 py-3 text-center font-sans text-[15px] font-medium leading-relaxed text-charcoal">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-saffron-dark" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {t('provisionalNote')}
          </p>
        )}

        {groups
          .filter((g) => g.items.length)
          .map((g) => (
            <div key={g.id} className="mt-9 sm:mt-12">
              <div className="mb-5 flex items-center justify-center gap-4 sm:mb-6">
                <span aria-hidden="true" className="hidden h-px w-16 bg-gradient-to-l from-gold/80 to-transparent sm:block rtl:bg-gradient-to-r" />
                <h3 id={`events-${g.id}`} className="text-balance text-center font-display text-[1.4rem] font-semibold leading-tight text-crimson sm:text-[1.7rem]">
                  {g.title}
                </h3>
                <span aria-hidden="true" className="hidden h-px w-16 bg-gradient-to-r from-gold/80 to-transparent sm:block rtl:bg-gradient-to-l" />
              </div>
              {g.note && (
                <p className="mx-auto -mt-3 mb-5 max-w-2xl text-balance text-center font-sans text-[14px] italic leading-relaxed text-charcoal/75 sm:-mt-4 sm:mb-6">
                  {g.note}
                </p>
              )}
              <ol aria-labelledby={`events-${g.id}`} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {g.items.map(({ event, index }, i) => (
                  <motion.li
                    key={event.id}
                    id={`event-${event.id}`}
                    className="flex scroll-mt-24"
                    // Cards rise into place as they come into view, a row at a time (never hidden while they do)
                    initial={{ y: 22, scale: 0.985 }}
                    whileInView={{ y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: EASE }}
                  >
                    <Tilt3D className="h-full w-full" innerClassName="h-full" maxTilt={3} hoverOnly>
                      <EventCard
                        event={event}
                        venue={venueById[event.venueId]}
                        timeZone={timeZone}
                        index={index}
                        confirmed={confirmed}
                        flag={pointer?.event.id === event.id ? pointer.text : ''}
                      />
                    </Tilt3D>
                  </motion.li>
                ))}
              </ol>
            </div>
          ))}

        <div className="mt-9 flex flex-col items-center gap-3 text-center sm:mt-12">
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
