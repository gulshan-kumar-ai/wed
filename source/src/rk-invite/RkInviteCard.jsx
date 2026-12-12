/**
 * The Radha-Krishna card itself. RadhaKrishnaInvite.jsx loads this file on its own, after the card
 * above, and passes RK_CONFIG in as C: every name, date and place shown here comes from there.
 */
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { qrMatrix, qrPath } from './rk-qr';
import {
  ARCH_BOX,
  ARCH_HANG_POINTS,
  ArchCap,
  Bougainvillea,
  CoverScene,
  Crest,
  Diya,
  Drapes,
  EnvelopeFlap,
  EnvelopePocket,
  EventIcon,
  FloweringTree,
  FluteDivider,
  FluteScene,
  Hanging,
  LotusDivider,
  LotusPondScene,
  LotusRow,
  MandapScene,
  MusicIcon,
  PalaceLine,
  PeacockFeather,
  Tassel,
  VenueScene,
  WaxSeal,
  seeded,
} from './rk-art';
import './rk-invite.css';

// The faces this card uses: script names, engraved capitals, and the serif for everything else.
const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap';

const isPlaceholder = (s) => !s || /^\[.*\]$/.test(String(s).trim());

function mapsUrl(venue) {
  const link = String(venue.mapsLink || '').trim();
  if (/^https?:\/\//i.test(link)) return link;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name}, ${venue.city}`)}`;
}

/** "Grouve & Payal and Gulshan & Prena" */
const coupleList = (C) => C.couples.map((c) => `${c.groom} & ${c.bride}`).join(' and ');

function rsvpHref(rsvp, C) {
  const v = String(rsvp?.link || '').trim();
  if (isPlaceholder(v)) return null;
  if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
  const digits = v.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const text = `Radhe Radhe! Replying to the wedding invitation of ${coupleList(C)}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * The link the Share button sends: the address of this card's page, whose preview shows the painting.
 * Worked out from the address the guest is on (any host), without anything after it (?… or #…); from
 * a file on disk, the live address in RK_CONFIG.
 */
function shareLink(C) {
  const { protocol, origin, pathname } = window.location;
  if (protocol === 'http:' || protocol === 'https:') return origin + pathname.replace(/index\.html$/, '');
  return C.share?.url || '';
}

/** Copies text to the clipboard; false if the browser would not allow it. */
async function copyText(text, host) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the older way
  }
  // Older browsers, and a card opened from a file: a hidden text box and the copy command
  const box = document.createElement('textarea');
  box.value = text;
  box.setAttribute('readonly', '');
  box.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px;';
  host.appendChild(box);
  box.focus({ preventScroll: true });
  box.select();
  box.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  box.remove();
  return ok;
}

/* ── Hooks ───────────────────────────────────────────────────────────── */

function useRkFonts() {
  useEffect(() => {
    if (document.getElementById('rk-invite-fonts')) return;
    const link = document.createElement('link');
    link.id = 'rk-invite-fonts';
    link.rel = 'stylesheet';
    link.href = FONTS_HREF;
    document.head.appendChild(link);
  }, []);
}

/** Fade-up reveal as elements scroll into view (IntersectionObserver + fast-scroll sweep). */
function useReveal(rootRef, active) {
  useEffect(() => {
    const root = rootRef.current;
    if (!active || !root) return undefined;
    const pending = new Set(root.querySelectorAll('.rk-reveal:not([data-rk-in])'));
    if (!pending.size) return undefined;

    const reveal = (el, io) => {
      if (!pending.has(el)) return;
      el.setAttribute('data-rk-in', '');
      pending.delete(el);
      io?.unobserve(el);
    };

    if (!('IntersectionObserver' in window)) {
      pending.forEach((el) => el.setAttribute('data-rk-in', ''));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target, io);
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    );
    pending.forEach((el) => io.observe(el));

    // Also reveal anything currently inside or already scrolled past (prevents fast-scroll skips)
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const limit = (window.innerHeight || 800) + 60;
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top <= limit) reveal(el, io);
      });
    };
    const onScroll = () => {
      if (!frame && pending.size) frame = requestAnimationFrame(sweep);
    };
    sweep();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rootRef, active]);
}

/** Pause every animation while the card is off screen (the page above is already busy). */
function useOffscreenPause(rootRef) {
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.removeAttribute('data-rk-paused');
      else el.setAttribute('data-rk-paused', '');
    }, { rootMargin: '120px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [rootRef]);
}

// Set when the guest turns this card's music off; kept for the rest of the visit (this tab), reloads included
const MUSIC_OFF_KEY = 'rk-music-off';

const musicOff = {
  get() {
    try {
      return sessionStorage.getItem(MUSIC_OFF_KEY) === '1';
    } catch {
      return false;
    }
  },
  set(off) {
    try {
      if (off) sessionStorage.setItem(MUSIC_OFF_KEY, '1');
      else sessionStorage.removeItem(MUSIC_OFF_KEY);
    } catch {
      /* storage disabled: the choice just isn't remembered */
    }
  },
};

/**
 * This card's music, on by default until the guest turns it off with the music button. Browsers allow
 * sound only after the guest's first tap, click or key press on the page (on the envelope, "Click to
 * open"), so it starts then; nothing is downloaded before that tap. The track is the first of `tracks`
 * that is there (RK_CONFIG music, then musicFallback); `track` says which one plays (-1: none).
 */
function useRkMusic(tracks) {
  const audioRef = useRef(null);
  const wantRef = useRef(false);
  const offRef = useRef(musicOff.get());
  const trackRef = useRef(null);
  const [track, setTrackState] = useState(null);
  const [playing, setPlaying] = useState(false);
  const setTrack = (i) => {
    trackRef.current = i;
    setTrackState(i);
  };

  // Called straight from a tap, so phones allow the sound. `quiet`: an attempt of the music's own,
  // which shows as playing only once the browser has really let it play.
  const play = (quiet = false) => {
    const i = trackRef.current;
    if (i === null || i < 0) return;
    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio(tracks[i]);
      audio.loop = true;
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        // Missing or unplayable: on to the next track (playing it may then need another tap)
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        const wanted = wantRef.current;
        wantRef.current = false;
        setPlaying(false);
        setTrack(i + 1 < tracks.length ? i + 1 : -1);
        if (wanted) play(true);
      });
      audioRef.current = audio;
    }
    wantRef.current = true;
    if (!quiet) setPlaying(true);
    Promise.resolve(audio.play())
      .then(() => {
        if (wantRef.current) setPlaying(true);
      })
      .catch((err) => {
        if (err?.name === 'AbortError' || audioRef.current !== audio) return;
        wantRef.current = false;
        setPlaying(false);
      });
  };
  const playRef = useRef(play);
  playRef.current = play;

  // On by default: at each tap, click or key press until the music plays, unless the guest has turned
  // it off. Not on the music button: it does its own.
  const start = (event) => {
    if (offRef.current || wantRef.current) return;
    if (event?.target?.closest?.('.rk-music')) return;
    playRef.current(true);
  };
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    const onGesture = (event) => startRef.current(event);
    const events = ['click', 'touchend', 'keydown'];
    events.forEach((type) => window.addEventListener(type, onGesture, true));
    return () => events.forEach((type) => window.removeEventListener(type, onGesture, true));
  }, []);

  // Which track is there (the music button shows once one is). If the guest has already tapped by
  // then, it starts now; otherwise at their first tap, so the page loads without the music.
  const startIfTapped = () => {
    if (navigator.userActivation?.hasBeenActive) startRef.current();
  };
  useEffect(() => {
    let alive = true;
    if (window.location.protocol === 'file:') {
      // A file on disk can't be asked: a missing track fails to play, and the next is tried
      setTrack(tracks.length ? 0 : -1);
      startIfTapped();
      return undefined;
    }
    (async () => {
      for (let i = 0; i < tracks.length; i++) {
        try {
          const res = await fetch(tracks[i], { method: 'HEAD' });
          const type = res.headers.get('content-type') || '';
          if (res.ok && !type.includes('text/html')) {
            if (!alive) return;
            setTrack(i);
            startIfTapped();
            return;
          }
        } catch {
          /* on to the next */
        }
      }
      if (alive) setTrack(-1);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tracks.join('\n')]);

  // The music button
  const toggle = () => {
    if (wantRef.current) {
      offRef.current = true;
      musicOff.set(true);
      wantRef.current = false;
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    offRef.current = false;
    musicOff.set(false);
    play();
  };

  // Quiet while the guest is in another app or tab; carry on when they return
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !wantRef.current) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      audioRef.current?.pause();
    };
  }, []);

  return { available: track !== null && track >= 0, track, playing, toggle };
}

/* ── Building blocks ─────────────────────────────────────────────────── */

const IMAGE_TYPES = ['webp', 'jpg', 'png'];

/**
 * A picture with the gold line-art fallback underneath, shown until (or instead of) the real image.
 * A `src` without an extension tries .webp, .jpg and .png in turn; the art stays if none loads.
 */
function RkImage({ src, alt = '', Fallback, className = '', loading = 'lazy' }) {
  const candidates = useMemo(() => (/\.[a-z0-9]{2,4}$/i.test(src) ? [src] : IMAGE_TYPES.map((t) => `${src}.${t}`)), [src]);
  const [tried, setTried] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const failed = tried >= candidates.length;
  const state = loaded ? 'ok' : failed ? 'error' : 'loading';
  const describe = state !== 'ok' && alt;
  return (
    <div className={`rk-img ${className}`} data-state={state} role={describe ? 'img' : undefined} aria-label={describe ? alt : undefined}>
      <div className="rk-img-clip">
        <div className="rk-img-zoom">
          {state !== 'ok' && <Fallback className="rk-img-fallback" />}
          {!failed && (
            <img
              key={candidates[tried]}
              src={candidates[tried]}
              alt={alt}
              loading={loading}
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setTried((n) => n + 1)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

const archPos = ([x, y]) => ({ left: `${(x / ARCH_BOX.w) * 100}%`, marginTop: `${(y / ARCH_BOX.w) * 100}%` });

/** Deep-plum Mughal arch with a double gold border; bells or diyas swing from its cusps. */
function Arch({ children, className = '', hang = 'bell', flowers = true }) {
  const [left, right] = ARCH_HANG_POINTS;
  return (
    <div className={`rk-arch ${className}`}>
      <ArchCap />
      <div className="rk-arch-body" aria-hidden="true" />
      {hang && (
        <>
          <Hanging variant={hang} className="rk-arch-hang" style={archPos(left)} />
          <Hanging variant={hang} className="rk-arch-hang rk-swing-alt" style={archPos(right)} />
        </>
      )}
      {flowers && (
        <>
          <Bougainvillea className="rk-bougain-l" seed={7} />
          <Bougainvillea className="rk-bougain-r" flip seed={19} />
        </>
      )}
      <div className="rk-arch-content">{children}</div>
    </div>
  );
}

/** Reveal helper: fade-up with a 0.15 s stagger by index. */
const rv = (i, extra = '') => ({ className: `rk-reveal ${extra}`.trim(), style: { '--rk-i': i } });

function Petals() {
  const petals = useMemo(() => {
    const rnd = seeded(97);
    return Array.from({ length: 14 }, (_, i) => ({
      left: `${4 + rnd() * 92}%`,
      size: 8 + rnd() * 7,
      dur: 11 + rnd() * 9,
      delay: -rnd() * 20,
      sway: 2.6 + rnd() * 2.4,
      drift: `${(rnd() - 0.5) * 70}px`,
      spin: `${(rnd() > 0.5 ? 1 : -1) * (180 + rnd() * 360)}deg`,
      gold: i % 4 === 0,
    }));
  }, []);
  // The track spans the whole card and clips; the layer inside sticks to the screen while the card is in view
  return (
    <div className="rk-petal-track" aria-hidden="true">
      <div className="rk-petals">
        {petals.map((p, i) => (
          <span
            key={i}
            className="rk-petal"
            style={{ left: p.left, '--rk-dur': `${p.dur}s`, '--rk-delay': `${p.delay}s`, '--rk-drift': p.drift, '--rk-spin': p.spin }}
          >
            <i className={p.gold ? 'rk-petal-gold' : ''} style={{ width: p.size, height: p.size * 1.35, '--rk-sway': `${p.sway}s` }} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Countdown({ to }) {
  const target = useMemo(() => {
    const t = Date.parse(to || '');
    return Number.isFinite(t) ? t : null;
  }, [to]);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (target == null) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const left = target == null ? null : Math.max(0, target - now);
  if (left === 0) return <p className="rk-body rk-countdown-done">The celebrations have begun. Radhe Radhe!</p>;
  const values = left == null ? ['--', '--', '--'] : [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60].map((n) => String(n).padStart(2, '0'));
  const units = ['Days', 'Hours', 'Minutes'];
  return (
    <div className="rk-countdown" role="timer" aria-label={left == null ? 'Countdown: date to be announced' : `${values[0]} days, ${values[1]} hours and ${values[2]} minutes to go`}>
      {units.map((label, i) => (
        <Fragment key={label}>
          {i > 0 && (
            <span className="rk-cd-sep" aria-hidden="true">
              :
            </span>
          )}
          <div className="rk-cd-box" aria-hidden="true">
            <span className="rk-cd-num">{values[i]}</span>
            <span className="rk-cd-label">{label}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** The couples' names, one line per couple, always from C.couples (RK_CONFIG), so every page shows the same names. */
function CoupleNames({ C, joiner = '&', reveal }) {
  return C.couples.map((c, i) => (
    <Fragment key={`${c.groom}-${c.bride}`}>
      {i > 0 && <span {...(reveal == null ? { className: 'rk-couple-between' } : rv(reveal + i * 2 - 1, 'rk-couple-between'))}>and</span>}{' '}
      <span {...(reveal == null ? { className: 'rk-couple' } : rv(reveal + i * 2, 'rk-couple'))}>
        <span className="rk-script rk-gold-text">{c.groom}</span>{' '}
        {joiner === '&' ? <span className="rk-couple-amp rk-script rk-gold-text">&amp;</span> : <span className="rk-couple-word">{joiner}</span>}{' '}
        <span className="rk-script rk-gold-text">{c.bride}</span>
      </span>{' '}
    </Fragment>
  ));
}

function QrCode({ text, label = 'QR code: scan for directions to the venue' }) {
  const { d, n } = useMemo(() => {
    const m = qrMatrix(text);
    // a 4-module light margin, as the QR standard asks: scanners find the code reliably against the dark page
    return { d: qrPath(m, 4), n: m.length + 8 };
  }, [text]);
  return (
    <div className="rk-qr-frame">
      <svg className="rk-qr-ornament" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#C9A24B" strokeWidth=".7" strokeLinecap="round">
          <path d="M2 14V2H14M86 2H98V14M98 86V98H86M14 98H2V86" strokeWidth="1.2" />
          <path d="M6 20C6 10 10 6 20 6M80 6C90 6 94 10 94 20M94 80C94 90 90 94 80 94M20 94C10 94 6 90 6 80" />
        </g>
        <g fill="#C9A24B">
          <path d="M50 -1l2.6 3-2.6 3-2.6-3zM50 96l2.6 3-2.6 3-2.6-3zM-1 50l3-2.6 3 2.6-3 2.6zM96 50l3-2.6 3 2.6-3 2.6z" />
        </g>
      </svg>
      <svg className="rk-qr" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" role="img" aria-label={label}>
        <rect width={n} height={n} fill="#FBF5EC" />
        <path d={d} fill="#3B2350" />
      </svg>
    </div>
  );
}

/* ── 6.1 Envelope ────────────────────────────────────────────────────── */

const BURST = (() => {
  const rnd = seeded(61);
  return Array.from({ length: 14 }, (_, i) => {
    const a = (-170 + (i / 13) * 160 + (rnd() - 0.5) * 14) * (Math.PI / 180);
    const dist = 90 + rnd() * 90;
    return {
      '--rk-bx': `${Math.cos(a) * dist}px`,
      '--rk-by': `${Math.sin(a) * dist * 0.9}px`,
      '--rk-br': `${(rnd() - 0.5) * 540}deg`,
      '--rk-bd': `${rnd() * 0.18}s`,
      gold: i % 3 === 0,
    };
  });
})();

function EnvelopePage({ C, step, onOpen }) {
  const cls = ['rk-page', 'rk-env-stage', step >= 1 && 'is-cracking', step >= 2 && 'is-flap', step >= 3 && 'is-letter', step >= 4 && 'is-leaving']
    .filter(Boolean)
    .join(' ');
  return (
    <article className={cls} aria-label="A sealed wedding invitation">
      <p className="rk-mantra rk-env-fade">{C.mantra}</p>
      <div className="rk-env-wrap">
        <div className="rk-env" onClick={onOpen} aria-hidden="true">
          <div className="rk-env-back" />
          <div className="rk-env-letter">
            <PeacockFeather className="rk-letter-feather" />
            <p className="rk-letter-names">
              {C.couples.map((c) => (
                <span key={`${c.groom}-${c.bride}`} className="rk-letter-couple">
                  {c.groom} <span className="rk-letter-amp">&amp;</span> {c.bride}
                </span>
              ))}
            </p>
            <p className="rk-letter-label">Shubh Vivah</p>
          </div>
          <EnvelopePocket />
          <div className="rk-env-flap">
            <div className="rk-flap-face rk-flap-front">
              <EnvelopeFlap side="front" />
              <div className="rk-env-medal">
                <RkImage src={C.images.envelopeArt} Fallback={FluteScene} className="rk-img-round" loading="eager" />
              </div>
            </div>
            <div className="rk-flap-face rk-flap-back">
              <EnvelopeFlap side="back" />
            </div>
          </div>
          <div className="rk-tassels">
            <Tassel className="rk-tassel-l" />
            <Tassel className="rk-tassel-r" />
          </div>
          <div className="rk-seal">
            <WaxSeal />
          </div>
          <div className="rk-burst">
            {BURST.map(({ gold, ...vars }, i) => (
              <i key={i} className={gold ? 'rk-petal-gold' : ''} style={vars} />
            ))}
          </div>
        </div>
      </div>
      <div className="rk-env-text rk-env-fade">
        <p className="rk-label">{C.couples.length > 1 ? 'The Weddings Of' : 'The Wedding Of'}</p>
        <h2 className="rk-env-names">
          <CoupleNames C={C} />
        </h2>
        <button type="button" className="rk-btn rk-btn-pulse" onClick={onOpen} disabled={step > 0}>
          Click to Open
        </button>
      </div>
    </article>
  );
}

/* ── 6.2 Cover ───────────────────────────────────────────────────────── */

function CoverPage({ C }) {
  return (
    <article className="rk-page rk-cover" aria-labelledby="rk-cover-title">
      {/* the names sit on the plum arch: gold on the lavender sky would be too faint to read */}
      <Arch hang={false} flowers={false} className="rk-arch-cover">
        <div {...rv(0, 'rk-cover-head')}>
          <Crest />
          <p className="rk-mantra">{C.mantra}</p>
        </div>
        <h2 id="rk-cover-title" className="rk-cover-names" tabIndex={-1}>
          <CoupleNames C={C} joiner="weds" reveal={1} />
        </h2>
        <div {...rv(C.couples.length * 2)}>
          <FluteDivider />
        </div>
        <div {...rv(C.couples.length * 2 + 1, 'rk-cover-art')}>
          <RkImage src={C.images.cover} alt="Radha and Krishna" Fallback={CoverScene} className="rk-img-arch" />
          <FloweringTree className="rk-cover-tree" />
          <Diya className="rk-cover-diya" />
        </div>
      </Arch>
    </article>
  );
}

/* ── 6.3 Our Families ────────────────────────────────────────────────── */

function FamiliesPage({ C }) {
  return (
    <article className="rk-page rk-families" aria-labelledby="rk-families-title">
      <div {...rv(0, 'rk-strip-wrap')}>
        <RkImage src={C.images.lotusPond} Fallback={LotusPondScene} className="rk-img-strip" />
      </div>
      <Arch hang="diya">
        <div {...rv(0)}>
          <Crest />
        </div>
        <h2 id="rk-families-title" {...rv(1, 'rk-heading')}>
          <span className="rk-script rk-gold-text">Our Families</span>
        </h2>
        <p {...rv(2, 'rk-parents rk-hosts')}>{C.hosts}</p>
        <p {...rv(3, 'rk-body')}>{C.invitation}</p>
        {C.couples.map((c) => (
          <Fragment key={`${c.groom}-${c.bride}`}>
            <div {...rv(1)}>
              <LotusDivider />
            </div>
            <div {...rv(2, 'rk-family')}>
              <p className="rk-person rk-script rk-gold-text">{c.groom}</p>
              <p className="rk-fullname">{c.groomFull}</p>
              <p className="rk-family-weds">weds</p>
              <p className="rk-person rk-script rk-gold-text">{c.bride}</p>
              <p className="rk-fullname">{c.brideFull}</p>
              {c.brideParents && (
                <>
                  <p className="rk-label rk-label-soft rk-family-of">Daughter of</p>
                  <p className="rk-parents">{c.brideParents}</p>
                </>
              )}
            </div>
          </Fragment>
        ))}
      </Arch>
    </article>
  );
}

/* ── 6.4 Wedding Festivities ─────────────────────────────────────────── */

function FestivitiesPage({ C }) {
  // Events that share a date sit under one heading
  const days = useMemo(() => {
    const out = [];
    for (const e of C.events) {
      const last = out[out.length - 1];
      if (last && last.date === e.date) last.events.push(e);
      else out.push({ date: e.date, events: [e] });
    }
    return out;
  }, [C.events]);
  return (
    <article className="rk-page rk-fest" aria-labelledby="rk-fest-title">
      <Arch hang="bell">
        <div {...rv(0)}>
          <Crest />
        </div>
        <h2 id="rk-fest-title" {...rv(1, 'rk-heading')}>
          <span className="rk-script rk-gold-text">Wedding Festivities</span>
        </h2>
        <ol className="rk-timeline">
          {days.map((d, di) => (
            <li key={`${d.date}-${di}`} className="rk-day">
              <h3 {...rv(0, 'rk-day-label')}>{d.date}</h3>
              <ol className="rk-day-events">
                {d.events.map((e, i) => (
                  // a small stagger within the day: items reveal as they scroll in, so a long list never waits
                  <li key={`${e.name}-${i}`} {...rv(Math.min(i + 1, 3), 'rk-event')}>
                    <span className="rk-event-icon">
                      <EventIcon type={e.icon} />
                    </span>
                    <div className="rk-event-text">
                      <h4 className="rk-event-name">
                        <span className="rk-script rk-gold-text">{e.name}</span>
                      </h4>
                      {e.who && <p className="rk-event-who">{e.who}</p>}
                      <p className="rk-event-when">{e.time}</p>
                      {e.venue && <p className="rk-event-venue">{e.venue}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </Arch>
    </article>
  );
}

/* ── 6.5 The Invitation ──────────────────────────────────────────────── */

/** The flute art, framed wider for the landscape window under the drapes. */
const FluteWindowScene = (props) => <FluteScene {...props} view="14 28 280 208" />;

function InvitationPage({ C }) {
  const w = C.wedding;
  return (
    <article className="rk-page rk-main" aria-labelledby="rk-main-title">
      <div {...rv(0, 'rk-drape-frame')}>
        <RkImage src={C.images.envelopeArt} alt="Krishna playing the flute with Radha" Fallback={FluteWindowScene} className="rk-img-window" />
        <Drapes />
      </div>
      <Arch hang={false} flowers={false} className="rk-arch-main">
        <h2 id="rk-main-title" {...rv(0, 'rk-heading')}>
          <span className="rk-script rk-gold-text">The Wedding</span>
        </h2>
        <p {...rv(1, 'rk-body')}>{w.line}</p>
        <div {...rv(2, 'rk-dateblock')}>
          <div className="rk-date-col">
            <span className="rk-date-side">{w.day}</span>
          </div>
          <div className="rk-date-col rk-date-mid">
            <span className="rk-date-num rk-gold-text">{w.date}</span>
            <span className="rk-date-month">{w.month}</span>
          </div>
          <div className="rk-date-col">
            <span className="rk-date-side">{w.time || w.place}</span>
          </div>
        </div>
        <div {...rv(3)}>
          <p className="rk-label rk-label-soft rk-cd-title">Counting the moments</p>
          <Countdown to={w.countdownTo} />
        </div>
      </Arch>
    </article>
  );
}

/* ── 6.6 Venue ───────────────────────────────────────────────────────── */

function VenuePage({ C }) {
  return (
    <article className="rk-page rk-venue" aria-labelledby="rk-venue-title">
      <div {...rv(0, 'rk-venue-top')}>
        <RkImage src={C.images.mandap} alt="Radha and Krishna under a floral mandap on a lake of diyas" Fallback={MandapScene} className="rk-img-wide" />
      </div>
      <Arch hang={false} flowers={false} className="rk-arch-venue">
        <div {...rv(1)}>
          <Crest />
        </div>
        <h2 id="rk-venue-title" {...rv(2, 'rk-heading')}>
          <span className="rk-script rk-gold-text">{C.venues.length > 1 ? 'Venues' : 'Venue'}</span>
        </h2>
        <div {...rv(3)}>
          <PalaceLine />
        </div>
        {C.venues.map((v, i) => {
          const url = mapsUrl(v);
          // the events held here, read from the timeline
          const here = [...new Set(C.events.filter((e) => String(e.venue || '').startsWith(v.name)).map((e) => e.name))];
          return (
            <div key={v.name} className="rk-venue-item">
              {i > 0 && (
                <div {...rv(0)}>
                  <LotusDivider />
                </div>
              )}
              <p {...rv(1, 'rk-venue-name')}>
                <span className="rk-gold-text">{v.name}</span>
              </p>
              <p {...rv(2, 'rk-label rk-label-soft')}>{v.city}</p>
              {/* each event name stays whole, and a line only breaks after a "·", never before one */}
              {here.length > 0 && <p {...rv(2, 'rk-venue-events')}>{here.map((n) => n.replace(/ /g, ' ')).join(' · ')}</p>}
              <div {...rv(3, 'rk-venue-qr')}>
                <QrCode text={url} label={`QR code: scan for directions to ${v.name}`} />
                <p className="rk-qr-hint">Scan for directions</p>
              </div>
              <div {...rv(3)}>
                <a className="rk-btn" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${v.name}`}>
                  Get Directions
                </a>
              </div>
            </div>
          );
        })}
      </Arch>
      <div {...rv(1, 'rk-venue-bottom')}>
        <RkImage src={C.images.venue} alt="A garden pavilion at dusk, lit by lamps" Fallback={VenueScene} className="rk-img-wide rk-img-tall" />
      </div>
    </article>
  );
}

