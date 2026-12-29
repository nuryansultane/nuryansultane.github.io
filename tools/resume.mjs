/*
 * Makes the résumé in the two languages, one A4 page each, in the root of the site: `npm run resume`.
 * The words are in src/content/resume.mjs. Needs Playwright (see the README).
 */
import { fileURLToPath } from 'node:url';
import { resumeIn } from '../src/print/resume.mjs';
import { withBrowser } from './browser.mjs';

const A4 = { width: 794, height: 1123 };

/** The least that must be left at the bottom, so nothing is ever cut. */
const ROOM = 24;

const roomLeft = (page) =>
  page.evaluate(() => {
    const { bottom } = document.querySelector('main').lastElementChild.getBoundingClientRect();
    return Math.round(document.body.getBoundingClientRect().bottom - bottom);
  });

await withBrowser(async (open) => {
  for (const { file, page: content } of ['pt', 'en'].map(resumeIn)) {
    const page = await open(content, A4);
    const room = await roomLeft(page);
    if (room < ROOM) throw new Error(`${file}: o texto não cabe numa página (sobram ${room} px).`);
    await page.pdf({
      path: fileURLToPath(new URL(`../${file}`, import.meta.url)),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
    });
    console.log(`${file} (sobram ${room} px em baixo)`);
  }
});
