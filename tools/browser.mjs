import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

/**
 * Playwright brings its own browsers, so it is not among the packages of the site: the résumé, the pictures of the shared
 * links and the browser tests use the one of this computer (see the README).
 */
export const playwright = (() => {
  try {
    return createRequire(import.meta.url)('playwright');
  } catch {
    return null;
  }
})();

export const MISSING_PLAYWRIGHT = 'Falta o Playwright neste computador (ver o README).';

const root = new URL('../', import.meta.url);

/** An address that does not exist outside: what is opened in it reads the files of the repository and nothing else. */
const ORIGIN = 'http://repository.invalid/';

/** Opens documents of src/print in a browser, `await open(page, { width, height })`, and closes it when the work ends. */
export async function withBrowser(work) {
  if (!playwright) throw new Error(MISSING_PLAYWRIGHT);
  const browser = await playwright.chromium.launch();

  const open = async (content, viewport) => {
    const page = await browser.newPage({ viewport });
    const missing = [];
    page.on('requestfailed', (request) => missing.push(request.url().slice(ORIGIN.length)));
    await page.route('**/*', (route) => {
      const address = new URL(route.request().url());
      if (address.href === ORIGIN) return route.fulfill({ contentType: 'text/html', body: String(content) });
      if (address.origin !== new URL(ORIGIN).origin) return route.abort();
      return route.fulfill({ path: fileURLToPath(new URL(`.${address.pathname}`, root)) });
    });
    await page.goto(ORIGIN);
    await page.evaluate(() => document.fonts.ready);
    if (missing.length > 0) throw new Error(`Faltam ficheiros: ${missing.join(', ')}`);
    return page;
  };

  try {
    return await work(open);
  } finally {
    await browser.close();
  }
}
