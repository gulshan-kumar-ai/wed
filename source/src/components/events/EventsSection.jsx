import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n';
import ScallopedFrame from '../ui/ScallopedFrame';
import SectionHeading from '../ui/SectionHeading';
import { MOTIFS } from '../ui/MotifIcons';
import CalendarMenu from './CalendarMenu';
import { formatDayRange, formatEventDay, formatEventShortDay, formatTime, formatTimeRange, guestDate, toEpochMs } from './calendar';

// A small colour chip per colour of the ceremony's dress code (item 15 of the spec):
// shown next to the dress code text, so a guest sees at a glance what to wear
const DRESS_CHIPS = {
  sindoor: 'var(--sindoor)',
  marigold: 'var(--marigold)',
  gold: 'var(--gold)',
  ivory: 'var(--ivory)',
  yellow: '#F2C94C',
  green: '#3A7A4F',
  pink: '#D97090',
};

function DressDots({ colors, ariaLabel }) {
  if (!colors?.length) return null;
  return (
    <span className="ms-2 inline-flex translate-y-[2px] items-center gap-1 align-middle" aria-label={ariaLabel} role="img">
      {colors.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block h-[0.7em] w-[0.7em] rounded-full border border-gold/60"
          style={{ backgroundColor: DRESS_CHIPS[c] || c }}
        />
      ))}
    </span>
  );
}

function Detail({ label, children }) {
  return (
    // Label above value, left-aligned, same consistent sizes across every event card
    <div className="flex flex-col gap-y-0.5 text-start">
      <dt className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-crimson/80">{label}</dt>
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
    // Fit the content: cards grow with their details, no fixed card height any more
    <ScallopedFrame
      contentClassName="flex flex-col items-center px-7 pb-10 pt-9 text-center sm:px-8"
      shadow="md:drop-shadow-[0_10px_14px_rgba(80,30,10,0.15)]"
    >
      <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-saffron-dark">
        {t('ceremony')} {String(index + 1).padStart(2, '0')}
      </span>
      <Icon className="mt-2 h-10 w-10 sm:h-12 sm:w-12" />
      <h3 className="mt-2 font-display text-[1.5rem] font-semibold leading-tight text-crimson sm:text-[1.8rem]">{event.title}</h3>
      {event.subtitle && <p className="font-display text-lg italic text-saffron-dark">({event.subtitle})</p>}
      <p className="mt-2 max-w-sm font-sans text-[15px] leading-normal text-charcoal">{event.description}</p>

      {event.image && (
        <picture className="mt-3 block">
          <source srcSet={event.image.webp} type="image/webp" />
          {/* multiply blends the illustration's white background into the ivory card */}
          <img
            src={event.image.fallback}
            width={event.image.width}
            height={event.image.height}
            alt={event.image.alt}
            loading="lazy"
            decoding="async"
            className="mx-auto h-28 w-auto max-w-full object-contain mix-blend-multiply sm:h-36"
          />
        </picture>
      )}

      <dl className="mt-4 w-full max-w-sm space-y-3">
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
        {event.dressCode && (
          <Detail label={t('dressCode')}>
            <span>{event.dressCode}</span>
            <DressDots colors={event.dressColors} ariaLabel={t('dressCode') + ': ' + event.dressCode} />
          </Detail>
        )}
      </dl>
    </ScallopedFrame>
  );
}

