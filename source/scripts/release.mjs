/**
 * Publishes the builds to the repository root, where GitHub Pages serves them:
 *   index.html                 the main card, https://gulshan-kumar-ai.github.io/wed/
 *   Wedding Invitation.html    the same card, to open with a double-click
 *   rk-invite/index.html       the Radha-Krishna card, a separate card on its own page,
 *                              https://gulshan-kumar-ai.github.io/wed/rk-invite/
 *   art/village/chowk3d.js     the village page's 3D Om Chowk (vite build --mode chowk3d)
 *   + the files the cards load beside them (music, service worker, icons, pictures, preview images)
 *
 *   npm run release      then commit and push to publish
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const from = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const to = (p) => fileURLToPath(new URL(`../../${p}`, import.meta.url));

const built = from('dist-standalone/index.html');
const kb = Math.round(statSync(built).size / 1024);
for (const name of ['index.html', 'Wedding Invitation.html']) copyFileSync(built, to(name));

const art = (dir) => (existsSync(from(`public/${dir}`)) ? readdirSync(from(`public/${dir}`)).filter((f) => !f.endsWith('.txt')).map((f) => `${dir}/${f}`) : []);
const assets = [...art('art/events'), ...art('art/village'), ...art('photos'), ...art('rk-invite'), 'audio/ambient.mp3', 'sw.js', 'manifest.webmanifest', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-image.jpg'];
const copied = [];
for (const file of assets) {
  if (!existsSync(from(`public/${file}`))) continue;
  mkdirSync(dirname(to(file)), { recursive: true });
  copyFileSync(from(`public/${file}`), to(file));
  copied.push(file);
}
// The village page's 3D Om Chowk, fetched by the card when that page is near
const chowk = from('dist-chowk3d/chowk3d.js');
const chowkKb = Math.round(statSync(chowk).size / 1024);
mkdirSync(to('art/village'), { recursive: true });
copyFileSync(chowk, to('art/village/chowk3d.js'));
copied.push(`art/village/chowk3d.js (${chowkKb} KB)`);
// The Radha-Krishna card's page goes in after its folder's files, so it is the one that stays
const rkBuilt = from('dist-rk/rk-invite/index.html');
const rkKb = Math.round(statSync(rkBuilt).size / 1024);
mkdirSync(to('rk-invite'), { recursive: true });
copyFileSync(rkBuilt, to('rk-invite/index.html'));

console.log(`\n✓ Main card (${kb} KB) copied to index.html and "Wedding Invitation.html" in the repository root,`);
console.log(`  the Radha-Krishna card (${rkKb} KB) to rk-invite/index.html,`);
console.log(`  with ${copied.join(', ')}.`);
console.log('  Commit and push to publish them on GitHub Pages.\n');
