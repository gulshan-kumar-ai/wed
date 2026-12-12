import { Fragment, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { OmMedallion } from '../ui/SacredEmblem';
import Ornament from '../ui/Ornament';
import Toran from '../hero/art/Toran';
import { lockScroll } from '../../hooks/useSmoothScroll';
import { LanguageSwitcher, useLanguage } from '../../i18n';

// The doors swing open in 1.2 s while the whole gate fades out over the last moments, so the page is
// in view after about 1.5 s; a tap meanwhile goes straight in. "Skip", and visitors who prefer reduced
// motion, get only the fade. All of it runs as CSS transitions, which the browser plays on its own:
// smooth even while the page behind the doors is still being built on a slow phone.
const DOOR_SECONDS = 1.2;
const FADE_SECONDS = 0.3;
const EASE_CSS = 'cubic-bezier(0.65, 0, 0.35, 1)';

// The words on the card rise softly into place one group at a time, top to bottom: the invocation,
// "A Double Royal Union", the line under it, the invitation, each couple, then the button. They are
// CSS animations (.gate-reveal in index.css), so the doors written into the page play them before the
// script has loaded; these doors then carry on from the same moment (--gate-elapsed), without a replay.
const REVEAL_START = 0.1;
const REVEAL_STEP = 0.34;
const REVEAL_SECONDS = REVEAL_START + REVEAL_STEP * 6 + 1; // the last group (the button) has risen

/** Seconds since the doors' words began to rise: since the doors in the page were drawn
 *  (gate-boot.js), or 0 for doors drawn afresh. */
/** "Two Twin Brothers, Two Beautiful Love Stories" in its phrases, so a line only breaks after a comma. */
const phrases = (text) => text.replace(/([,،])\s+/g, '$1\n').split('\n');

const revealElapsed = () =>
  typeof window !== 'undefined' && window.__gateShownAt != null ? Math.max(0, (performance.now() - window.__gateShownAt) / 1000) : 0;

/** Brass studs in a neat grid, like the nail heads on an old haveli door. */
function Studs({ cols, rows, className = '' }) {
  return (
    <div className={`grid place-items-center ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: cols * rows }, (_, i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#F6E6A6,#B8922C_60%,#7A5C12)] shadow-[0_1px_1px_rgba(0,0,0,0.35)]" />
      ))}
    </div>
  );
}

/** One carved door leaf. `side` is the hinge side. */
function Door({ side, swing }) {
  const left = side === 'left';
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-y-0 w-1/2 overflow-hidden ${left ? 'left-0' : 'right-0'}`}
      style={{
        transformOrigin: left ? '0% 50%' : '100% 50%',
        background:
          'radial-gradient(rgba(212,175,55,0.16) 1px, transparent 1.6px) 0 0 / 18px 18px, linear-gradient(180deg, #96291F 0%, #7A1F17 55%, #5E150F 100%)',
        boxShadow: left ? 'inset -10px 0 24px rgba(0,0,0,0.35)' : 'inset 10px 0 24px rgba(0,0,0,0.35)',
        ...(swing && { transform: `rotateY(${left ? -108 : 108}deg)`, transition: `transform ${DOOR_SECONDS}s ${EASE_CSS}` }),
      }}
    >
      {/* Gold seam where the leaves meet */}
      <span className={`absolute inset-y-0 w-[3px] bg-gradient-to-b from-gold-dark via-gold-light to-gold-dark ${left ? 'right-0' : 'left-0'}`} />

      {/* Tall arched panel */}
      <div className={`absolute top-[7%] h-[58%] w-[72%] ${left ? 'right-[11%]' : 'left-[11%]'} rounded-t-[999px] border-2 border-gold/70 p-2`}>
        <div className="h-full w-full rounded-t-[999px] border border-gold/40 bg-[radial-gradient(ellipse_at_50%_30%,rgba(230,126,34,0.22),transparent_70%)]" />
      </div>

      {/* Lower panel with brass studs */}
      <div className={`absolute bottom-[6%] h-[22%] w-[72%] ${left ? 'right-[11%]' : 'left-[11%]'} rounded-md border-2 border-gold/70 p-3`}>
        <Studs cols={3} rows={3} className="h-full w-full gap-2" />
      </div>

      {/* Ring handle near the meeting edge */}
      <div className={`absolute top-[66%] flex flex-col items-center ${left ? 'right-[4%]' : 'left-[4%]'}`}>
        <span className="h-3 w-3 rounded-full bg-gold shadow" />
        <span className="-mt-1 h-7 w-7 rounded-full border-[3px] border-gold-light/90 shadow-[0_2px_4px_rgba(0,0,0,0.4)]" />
      </div>
    </div>
  );
}

/**
 * Closed temple doors that greet the guest (by name, on a personal link).
 * Tapping "Open the Invitation" (or anywhere on the doors) swings them open, which is also the
 * gesture browsers require before music may play; "Skip", or a tap while they open, goes straight in.
 *
 * The same doors are written into the page at build time (src/boot/staticGate.jsx), so they show
 * before this script has loaded; these then take their place, looking the same.
 */
export default function OpeningGate({ wedding, guest, onOpen, onDone }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  // 'closed' → 'swing' (the doors open, then the gate fades) or 'fade' (Skip, reduced motion: only the fade)
  const [phase, setPhase] = useState('closed');
  const opening = phase !== 'closed';
  const openedRef = useRef(false);
  const doneRef = useRef(false);
  const buttonRef = useRef(null);
  const [first, second] = wedding.couples;

  // Fixed when the doors appear (the page behind them re-renders them while it is built, which must
  // not move the reveal on). Once it has played, words that appear later (another language) show at once.
  const [elapsed] = useState(revealElapsed);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setRevealed(true), Math.max(0, REVEAL_SECONDS - elapsed) * 1000);
    return () => window.clearTimeout(id);
  }, [elapsed]);
  // Each group's delay, in the order they are drawn (so Urdu and Sindhi, with the names before the
  // invitation's words, reveal top to bottom too). `hold`: the next group rises with this one, as the
  // "Dear …" lines do with the invitation (the doors in the page always hold them, hidden without a
  // personal link, so both copies of the doors keep the same timings).
  let step = 0;
  const reveal = (className = '', hold = false) => {
    const d = REVEAL_START + REVEAL_STEP * step;
    if (!hold) step += 1;
    return { className: `gate-reveal ${className}`, style: { '--d': `${d.toFixed(2)}s` } };
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  // withMusic: false for "Open without music". skip: "Skip", without the doors.
  const open = (withMusic, skip = false) => {
    if (openedRef.current) {
      finish(); // a second tap while the doors open: straight in
      return;
    }
    openedRef.current = true;
    onOpen(withMusic);
    const swing = !skip && !reduce;
    setPhase(swing ? 'swing' : 'fade');
    // In case the browser never reports the end of the fade (a hidden tab, say)
    window.setTimeout(finish, ((swing ? DOOR_SECONDS : 0) + FADE_SECONDS) * 1000 + 600);
  };

  useEffect(() => {
    lockScroll(true);
    // Until now the doors written into the page answered taps (see index.html's boot script in
    // vite.config.js); from here these doors do, and carry out a tap the guest has already made.
    window.__gateLive = true;
    window.__gateShownAt = undefined; // a replay of the doors (Welcome back) reveals its words afresh
    const early = window.__gateRequest;
    window.__gateRequest = undefined;
    document.documentElement.removeAttribute('data-boot-pending');
    if (early) open(early !== 'silent', early === 'skip');
    else buttonRef.current?.focus({ preventScroll: true });
    return () => lockScroll(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A tap anywhere on the doors opens them like "Open the Invitation"; a tap while they open goes in
  const tapDoors = (event) => {
    if (event.target.closest('button, a, [role="group"]')) return;
    open(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      data-revealed={revealed ? '' : undefined}
      className="fixed inset-0 z-[60] overflow-hidden overscroll-none"
      style={{
        perspective: '1600px',
        '--gate-elapsed': `${elapsed.toFixed(3)}s`,
        ...(opening && {
          opacity: 0,
          transition: `opacity ${FADE_SECONDS}s ease ${phase === 'swing' ? DOOR_SECONDS - 0.15 : 0}s`,
          ...(phase === 'fade' && { pointerEvents: 'none' }),
        }),
      }}
      onTransitionEnd={(e) => e.target === e.currentTarget && e.propertyName === 'opacity' && finish()}
      onClick={tapDoors}
    >
      <Door side="left" swing={phase === 'swing'} />
      <Door side="right" swing={phase === 'swing'} />

      {/* Toran over the doorway */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[clamp(84px,12.5vw,170px)]"
        style={phase === 'swing' ? { transform: 'translateY(-110%)', opacity: 0, transition: `transform 0.8s ${EASE_CSS}, opacity 0.8s ${EASE_CSS}` } : undefined}
        aria-hidden="true"
      >
        <Toran className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]" animate={!reduce} />
      </div>

      {/* Straight in, without the doors */}
      <button
        type="button"
        data-gate-action="skip"
        onClick={() => open(true, true)}
        className="absolute end-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-30 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-gold/60 bg-[rgba(52,12,9,0.72)] px-4 py-2 font-sans text-[13px] font-semibold text-ivory shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition hover:bg-[rgba(52,12,9,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
      >
        {t('gateSkip')}
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true">
          <path d="M4 3l4.5 5L4 13M8.5 3L13 8l-4.5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* (short:! — on phones held sideways the sm: sizes would otherwise win, as their CSS comes later) */}
      {/* Greeting. Sizes follow the screen's height, so "Open the Invitation" is on screen
          from a small iPhone to a laptop; phones held sideways get two columns. */}
      {/* Shown at once (it is in the page before the script); it fades as the doors open.
          data-gate-card: the build writes this part into the page once per language. */}
      <div
        data-gate-card=""
        className="absolute inset-0 z-20 flex flex-col overflow-y-auto overscroll-contain px-4 pb-[max(2svh,env(safe-area-inset-bottom))] pt-[clamp(56px,10svh,150px)] text-center short:px-6 short:pt-3"
        style={phase === 'swing' ? { opacity: 0, transform: 'scale(1.04)', pointerEvents: 'none', transition: 'opacity 0.35s ease, transform 0.35s ease' } : undefined}
      >
        <div className="m-auto flex w-full max-w-[min(22rem,calc(100vw-1.5rem))] flex-col items-center rounded-[2rem] border border-gold/50 bg-[rgba(52,12,9,0.88)] px-4 py-[clamp(0.85rem,2.4svh,2.5rem)] shadow-[0_0_0_6px_rgba(52,12,9,0.35),0_30px_80px_rgba(0,0,0,0.5)] sm:max-w-md sm:px-10 md:backdrop-blur-[3px] lg:max-w-xl lg:px-14 short:!max-w-[min(42rem,calc(100vw-2rem))] short:flex-row short:items-center short:gap-5 short:!px-6 short:py-4">
          <div className="flex min-w-0 flex-col items-center short:flex-1">
            <LanguageSwitcher tone="dark" />

            {/* 1 · The invocation, under the Om */}
            <div {...reveal('flex flex-col items-center')}>
              <OmMedallion className="mt-[1.8svh] h-[clamp(2.25rem,6svh,5rem)] w-[clamp(2.25rem,6svh,5rem)] short:hidden [@media(max-height:600px)]:hidden" shadow="drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]" />
              {/* Latin capitals: spaced in every language (!, past the Urdu and Sindhi reset in index.css) */}
              {wedding.invocation && (
                <p dir="ltr" className="mt-[1.2svh] font-caps text-[clamp(0.68rem,1.75svh,0.9rem)] font-semibold uppercase !tracking-[0.24em] text-gold-light/90 short:mt-2 short:whitespace-nowrap short:text-[0.68rem] short:!tracking-[0.14em]">
                  {wedding.invocation}
                </p>
              )}
            </div>

            {/* 2 · The title and 3 · the line under it */}
            {wedding.subtitle && (
              <h2 {...reveal('nastaliq mt-[1.5svh] max-w-full font-display text-[clamp(1.95rem,min(8.6vw,5.6svh),3.6rem)] font-semibold leading-[1.08] tracking-[0.005em] [text-wrap:balance] short:mt-1.5 short:text-[clamp(1.4rem,7.5svh,1.9rem)]')}>
                <span className="gold-foil">{wedding.subtitle}</span>
              </h2>
            )}
            {wedding.tagline && (
              <p {...reveal('nastaliq mt-[0.9svh] max-w-full font-display text-[clamp(1rem,min(4.4vw,2.6svh),1.4rem)] font-medium italic leading-snug text-ivory-deep/90 [text-wrap:balance] short:mt-0.5 short:max-w-none short:text-[0.95rem]')}>
                {phrases(wedding.tagline).map((phrase, i) => (
                  <Fragment key={i}>
                    {i > 0 && ' '}
                    <span className="inline-block">{phrase}</span>
                  </Fragment>
                ))}
              </p>
            )}

            <Ornament className="mt-[1.6svh] h-3 w-40 short:hidden [@media(max-height:640px)]:hidden" />

            {/* 4 · The invitation and 5 · the couples (the guest's name first, on a personal link) */}
            <div id="gate-title" className="flex flex-col items-center">
              {/* data-gate-guest, data-guest-name: the doors written into the page fill in the name */}
              {guest && (
                <div data-gate-guest="" className="contents">
                  <p {...reveal('nastaliq mt-[1.4svh] font-display text-[clamp(1rem,2.6svh,1.6rem)] italic leading-snug text-ivory/85 short:mt-1 short:text-base', true)}>{t('gateDear')}</p>
                  <p {...reveal('max-w-[min(20ch,100%)] font-display text-[clamp(1.4rem,min(7.4vw,4.6svh),3.2rem)] font-semibold leading-[1.1] text-ivory [text-wrap:balance] short:text-[clamp(1.1rem,6svh,1.6rem)]', true)}>
                    <bdi data-guest-name="">{guest.to}</bdi>
                    {t('comma').trim()}
                  </p>
                </div>
              )}
              {t('gateBefore') && (
                <p {...reveal('nastaliq mt-[1.2svh] max-w-[30ch] font-display text-[clamp(1.02rem,min(4.3vw,2.6svh),1.45rem)] font-medium leading-[1.4] text-ivory/90 [text-wrap:balance] short:max-w-md short:text-[0.95rem]')}>
                  {t('gateBefore')}
                </p>
              )}

              <p dir="ltr" {...reveal('mt-[1.2svh] font-display text-[clamp(1.4rem,min(6.4vw,4.3svh),2.7rem)] font-semibold leading-[1.15] tracking-[0.01em] text-gold-pale short:mt-1 short:text-[clamp(1.05rem,5.6svh,1.4rem)]')}>
                {first.groom} <span className="font-medium italic text-gold-light">&amp;</span> {first.bride}
              </p>
              <div {...reveal('flex flex-col items-center')}>
                <p className="nastaliq font-display text-[clamp(0.95rem,2.4svh,1.2rem)] italic leading-snug text-ivory/70 rtl:text-[clamp(1.1rem,2.8svh,1.4rem)] short:text-sm">{t('gateAnd')}</p>
                <p dir="ltr" className="font-display text-[clamp(1.4rem,min(6.4vw,4.3svh),2.7rem)] font-semibold leading-[1.15] tracking-[0.01em] text-gold-pale short:text-[clamp(1.05rem,5.6svh,1.4rem)]">
                  {second.groom} <span className="font-medium italic text-gold-light">&amp;</span> {second.bride}
                </p>
              </div>

              {t('gateAfter') && (
                <p {...reveal('nastaliq mt-[1svh] max-w-[30ch] font-display text-[clamp(1.02rem,min(4.3vw,2.6svh),1.45rem)] font-medium leading-[1.4] text-ivory/90 [text-wrap:balance] short:max-w-md short:text-[0.95rem]')}>
                  {t('gateAfter')}
                </p>
              )}
            </div>
          </div>

          {/* 6 · The way in */}
          <div {...reveal('flex min-w-0 flex-col items-center short:shrink-0')}>
            <button
              ref={buttonRef}
              type="button"
              data-gate-action="open"
              onClick={() => open(true)}
              className="group relative mt-[2.4svh] inline-flex min-h-[3rem] items-center gap-3 rounded-full bg-ivory px-6 py-[clamp(0.75rem,2svh,1rem)] font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-crimson shadow-[0_0_0_3px_rgba(212,175,55,0.75),0_14px_34px_rgba(0,0,0,0.45)] transition hover:bg-gold-pale focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-light rtl:text-[15px] rtl:tracking-normal sm:px-8 sm:text-sm lg:px-10 short:mt-0 short:!px-6 short:!text-xs"
            >
              {!reduce && (
                <span
                  className="pointer-events-none absolute inset-0 animate-ping rounded-full border-2 border-gold-light/70 [animation-duration:2.4s] [animation-fill-mode:both] [animation-iteration-count:4]"
                  // the glow begins once the button has risen into place
                  style={{ animationDelay: 'calc(var(--d, 0s) + 0.7s - var(--gate-elapsed, 0s))' }}
                  aria-hidden="true"
                />
              )}
              {t('gateOpen')}
            </button>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-x-1 font-sans text-[13px] text-ivory/75">
              <span>
                <span aria-hidden="true">♪ </span>
                {t('gateMusic')} ·
              </span>
              {/* data-music-toggle: this tap sets the music itself, so the first-tap start leaves it alone */}
              <button
                type="button"
                data-music-toggle=""
                data-gate-action="silent"
                onClick={() => open(false)}
                className="min-h-[44px] px-1.5 underline decoration-gold/60 underline-offset-4 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                {t('gateSilent')}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
