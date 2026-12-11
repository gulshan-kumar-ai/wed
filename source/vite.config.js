import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { wedding } from './src/config/wedding.js';
import { weddingDayLine, weddingDays } from './src/config/weddingDays.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Builds <title>, description and OpenGraph / Twitter tags from the wedding
 * config, so WhatsApp link previews always match the names and dates.
 * Crawlers need absolute image URLs: they come from wedding.siteUrl
 * (a VITE_SITE_URL environment variable overrides it).
 */
function socialMeta(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const site = (env.VITE_SITE_URL || wedding.siteUrl || '').replace(/\/+$/, '');
  const [a, b] = wedding.couples;
  const names = `${a.groom} & ${a.bride} · ${b.groom} & ${b.bride}`;
  const title = `${wedding.subtitle} · ${names}`;
  // "… the weddings of twin brothers: Grouve & Payal — 19 January 2027 · Digree; Gulshan & Prena — 31 January
  // 2027 · Karachi. Celebrations begin 16 January · Kunri, Sindh."
  const days = weddingDays(wedding).map(weddingDayLine).join('; ');
  const description = `With the blessings of Lord Ganesha, you are warmly invited to the weddings of twin brothers: ${days}. ${wedding.startLine}.`;
  const image = `${site}/og-image.jpg`;

  const tags = [
    `<title>${esc(title)} · ${esc(wedding.location)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(wedding.subtitle)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    site && `<meta property="og:url" content="${esc(site)}/" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    site.startsWith('https') && `<meta property="og:image:secure_url" content="${esc(image)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${names}, ${wedding.location}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
  ].filter(Boolean);

  return {
    name: 'social-meta',
    transformIndexHtml(html) {
      if (!site && mode !== 'development') {
        console.warn('\n⚠  No site address (wedding.siteUrl), so WhatsApp link previews will show no thumbnail.\n');
      }
      return html.replace('<!-- __SOCIAL_META__ -->', tags.join('\n    '));
    },
  };
}

export default defineConfig(({ mode }) => {
  // `npm run standalone`: one self-contained HTML file that opens with a double-click (no server needed)
  if (mode === 'standalone') {
    return {
      base: './',
      plugins: [react(), socialMeta(mode), viteSingleFile()],
      build: { outDir: 'dist-standalone', assetsInlineLimit: 100000000 },
    };
  }
  // `vite build --mode rk`: the Radha-Krishna card's own page (rk-invite/index.html), also as one
  // self-contained file. Its pictures are copied beside it by scripts/release.mjs.
  if (mode === 'rk') {
    return {
      base: './',
      publicDir: false,
      plugins: [react(), viteSingleFile()],
      build: { outDir: 'dist-rk', assetsInlineLimit: 100000000, rollupOptions: { input: 'rk-invite/index.html' } },
    };
  }
  // `vite build --mode chowk3d`: the village page's 3D Om Chowk (src/village3d/), with three.js, as one
  // file of its own. scripts/release.mjs puts it at art/village/chowk3d.js; the card fetches it only
  // when the village page is near, so the card itself stays light.
  if (mode === 'chowk3d') {
    return {
      publicDir: false,
      build: {
        outDir: 'dist-chowk3d',
        target: 'es2020',
        chunkSizeWarningLimit: 600, // three.js, on its own and fetched late
        rollupOptions: {
          input: 'src/village3d/chowk3d.js',
          preserveEntrySignatures: 'strict',
          output: { entryFileNames: 'chowk3d.js', inlineDynamicImports: true },
        },
      },
    };
  }
  return { plugins: [react(), socialMeta(mode)] };
});
