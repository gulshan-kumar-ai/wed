/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING DETAILS — edit this file to personalise the invite.
 *  Lines marked TODO still hold placeholder or estimated details.
 * ─────────────────────────────────────────────────────────────
 */
export const wedding = {
  invocation: 'Om Shri Ganeshaya Namah', // opening doors and hero line; set to '' to hide

  subtitle: 'A Double Royal Union',

  location: 'Kunri, Sindh, Pakistan',
  // Under the couples on the hero and the invitation card: where the celebrations begin, then one line
  // per wedding, "Grouve & Payal — 19 January 2027 · Mithi". Those two lines are made from `couples`
  // and the two Vivah events (phere: true, in the couples' order): the Vivah's date and its venue's
  // town. The page description, link preview and share message use the same lines.
  startLine: 'Celebrations begin 16 January · Kunri, Sindh',

  // Auspicious emblem shown above the hero title
  emblem: {
    om: true,
    swastika: true, // the Hindu sathiya, drawn upright with four dots
  },

  music: {
    // A sitar & tabla raga, edited for the invitation (soft level, fades for a seamless loop):
    // audio/ambient.mp3 (and public/audio/ambient.mp3). Its licence (CC BY-SA 3.0) asks for the
    // credit below, which the footer shows. To use another track, replace both files and update
    // the credit. If the file is missing, a soft synthesized tanpura drone plays instead.
    src: 'audio/ambient.mp3', // relative, so it also works when the page is opened from disk
    volume: 0.8, // computers and Android; iPhones play the file at its own (soft) level
    credit: {
      title: 'Raga Kaushi Kanra',
      artist: 'Ranjit Makkuni (sitar) & Akram Khan (tabla)',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      source: 'https://commons.wikimedia.org/wiki/File:RanjitMakkuniRagaKaushiKanra.ogg',
    },
  },

  /* ── Elders' blessings (Blessings section, before Meet the Couples) ───── */

  // The two late grandfathers whose blessings open the Meet-the-Couples chapter.
  // Shown in English letters in every language; both must be filled in to show the section.
  elders: {
    // TODO: [PATERNAL GRANDFATHER'S NAME — father's father, as it should be printed]
    paternal: 'Prem Chand',
    maternal: 'Jeevraj Mal',
  },

  /* ── Formal invitation ───────────────────────────────────── */

  // The grooms' parents: the hosts of the invitation
  family: {
    // TODO: [FATHER'S NAME AS IT SHOULD BE PRINTED]. The hosts on the invitation header
    // (here, 'Mr. & Mrs. Prem Kumar Pamoora') and the family contact in Things to Know
    // (guide.hospitality.coordinators[0].name, now 'Prem U. Pamoora') DO NOT MATCH. Put the
    // same name in both, exactly as it should appear on the printed card.
    // Urdu and Sindhi show it as written here, in English letters (names are never transliterated).
    hosts: 'Mr. & Mrs. Prem Kumar Pamoora',
    // Optional line above the hosts; set to '' to hide
    blessings: '',
  },

  invitation: {
    mantra: 'Om Shri Ganeshaya Namah',
    request: 'With the blessings of ancestors and grace of the Almighty, we cordially invite you to join us for the Wedding Ceremony of our beloved Sons.',
    closing: 'Your presence will make the celebrations complete.',
    quote: 'Saj-dhaj kar aana, khushiyaan sang laana, mere judwa bhaiyon ki shaadi mein zaroor-zaroor aana.',
    quoteBy: 'Chohiet Pamoora',
    // Optional sign-off line at the bottom of the card; '' to hide
    compliments: 'With Warm Regards, The Pamoora & Ratnani Pariwar',
  },

  venue: {
    name: 'Alfateh Marriage Hall',
    address: 'Kunri, Sindh, Pakistan',
  },

  /* ── Meet the couples ────────────────────────────────────── */

  twinStory:
    'Born together and raised together in Kunri, they have shared everything: a cradle, a classroom and countless dreams. One became a doctor, the other an engineer. Now, in the same auspicious month, each begins a new life beside the person who completes him.',

  /* ── Our native village (its own page, after the couples) ── */

  village: {
    eyebrow: 'Our native village',
    title: 'Om Chowk',
    place: 'Chelhar',
    region: 'Sindh',
    alt: 'Om Chowk in Chelhar: two large red Om symbols under white arches, ringed by a gold-tipped railing',
  },

  // Couple order matters: [0] is Groom 1 / Bride 1, [1] is Groom 2 / Bride 2.
  //   groom / bride            short first names (toggle, footer, link preview)
  //   groomName / brideName    full names shown on the hero and the card
  //   groomTitle / brideTitle  honorifics shown before the full name
  couples: [
    {
      // TODO: [CHOSEN STYLE] for his name, e.g. "Dr. Grouve Kumar (Gaurav)" in full mentions and "Grouve"
      // in short ones, OR "Gaurav" everywhere. Today he is 'Grouve' here (doors, hero date line, tabs,
      // RSVP, footer, link preview), 'Grouve Kumar (Gaurav)' in groomName (hero, card), "Gaurav Binayak"
      // (ceremony 05) and "Dr. Grouve Kumar (Gaurav)" in the event titles and descriptions below, the
      // same in wedding.i18n.js (ur, sd) and in RK_CONFIG (src/rk-invite/RadhaKrishnaInvite.jsx).
      groom: 'Grouve',
      groomName: 'Grouve Kumar (Gaurav)',
      groomTitle: 'Dr.',
      bride: 'Payal',
      brideName: 'Payal Kumari',
      brideTitle: 'Dr.',
      groomPrefix: '', // optional word before the title, e.g. 'Chi.' (Chiranjeevi)
      bridePrefix: '',
      brideParents: 'Seth Kelash Harani',
      brideHometown: '',
      // Portraits: put files in public/photos/ and set e.g. 'photos/grouve.jpg'
      // (no leading slash, so it also works from the GitHub Pages sub-folder)
      groomPhoto: null,
      bridePhoto: null,
      tagline: 'The doctor of the twins',
      // TODO: replace with their own story
      story:
        'Two doctors, one shared calling to care for others. Dr. Grouve and Dr. Payal bring together healing hands and kind hearts, and both families feel blessed to see them begin this journey together.',
      gallery: [
        { src: null, caption: 'Where it began' },
        { src: null, caption: 'Roka ceremony' },
        { src: null, caption: 'Festivals together' },
        { src: null, caption: 'Engagement' },
        { src: null, caption: 'Pre-wedding shoot' },
      ],
    },
    {
      groom: 'Gulshan',
      groomName: 'Gulshan Kumar',
      groomTitle: 'Engr.',
      bride: 'Prena',
      brideName: 'Prena Kumari',
      brideTitle: 'Dr.',
      groomPrefix: '',
      bridePrefix: '',
      brideParents: 'Seth Tarachand Dedha',
      brideHometown: '',
      groomPhoto: null,
      bridePhoto: null,
      tagline: 'The engineer of the twins',
      // TODO: replace with their own story
      story:
        'An engineer who builds and a doctor who heals. Engr. Gulshan and Dr. Prena make a partnership built on strong foundations and gentle care, and their families cannot wait to celebrate them.',
      gallery: [
        { src: null, caption: 'Where it began' },
        { src: null, caption: 'Roka ceremony' },
        { src: null, caption: 'Festivals together' },
        { src: null, caption: 'Engagement' },
        { src: null, caption: 'Pre-wedding shoot' },
      ],
    },
  ],

  /* ── Celebration timeline ────────────────────────────────── */

  // All times are Pakistan Standard Time (UTC+05:00, no daylight saving).
  timeZone: 'Asia/Karachi',

  // Set to false to mark the timings "provisional" on the cards (and save calendar
  // entries as tentative) if they are ever uncertain again.
  timingsConfirmed: true,

  // Each event: start / end as '2027-01-19T10:00:00+05:00'. While a time is not known yet, set
  // start and end to null and give the day as `date`: the card then says "Time to be announced"
  // and calendars get an all-day entry for that day.
  //   route    a procession: the card shows "Departs <from>" (start) and "Arrives <to>" (end); either
  //            can be given on its own, and while only the departure is known the calendar entry
  //            starts then, with the arrival "to be announced" in its notes
  //   phere    the time shown is the shubh muhurat of the phere
  //   hostedBy shown on the card as "Hosted by"

  events: [
    {
      id: 'lagan',
      motif: 'marigold',
      title: 'Lagan Rasam',
      short: 'Lagan',
      start: '2027-01-16T10:00:00+05:00',
      end: '2027-01-16T13:00:00+05:00',
      venueId: 'hall',
      dressCode: 'Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The auspicious Lagan ceremony marks the formal beginning of the wedding rituals, with sacred rites and blessings from the family elders.',
    },
    {
      id: 'haldi',
      motif: 'marigold',
      title: 'Haldi',
      short: 'Haldi',
      start: '2027-01-16T14:00:00+05:00',
      end: '2027-01-16T17:00:00+05:00',
      venueId: 'hall',
      dressCode: 'Yellow & Marigold',
      dressColors: ['yellow', 'marigold'],
      description: 'Turmeric, blessings and laughter — the grooms are showered with haldi by family and friends.',
      image: {
        fallback: 'photos/haldi.png',
        webp: 'photos/haldi.webp',
        width: 931,
        height: 931,
        alt: 'Grouve and Gulshan at their Haldi ceremony',
      },
    },
    {
      id: 'dawat-general',
      motif: 'dhol',
      title: 'General Dawat',
      short: 'General Dawat',
      start: '2027-01-17T19:30:00+05:00',
      end: '2027-01-17T23:00:00+05:00',
      venueId: 'hall',
      dressCode: 'Festive',
      dressColors: ['marigold', 'sindoor'],
      description: 'A joyful dinner gathering for family and guests to celebrate the beginning of the festivities.',
    },
    {
      id: 'mehndi',
      motif: 'dhol',
      title: 'Mehndi & Sangeet Night',
      short: 'Mehndi',
      start: '2027-01-18T00:00:00+05:00',
      end: '2027-01-18T03:00:00+05:00',
      venueId: 'hall',
      dressCode: 'Vibrant Festive',
      dressColors: ['green', 'pink'],
      description: 'A midnight mehndi celebration with henna, dholki and Sindhi folk songs into the early hours.',
    },
    {
      id: 'binayak-grouve',
      motif: 'lotus',
      title: 'Gaurav Binayak',
      short: 'Gaurav Binayak',
      start: '2027-01-18T10:00:00+05:00',
      end: '2027-01-18T13:00:00+05:00',
      venueId: 'residence',
      dressCode: 'Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The sacred Binayak (Vinayak Puja) ceremony for Dr. Grouve Kumar (Gaurav) — seeking Lord Ganesha\'s blessings before the baraat.',
    },
    {
      id: 'ghore',
      motif: 'lotus',
      title: 'Ghore',
      short: 'Ghore',
      start: '2027-01-18T16:00:00+05:00',
      end: '2027-01-18T18:00:00+05:00',
      venueId: 'residence',
      dressCode: 'Royal Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The groom mounts the decorated horse to the sounds of the dhol — the royal baraat procession prepares to set out.',
      image: {
        fallback: 'photos/ghori.png',
        webp: 'photos/ghori.webp',
        width: 335,
        height: 371,
        alt: 'Grouve and Gulshan on decorated horses — the Ghore ceremony',
      },
    },
    {
      id: 'dawat-main',
      motif: 'fire',
      title: 'Main Dawat & Musical Night',
      short: 'Main Dawat',
      start: '2027-01-18T20:00:00+05:00',
      end: '2027-01-19T01:00:00+05:00',
      venueId: 'hall',
      dressCode: 'Traditional Formal',
      dressColors: ['sindoor', 'gold'],
      description: 'The grand wedding dinner followed by a spectacular musical night — celebrate with family and friends under the stars.',
    },
    {
      id: 'baraat-grouve',
      motif: 'lotus',
      title: 'Royal Baraat — Dr. Grouve Kumar (Gaurav)',
      short: 'Grouve Baraat',
      date: '2027-01-19',
      start: '2027-01-19T09:00:00+05:00', // departs Kunri
      end: null, // TODO: [ARRIVAL TIME] in Mithi, as '2027-01-19THH:MM:00+05:00'
      venueId: 'residence',
      route: { from: 'Kunri', to: 'Mithi' },
      dressCode: 'Royal Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'Dr. Grouve Kumar (Gaurav)\'s royal baraat procession sets out from Kunri to Mithi, bringing the family\'s joy and blessings to the bride\'s home.',
    },
    {
      id: 'vivah-grouve',
      motif: 'fire',
      title: 'Vivah Sanskar — Dr. Grouve Kumar (Gaurav) weds Dr. Payal Kumari',
      short: 'Grouve Vivah',
      phere: true,
      date: '2027-01-19',
      start: null, // TODO: [START TIME] of the phere muhurat, as '2027-01-19THH:MM:00+05:00'
      end: null, // TODO: [END TIME] of the phere muhurat
      venueId: 'vivah-mithi',
      hostedBy: 'Family of Seth Kelash Harani',
      dressCode: 'Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The sacred pheras around the holy Agni, as Dr. Grouve and Dr. Payal take the seven vows (saat vachan) and begin their life together.',
    },
    {
      id: 'binayak-gulshan',
      motif: 'lotus',
      title: 'Gulshan Binayak',
      short: 'Gulshan Binayak',
      start: '2027-01-30T15:00:00+05:00',
      end: '2027-01-30T18:00:00+05:00',
      venueId: 'residence',
      dressCode: 'Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The sacred Binayak (Vinayak Puja) ceremony for Engr. Gulshan Kumar — seeking Lord Ganesha\'s blessings before the baraat to Karachi.',
    },
    {
      id: 'baraat-gulshan',
      motif: 'fire',
      title: 'Royal Baraat — Engr. Gulshan Kumar',
      short: 'Gulshan Baraat',
      date: '2027-01-31',
      start: null, // TODO: [DEPARTURE TIME] from Kunri (a 5–6 hour drive), as '2027-01-31THH:MM:00+05:00'
      end: null, // TODO: [ARRIVAL TIME] in Karachi, as '2027-01-31THH:MM:00+05:00'
      venueId: 'residence',
      route: { from: 'Kunri', to: 'Karachi' },
      dressCode: 'Royal Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'Engr. Gulshan Kumar\'s royal baraat travels from Kunri to Karachi, bringing the family\'s love and blessings to celebrate with the bride\'s family.',
    },
    {
      id: 'vivah-gulshan',
      motif: 'fire',
      title: 'Vivah Sanskar — Engr. Gulshan Kumar weds Dr. Prena Kumari',
      short: 'Gulshan Vivah',
      phere: true,
      date: '2027-01-31',
      start: null, // TODO: [START TIME] of the phere muhurat, as '2027-01-31THH:MM:00+05:00'
      end: null, // TODO: [END TIME] of the phere muhurat
      venueId: 'vivah-karachi',
      hostedBy: 'Family of Seth Tarachand Dedha',
      dressCode: 'Traditional',
      dressColors: ['sindoor', 'gold'],
      description: 'The sacred pheras around the holy Agni, as Engr. Gulshan and Dr. Prena take the seven vows (saat vachan) and begin their life together.',
    },
  ],

  /* ── Venues & maps ───────────────────────────────────────── */

  // `mapQuery` is what Google Maps shows on the map and gives directions to: best a Plus Code
  // ('5HF8+WMG, Kunri, Pakistan') or coordinates ('25.1780,69.5660', right-click the spot in
  // Google Maps to copy them). `mapUrl` (optional): a Google Maps pin link (https://maps.app.goo.gl/…);
  // when set, Get Directions opens it. A venue with neither shows "Directions to be announced".
  // `town` is shown after the venue's name on the event cards; `name: null` shows "Venue to be announced".
  venues: [
    {
      id: 'residence',
      tab: 'Pamoora House · Baraat', // the Haldi is at the hall (see its event)
      name: 'Pamoora House',
      town: 'Kunri',
      address: 'Kunri, District Umerkot, Sindh',
      mapQuery: '5HF8+WMG, Kunri, Pakistan',
      landmarks: [
        'The family residence of the Pamoora Pariwar in Kunri',
        'Message the family when you reach Kunri and we will guide you to the door',
      ],
      hosts: 'Ganesh Sthapana, Haldi and the Baraat departure',
    },
    {
      id: 'hall',
      tab: 'Alfateh Marriage Hall · Dawat',
      name: 'Alfateh Marriage Hall',
      town: 'Kunri',
      address: 'Kunri, District Umerkot, Sindh',
      // TODO: [ALFATEH GOOGLE MAPS PIN LINK or PLUS CODE]: a Plus Code replaces this text search,
      // a pin link goes in mapUrl
      mapQuery: 'Alfateh Marriage Hall, Kunri, Sindh, Pakistan',
      landmarks: [
        'Venue for the Mehndi & Sangeet Night, General Dawat and Main Dawat & Musical Night',
        'Volunteers will guide cars to the parking area from 7:00 PM',
      ],
      hosts: 'Mehndi & Sangeet Night, General Dawat & Main Dawat',
    },
    {
      id: 'vivah-mithi',
      tab: 'Mithi · Vivah', // TODO: '[Mithi venue name] · Vivah' once the venue is known
      name: null, // TODO: [VENUE NAME] in Mithi
      town: 'Mithi',
      address: 'Mithi',
      mapQuery: null, // TODO: [GOOGLE MAPS PIN LINK or PLUS CODE] (a pin link goes in mapUrl)
    },
    {
      id: 'vivah-karachi',
      tab: 'Karachi · Vivah', // TODO: '[Karachi venue name] · Vivah' once the venue is known
      name: null, // TODO: [VENUE NAME] in Karachi
      town: 'Karachi',
      address: 'Karachi',
      mapQuery: null, // TODO: [GOOGLE MAPS PIN LINK or PLUS CODE] (a pin link goes in mapUrl)
    },
  ],

  /* ── RSVP ────────────────────────────────────────────────── */

  rsvp: {
    deadline: 'Kindly respond by 31 December 2026',
    // Where replies go (see README, "RSVP delivery"):
    //   endpoint  the Google Apps Script web-app URL from rsvp/google-apps-script.gs;
    //             every reply is then written to your Google Sheet.
    //   whatsapp  a family WhatsApp number, international format without '+'
    //             (e.g. '923001234567'). Replies open in WhatsApp addressed to it.
    // With neither set, the reply opens in WhatsApp and the guest picks who to send
    // it to (usually whoever sent them the invitation), so it still reaches you.
    endpoint: null, // TODO: paste the Apps Script web-app URL here
    whatsapp: '923328209460', // the family contact in guide.hospitality.coordinators (+92 332 8209460)
    // With an endpoint, also count how often the invitation is opened (Summary and Visits tabs)
    countVisits: true,
    maxGuests: 10,
    // "Which celebrations?": one choice per couple (couples[0], couples[1]), shown with its dates. The
    // ceremonies on the page are grouped the same way, "Grouve & Payal's wedding (16–19 Jan)" and so on:
    // each wedding takes the ceremonies up to its `to` day.
    weddings: [
      { id: 'grouve-payal', couple: 0, from: '2027-01-16', to: '2027-01-19' },
      {
        id: 'gulshan-prena',
        couple: 1,
        from: '2027-01-30',
        to: '2027-01-31',
        // Shown as a line under the heading of this wedding (optional; '' to hide). Translated by id
        // in wedding.i18n.js. The ceremonies in Kunri (Haldi, Mehndi, Dawat) welcome every guest,
        // so this line makes clear they are not only for the first wedding.
        note: 'Haldi, Mehndi and the Dawat in Kunri are shared celebrations for both grooms.',
      },
    ],
    // Travel questions for guests coming from outside Kunri
    arrivalDates: ['2027-01-15', '2027-01-16', '2027-01-17', '2027-01-18'],
    pickupFrom: [
      { id: 'mirpurkhas', label: 'Mirpurkhas' },
      { id: 'hyderabad', label: 'Hyderabad' },
    ],
  },

  /* ── Guest guide ─────────────────────────────────────────── */

  // "Things to Know" shows who to contact (`hospitality`). A `travel: { title, points }` block,
  // here and in wedding.i18n.js, would add a travel column beside it.
  guide: {
    attire: {
      title: 'Dress Code & Weather',
      points: [
        'January in Sindh brings sunny days and chilly nights that can drop below 10 °C.',
        'Bring a warm shawl or jacket for the evening ceremonies.',
        'Haldi: yellow & marigold. Sangeet: vibrant festive. Wedding: traditional formal.',
        'Comfortable footwear helps: the baraat dances its way through the streets.',
      ],
    },
    hospitality: {
      title: 'Blessings & Hospitality',
      intro: 'For travel, stays or anything you need, please get in touch:',
      // Use full international numbers (+92 …), so the Call and WhatsApp buttons work from abroad too.
      // To add another contact, add a line here and its translated role in wedding.i18n.js (same position).
      coordinators: [
        // TODO: [FATHER'S NAME AS IT SHOULD BE PRINTED], the same as family.hosts above
        { name: 'Prem U. Pamoora', role: 'Family contact · travel, stays and any help', phone: '+92 332 8209460' },
      ],
    },
  },

  /* ── Grand finale ────────────────────────────────────────── */

  finale: {
    eyebrow: 'The auspicious hour approaches',
    title: 'Counting Down to the Shubh Vivah',
    subtitle: 'Starts 16 January, 2027',
    // The moment the countdown runs to (with time zone offset): the start of Lagan Rasam, the
    // first event. When it has passed, the countdown gives way to arrivedMessage.
    countdownTo: '2027-01-16T10:00:00+05:00',
    arrivedMessage: 'The celebrations have begun. Welcome to Kunri!',
    regards: 'With warm regards,',
    family: 'Pamoora & Ratnani Pariwar',
  },

  footer: {
    hashtag: '#JudwaaKiShaadi',
  },

  /* ── Website address & link previews (WhatsApp / social) ─── */
  // Where the invitation is published (no trailing slash). WhatsApp needs it to show
  // the preview picture, and the Share button uses it when the card is opened from a
  // file on your computer. Title and description are generated from this file at
  // build time (vite.config.js). A VITE_SITE_URL environment variable overrides it.
  siteUrl: 'https://gulshan-kumar-ai.github.io/wed',
};
