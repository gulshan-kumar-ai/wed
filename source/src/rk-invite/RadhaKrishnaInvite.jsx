/**
 * ─────────────────────────────────────────────────────────────
 *  RADHA-KRISHNA INVITATION: a second, separate card shown below the main one.
 *  Every name, date and place it shows comes from RK_CONFIG (just below), which
 *  holds the same details as the card above. Edit them here.
 *  Pictures and music go in public/rk-invite/ (see README.txt there).
 * ─────────────────────────────────────────────────────────────
 */
export const RK_CONFIG = {
  mantra: '॥ Shree Radha Krishnaya Namah ॥',

  // A double wedding: the twin grooms and their brides, in the same order as the card above.
  //   groom / bride          the names in script on the envelope, cover, families and closing pages
  //   groomFull / brideFull  full names with titles, on the families page
  couples: [
    { groom: 'Grouve', groomFull: 'Dr. Grouve Kumar (Gaurav)', bride: 'Payal', brideFull: 'Dr. Payal Kumari', brideParents: 'Seth Kelash Harani' },
    { groom: 'Gulshan', groomFull: 'Engr. Gulshan Kumar', bride: 'Prena', brideFull: 'Dr. Prena Kumari', brideParents: 'Seth Tarachand Dedha' },
  ],

  // The grooms' parents, who send the invitation, and their words
  hosts: 'Mr. & Mrs. Prem Kumar Pamoora',
  invitation:
    'With the blessings of ancestors and grace of the Almighty, we cordially invite you to join us for the Wedding Ceremony of our beloved Sons.',

  // Events that share a date are listed under one heading; `who` adds a line under the name.
  // icon: 'wedding' (kalash) | 'haldi' | 'mehndi' | 'sangeet' | 'diya' | 'feast' | 'horse'
  events: [
    { name: 'Lagan Rasam', icon: 'wedding', date: 'Saturday, 16 January 2027', time: '10:00 AM – 1:00 PM', venue: 'Alfateh Marriage Hall, Kunri' },
    { name: 'Haldi', icon: 'haldi', date: 'Saturday, 16 January 2027', time: '2:00 PM – 5:00 PM', venue: 'Alfateh Marriage Hall, Kunri' },
    { name: 'General Dawat', icon: 'feast', date: 'Sunday, 17 January 2027', time: '7:30 PM – 11:00 PM', venue: 'Alfateh Marriage Hall, Kunri' },
    { name: 'Mehndi & Sangeet Night', icon: 'mehndi', date: 'Monday, 18 January 2027', time: '12:00 AM – 3:00 AM', venue: 'Alfateh Marriage Hall, Kunri' },
    { name: 'Gaurav Binayak', icon: 'diya', date: 'Monday, 18 January 2027', time: '10:00 AM – 1:00 PM', venue: 'Pamoora House, Kunri' },
    { name: 'Ghore', icon: 'horse', date: 'Monday, 18 January 2027', time: '4:00 PM – 6:00 PM', venue: 'Pamoora House, Kunri' },
    { name: 'Main Dawat & Musical Night', icon: 'sangeet', date: 'Monday, 18 January 2027', time: '8:00 PM – 1:00 AM', venue: 'Alfateh Marriage Hall, Kunri' },
    { name: 'Royal Baraat', who: 'Dr. Grouve Kumar (Gaurav)', icon: 'horse', date: 'Tuesday, 19 January 2027', time: '12:00 PM – 4:00 PM', venue: 'Kunri → Digree' },
    { name: 'Gulshan Binayak', icon: 'diya', date: 'Saturday, 30 January 2027', time: '3:00 PM – 6:00 PM', venue: 'Pamoora House, Kunri' },
    { name: 'Royal Baraat', who: 'Engr. Gulshan Kumar', icon: 'horse', date: 'Sunday, 31 January 2027', time: '12:00 PM – 4:00 PM', venue: 'Kunri → Karachi' },
  ],

  // The wedding day (the date block on "The Wedding" page)
  wedding: {
    day: 'Monday',
    date: '18',
    month: 'January 2027',
    time: '', // no hour is set for the day as a whole: while this is '', the date block shows `place`
    place: 'Kunri',
    line: 'Your presence will make the celebrations complete.',
    // The countdown runs to this moment (date, time and time-zone offset), the same as the card above's
    countdownTo: '2027-01-18T12:00:00+05:00',
  },

  // mapsLink: the Google Maps directions the card above opens for the same place. Each QR code encodes it.
  venues: [
    {
      name: 'Alfateh Marriage Hall',
      city: 'Kunri, District Umerkot, Sindh',
      mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=Alfateh%20Marriage%20Hall%2C%20Kunri%2C%20Sindh%2C%20Pakistan',
    },
    {
      name: 'Pamoora House',
      city: 'Kunri, District Umerkot, Sindh',
      mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=5HF8%2BWMG%2C%20Kunri%2C%20Pakistan',
    },
  ],

  closing: {
    blessing: 'With warm regards',
    family: 'The Pamoora & Ratnani Pariwar',
    hashtag: '#JudwaaKiShaadi',
  },

  rsvp: {
    // A WhatsApp number in international format, or a form link (e.g. 'https://forms.gle/...').
    // Set to '' to hide the RSVP button.
    link: '+92 332 8209460', // Prem U. Pamoora
    note: 'Kindly respond by 31 December 2026',
  },

  // The "Share" button on the last page sends this card's own link: the small page in
  // public/rk-invite/index.html. WhatsApp shows the painting and the names as its preview, and opening
  // it goes straight to this card. On the live site the button works the address out by itself; `url`
  // is used when the card is opened from a file on disk. If the site moves to another address, change
  // it here and the addresses in public/rk-invite/index.html.
  share: {
    url: 'https://gulshan-kumar-ai.github.io/wed/rk-invite/',
  },

  // Paths are relative (no leading /), so they also work from a sub-folder or a file on disk.
  music: 'rk-invite/music.mp3', // the music button appears once this file exists
  // Names without an extension: .webp, .jpg and .png are tried in that order. Until a picture
  // is there (or if it fails to load), the card shows gold line-art in its place.
  images: {
    cover: 'rk-invite/rk-cover',
    envelopeArt: 'rk-invite/rk-envelope-art',
    mandap: 'rk-invite/rk-mandap',
    lotusPond: 'rk-invite/rk-lotus-pond',
    venue: 'rk-invite/rk-venue',
  },
};

/* ───────────────────────────────────────────────────────────── */

import { Component, lazy, Suspense } from 'react';

// The card's code and styles are a separate file that loads after the card above. This card sits far
// down the page, so the card above loads as it did before (only this small file joins its bundle).
// If the file can't be fetched (a dropped connection), this card is simply left out.
const RkInviteCard = lazy(() => import('./RkInviteCard').catch(() => ({ default: () => null })));

/** Whatever goes wrong inside this card stays here: the card above keeps working. */
class RkBoundary extends Component {
  state = { failed: false };

  componentDidCatch(error) {
    console.error('Radha-Krishna card:', error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
// Set here rather than with the class keyword for it: Tailwind reads every word in src/ and would
// turn that keyword into a utility class in the stylesheet of the card above.
RkBoundary.getDerivedStateFromError = () => ({ failed: true });

export default function RadhaKrishnaInvite() {
  return (
    <RkBoundary>
      <Suspense fallback={null}>
        <RkInviteCard C={RK_CONFIG} />
      </Suspense>
    </RkBoundary>
  );
}