/* ── 6.7 Closing ─────────────────────────────────────────────────────── */

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="2.6" />
        <circle cx="6" cy="12" r="2.6" />
        <circle cx="18" cy="19" r="2.6" />
        <path d="M8.3 10.8 15.7 6.4M8.3 13.2l7.4 4.4" />
      </g>
    </svg>
  );
}

/** Shares the card's link through the phone's own share sheet, or copies it where there is none. */
function ShareButton({ C }) {
  const boxRef = useRef(null);
  const timer = useRef(null);
  const [status, setStatus] = useState(null); // after a copy: { ok, link }
  const link = shareLink(C);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!link) return null;

  const share = async () => {
    const names = coupleList(C);
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${names} – Wedding Invitation`,
          text: `Radhe Radhe! You are warmly invited to the weddings of ${names}.`,
          url: link,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return; // the guest closed the share sheet
      }
    }
    const ok = await copyText(link, boxRef.current);
    clearTimeout(timer.current);
    setStatus({ ok, link });
    if (ok) timer.current = setTimeout(() => setStatus(null), 5000);
  };

  return (
    <div {...rv(4, 'rk-share')} ref={boxRef}>
      <button type="button" className="rk-btn rk-btn-gold" onClick={share} aria-label="Share this invitation">
        <ShareIcon />
        Share
      </button>
      <p className="rk-share-status" role="status">
        {status?.ok && 'Link copied. Paste it into a message to send it.'}
        {status && !status.ok && (
          <>
            Copy this link to send it:
            <span className="rk-share-link">{status.link}</span>
          </>
        )}
      </p>
    </div>
  );
}

function ClosingPage({ C, credit }) {
  const href = rsvpHref(C.rsvp, C);
  const showRsvp = String(C.rsvp?.link || '').trim() !== '';
  const whatsapp = !!href && href.startsWith('https://wa.me/');
  return (
    <article className="rk-page rk-closing" aria-labelledby="rk-closing-title">
      <Arch hang="diya" className="rk-arch-closing">
        <div className="rk-closing-body">
          <div {...rv(0)}>
            <Crest />
          </div>
          <h2 id="rk-closing-title" {...rv(1, 'rk-heading rk-heading-lg')}>
            <span className="rk-script rk-gold-text">{C.closing.blessing}</span>
          </h2>
          <p {...rv(2, 'rk-closing-family')}>
            <span className="rk-gold-text">{C.closing.family}</span>
          </p>
          <p className="rk-closing-names">
            <CoupleNames C={C} reveal={3} />
          </p>
          {C.closing.hashtag && <p {...rv(3, 'rk-hashtag')}>{C.closing.hashtag}</p>}
          <div {...rv(3)}>
            <FluteDivider />
          </div>
          {showRsvp && (
            <div {...rv(4, 'rk-rsvp')}>
              {href ? (
                <a className="rk-btn" href={href} target="_blank" rel="noopener noreferrer">
                  {whatsapp ? 'RSVP on WhatsApp' : 'RSVP'}
                </a>
              ) : (
                <span className="rk-btn rk-btn-idle" title="Add the RSVP link in RK_CONFIG">
                  RSVP
                </span>
              )}
              {C.rsvp.note && <p className="rk-rsvp-note">{C.rsvp.note}</p>}
            </div>
          )}
          <ShareButton C={C} />
        </div>
      </Arch>
      <div {...rv(5, 'rk-closing-foot')}>
        <LotusRow />
        <PeacockFeather className="rk-final-feather" />
      </div>
      {credit && (
        <p className="rk-music-credit">
          Music:{' '}
          <a href={credit.source} target="_blank" rel="noopener noreferrer">
            {credit.title}
          </a>
          , {credit.artist} ·{' '}
          <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
            {credit.license}
          </a>
        </p>
      )}
    </article>
  );
}

/* ── The card ────────────────────────────────────────────────────────── */

export default function RkInviteCard({ C }) {
  const rootRef = useRef(null);
  const cardRef = useRef(null);
  const timers = useRef([]);
  const [step, setStep] = useState(0);
  const [opened, setOpened] = useState(false);

  useRkFonts();
  useOffscreenPause(rootRef);
  useReveal(rootRef, opened);
  const fallback = C.musicFallback;
  const tracks = useMemo(() => [C.music, fallback?.src].filter(Boolean), [C.music, fallback?.src]);
  const music = useRkMusic(tracks);
  // The fallback track's credit (its licence asks for it), shown on the last page while it is the one
  const credit = fallback?.src && music.track === tracks.indexOf(fallback.src) ? fallback : null;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const openEnvelope = () => {
    if (step > 0) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // seal cracks → flap opens → card rises (petals) → envelope fades → pages (~2.2 s)
    const plan = reduce ? [[0, 4], [420, 5]] : [[0, 1], [380, 2], [1150, 3], [1800, 4], [2250, 5]];
    plan.forEach(([ms, s]) => {
      const run = () => (s === 5 ? setOpened(true) : setStep(s));
      if (ms === 0) run();
      else timers.current.push(setTimeout(run, ms));
    });
  };

  // Once open, bring the cover page into view
  useEffect(() => {
    if (!opened || !cardRef.current) return;
    document.getElementById('rk-cover-title')?.focus({ preventScroll: true });
    const y = cardRef.current.getBoundingClientRect().top + window.scrollY;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }, [opened]);

  // The card's art and pages are rebuilt only when the envelope moves on or the card's details change,
  // not when the music starts or stops: a tap on the music button then answers at once.
  const art = useMemo(
    () => ({
      divider: <FluteDivider />,
      petals: <Petals />,
    }),
    [],
  );
  const pages = useMemo(
    () =>
      opened ? (
        <>
          <CoverPage C={C} />
          <FamiliesPage C={C} />
          <FestivitiesPage C={C} />
          <InvitationPage C={C} />
          <VenuePage C={C} />
          <ClosingPage C={C} credit={credit} />
        </>
      ) : (
        <EnvelopePage C={C} step={step} onOpen={openEnvelope} />
      ),
    // openEnvelope reads only `step`, which is listed
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [opened, step, C, credit],
  );

  return (
    <section id="rk-invite" ref={rootRef} dir="ltr" lang="en" aria-label="Radha Krishna wedding invitation">
      <div className="rk-stage">
        <div className="rk-gap" aria-hidden="true">
          {art.divider}
        </div>
        <div className="rk-card" ref={cardRef}>
          {music.available && (
            <div className="rk-music-dock">
              <button
                type="button"
                className={`rk-music${music.playing ? ' is-on' : ''}`}
                onClick={music.toggle}
                aria-pressed={music.playing}
                aria-label={music.playing ? 'Mute the music' : 'Play the music'}
              >
                <MusicIcon on={music.playing} />
              </button>
            </div>
          )}
          {art.petals}
          {pages}
        </div>
      </div>
    </section>
  );
}
