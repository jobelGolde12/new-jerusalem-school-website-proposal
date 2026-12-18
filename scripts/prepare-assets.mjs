// Copies local font files, the Motion browser build, and the Lucide icons used by the page.
import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fromRoot = (...parts) => resolve(root, 'node_modules', ...parts);
const toRoot = (...parts) => resolve(root, ...parts);

const fonts = [
  'instrument-sans-latin-400-normal.woff2',
  'instrument-sans-latin-500-normal.woff2',
  'instrument-sans-latin-600-normal.woff2',
];

const icons = [
  'book-open',
  'calendar-days',
  'chart-column',
  'clipboard-list',
  'file-check',
  'image',
  'layout-dashboard',
  'mail',
  'map-pin',
  'megaphone',
  'message-square',
  'shield-check',
];

await mkdir(toRoot('assets/fonts'), { recursive: true });
await mkdir(toRoot('assets/icons'), { recursive: true });
await mkdir(toRoot('assets/vendor'), { recursive: true });

for (const font of fonts) {
  await copyFile(fromRoot('@fontsource/instrument-sans/files', font), toRoot('assets/fonts', font));
}

for (const icon of icons) {
  await copyFile(fromRoot('lucide-static/icons', `${icon}.svg`), toRoot('assets/icons', `${icon}.svg`));
}

await copyFile(fromRoot('motion/dist/motion.js'), toRoot('assets/vendor/motion.js'));

console.log(`Copied ${fonts.length} fonts, ${icons.length} icons, and the Motion browser build.`);
