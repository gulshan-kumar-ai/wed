/**
 * Build time only (see staticGate() in vite.config.js): the opening doors as plain HTML, one copy per
 * language, which the build writes into index.html. The guest then sees the names and "Open the
 * Invitation" as soon as the first part of the page arrives, before its script has loaded; React then
 * draws the same doors in their place.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import OpeningGate from '../components/intro/OpeningGate';
import { LanguageProvider } from '../i18n';
import { LANGUAGES } from '../strings';
import { wedding } from '../config/wedding';
import { localizeWedding } from '../config/wedding.i18n';

const noop = () => {};

/** [{ code: 'en', html }, …]: each with the "Dear …" lines, which show only on a personal link. */
export function renderStaticGates() {
  return LANGUAGES.map(({ code }) => ({
    code,
    html: renderToStaticMarkup(
      <LanguageProvider initial={code}>
        <MotionConfig reducedMotion="user">
          <OpeningGate wedding={localizeWedding(wedding, code)} guest={{ to: '' }} onOpen={noop} onEnter={noop} onDone={noop} />
        </MotionConfig>
      </LanguageProvider>,
    ),
  }));
}
