import { formatDate } from '../components/events/calendar.js';

/**
 * The two weddings, one line each on the hero, the invitation card, the share message and the page's
 * description: "Grouve & Payal — 19 January 2027 · Digree". Made from `couples` and the Vivah events
 * (phere: true, in the same order as the couples): the Vivah's date and its venue's town.
 * `w` is the wedding config, in any language (localizeWedding).
 */
export function weddingDays(w, lang = 'en') {
  const vivahs = w.events.filter((e) => e.phere);
  return w.couples.map((c, i) => {
    const vivah = vivahs[i];
    const venue = w.venues.find((v) => v.id === vivah?.venueId);
    return {
      couple: `${c.groom} & ${c.bride}`,
      day: vivah ? formatDate(vivah.date ?? vivah.start, w.timeZone, lang) : '',
      town: venue?.town ?? '',
    };
  });
}

/** "19 January 2027 · Digree" */
export const dayAndTown = ({ day, town }) => [day, town].filter(Boolean).join(' · ');

/** "Grouve & Payal — 19 January 2027 · Digree" */
export const weddingDayLine = (d) => [d.couple, dayAndTown(d)].filter(Boolean).join(' — ');
