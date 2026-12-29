import { after, before } from 'node:test';
import { MISSING_PLAYWRIGHT, playwright } from '../../tools/browser.mjs';
import { serve } from '../../tools/serve.mjs';

/** For `describe(name, needsBrowser, …)`: without Playwright these tests are skipped, and say why. */
export const needsBrowser = {
  skip: playwright ? false : MISSING_PLAYWRIGHT,
  concurrency: true,
};

export const COMPUTER = { viewport: { width: 1440, height: 900 } };
export const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
export const TABLET = { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true };

/** What a page must never do: fail, ask for something that is not there or go against its own security policy. */
function watchFor(page, problems) {
  page.on('pageerror', (error) => problems.push(`erro: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`consola: ${message.text()}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
  });
}

/**
 * A site and a browser for a file of tests. `open('index.html', { ...PHONE, theme: 'dark' })` opens a page in a window of its
 * own, which closes with the test; `page.problems` lists what went wrong in it.
 */
export function useSite() {
  let browser;
  let site;

  before(async () => {
    if (!playwright) return;
    [browser, site] = await Promise.all([playwright.chromium.launch(), serve()]);
  });
  after(async () => {
    await browser?.close();
    await site?.stop();
  });

  return {
    address: (path) => site.address + path,
    async open(t, path, { theme = 'light', language, script, ...options } = {}) {
      const context = await browser.newContext({ locale: 'pt-PT', colorScheme: theme, ...options });
      t.after(() => context.close());
      if (language) {
        await context.addInitScript((value) => localStorage.setItem('ns-lang', value), language);
      }
      if (script) await context.addInitScript(script);
      const page = await context.newPage();
      page.problems = [];
      watchFor(page, page.problems);
      await page.goto(site.address + path);
      return page;
    },
  };
}

/** Where the top of an element is in the window, in whole pixels. */
export const topOf = (page, selector) =>
  page.evaluate((target) => Math.round(document.querySelector(target).getBoundingClientRect().top), selector);

/** Waits for the end of the opening of the site, which covers the first page of a visit. */
export const opened = (page) =>
  page.waitForFunction(() => !document.documentElement.classList.contains('is-loading'));

/** Waits for something the test itself sees, such as what was fetched. */
export async function until(isTrue, limit = 5000) {
  const start = Date.now();
  while (!isTrue() && Date.now() - start < limit) await new Promise((resolve) => setTimeout(resolve, 50));
}

/** Waits until the page stops moving. */
export const settle = (page) =>
  page.evaluate(
    () =>
      new Promise((resolve) => {
        let last = scrollY;
        let still = 0;
        const look = () => {
          still = scrollY === last ? still + 1 : 0;
          last = scrollY;
          if (still > 12) resolve();
          else requestAnimationFrame(look);
        };
        requestAnimationFrame(look);
      }),
  );

export const scrollTo = (page, selector, block = 'start') =>
  page.evaluate(
    ([target, place]) => document.querySelector(target).scrollIntoView({ behavior: 'instant', block: place }),
    [selector, block],
  );

/** Goes down the whole page, as someone reading it. */
export const readThrough = (page) =>
  page.evaluate(async () => {
    for (let top = 0; top < document.documentElement.scrollHeight; top += innerHeight / 2) {
      scrollTo({ top, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
  });