const Chevron = ({ back }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${back ? 'rotate-180' : ''} rtl:-scale-x-100`} aria-hidden="true">
    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * One wedding's ceremonies in a row that is swiped sideways, or moved with the arrows and dots: one card
 * at a time on a phone (with the next one peeking in), two on a tablet, three on a computer. The cards
 * keep their numbers from the whole list.
 */
function Carousel({ labelledBy, numbers, children }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });
  const count = numbers.length;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    let frame = 0;
    // The current card is the one nearest the middle; the arrows rest at either end
    const measure = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(list.children).forEach((item, i) => {
        const r = item.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - middle);
        if (d < distance) {
          distance = d;
          nearest = i;
        }
      });
      setActive(nearest);
      const room = list.scrollWidth - list.clientWidth;
      const at = Math.abs(list.scrollLeft); // scrollLeft runs negative right-to-left
      setEdges({ start: at < 4, end: at > room - 4, fits: room < 4 });
    };
    const later = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    list.addEventListener('scroll', later, { passive: true });
    const resize = new ResizeObserver(later);
    resize.observe(list);
    return () => {
      list.removeEventListener('scroll', later);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // Brings card i to the middle (in either reading direction: the move is measured on screen)
  const show = (i) => {
    const list = listRef.current;
    const item = list?.children[Math.max(0, Math.min(count - 1, i))];
    if (!item) return;
    const box = list.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    list.scrollBy({ left: r.left + r.width / 2 - (box.left + box.width / 2), behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow = 'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/70 bg-ivory text-crimson shadow-sm transition hover:bg-gold-pale focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron disabled:opacity-35';

  return (
    <div>
      {/* Computers: room above and below for the cards' shadow (a scrolling row clips whatever
          spills out of it); the negative margins keep the spacing as it was */}
      {/* A soft ivory fade on each edge: 24 px of the next card peeks in without showing half-cut text */}
      <div
        className="relative -mx-5 sm:-mx-8"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%)',
        }}
      >
        <ol
          ref={listRef}
          aria-labelledby={labelledBy}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-3 pt-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:scroll-px-8 sm:px-8 md:-mb-8 md:-mt-4 md:gap-6 md:pb-12 md:pt-5 [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </ol>
      </div>
      {!edges.fits && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button type="button" className={arrow} onClick={() => show(active - 1)} disabled={edges.start} aria-label={t('prevCeremony')}>
            <Chevron back />
          </button>
          <div className="flex items-center">
            {numbers.map((n, i) => (
              <button
                key={n}
                type="button"
                onClick={() => show(i)}
                aria-label={`${t('ceremony')} ${String(n).padStart(2, '0')}`}
                aria-current={i === active ? 'true' : undefined}
                className="group grid h-11 w-6 place-items-center focus:outline-none"
              >
                <span
                  className={`block h-2 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-saffron ${i === active ? 'w-5 bg-crimson' : 'w-2 bg-gold/70'}`}
                />
              </button>
            ))}
          </div>
          <button type="button" className={arrow} onClick={() => show(active + 1)} disabled={edges.end} aria-label={t('nextCeremony')}>
            <Chevron />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * The ceremonies under their wedding (rsvp.weddings in wedding.js), "Grouve & Payal's wedding (16–19 Jan)"
 * and "Gulshan & Prena's wedding (30–31 Jan)": each wedding takes the ceremonies up to its last day.
 * They are numbered from the whole list, and one calendar button below adds them all.
 */
/** Tells the guest what is happening today, or what is next: a small banner above the carousel.
 *  Returns the event to point at, and the text, or null when nothing is near. */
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
    <section id="events" className="relative bg-ivory px-5 py-14 sm:px-8 sm:py-24" aria-labelledby="events-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(212,175,55,0.35)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading id="events-heading" eyebrow={t('celebrationsEyebrow')} title={t('celebrationsTitle')} />
        {pointer && (
          <a
            href={`#event-${pointer.event.id}`}
            className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 rounded-full border border-gold bg-sindoor px-5 py-2.5 text-center font-sans text-[14px] font-semibold text-ivory shadow-[0_8px_20px_rgba(158,27,50,0.3)] transition hover:brightness-110"
          >
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-marigold" aria-hidden="true" />
            <span>{pointer.text} · {pointer.event.short}</span>
          </a>
        )}
        {!confirmed && (
          <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 rounded-2xl border border-saffron/40 bg-saffron/10 px-5 py-3 text-center font-sans text-[15px] font-medium leading-relaxed text-charcoal">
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
            <div key={g.id} className="mt-8 sm:mt-14">
              <h3 id={`events-${g.id}`} className="mb-2 text-center font-display text-[1.6rem] font-semibold leading-tight text-crimson sm:text-[1.9rem]">
                {g.title}
              </h3>
              {g.note && (
                <p className="mx-auto mb-4 max-w-2xl text-balance text-center font-sans text-[15px] italic leading-relaxed text-charcoal/80">
                  {g.note}
                </p>
              )}
              <Carousel labelledBy={`events-${g.id}`} numbers={g.items.map(({ index }) => index + 1)}>
                {g.items.map(({ event, index }) => (
                  <li
                    key={event.id}
                    id={`event-${event.id}`}
                    className="scroll-mt-24 w-[calc(100%-1.75rem)] max-w-[25rem] shrink-0 snap-center md:w-[calc((100%-1.5rem)/2)] md:max-w-none lg:w-[calc((100%-3rem)/3)]"
                  >
                    <EventCard event={event} venue={venueById[event.venueId]} timeZone={timeZone} index={index} confirmed={confirmed} />
                  </li>
                ))}
              </Carousel>
            </div>
          ))}

        <div className="mt-8 flex flex-col items-center gap-3 text-center sm:mt-10">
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
