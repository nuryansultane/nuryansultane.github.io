/*
 * Makes the pictures of the shared links, media/og-*.jpg: `npm run share-images`, or only one with
 * `npm run share-images -- nserp`. To run again when the first screen, the name or the place of a project change.
 * Needs Playwright (see the README).
 */
import { fileURLToPath } from 'node:url';
import { shareImages } from '../src/print/share-images.mjs';
import { withBrowser } from './browser.mjs';

const SIZE = { width: 1200, height: 630 };
const [only] = process.argv.slice(2);
const chosen = shareImages.filter(({ id }) => !only || id === only);

if (chosen.length === 0) throw new Error(`Não há imagem de "${only}".`);

await withBrowser((open) =>
  Promise.all(
    chosen.map(async ({ id, page: content, quality }) => {
      const page = await open(content, SIZE);
      const file = `media/og-${id}.jpg`;
      await page.screenshot({
        path: fileURLToPath(new URL(`../${file}`, import.meta.url)),
        type: 'jpeg',
        quality,
      });
      console.log(file);
    }),
  ),
);
