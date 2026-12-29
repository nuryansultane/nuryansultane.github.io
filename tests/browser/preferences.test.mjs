import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { sitePages } from '../support/pages.mjs';
import { COMPUTER, needsBrowser, PHONE, useSite } from '../support/browser.mjs';

const site = useSite();

const languageOf = (page) => page.evaluate(() => document.documentElement.lang);
const themeOf = (page) => page.evaluate(() => document.documentElement.dataset.theme);
const resumeOf = (page) => page.getAttribute('#footer-resume', 'href');

describe('a língua', needsBrowser, () => {
  test('muda no botão, fica guardada e troca tudo: textos, currículo e nomes lidos', async (t) => {
    const page = await site.open(t, 'index.html', COMPUTER);
    assert.equal(await languageOf(page), 'pt');
    assert.equal(await resumeOf(page), 'Nuryan-Sultane-CV.pdf');
    await page.click('#language-button');
    assert.equal(await languageOf(page), 'en');
    assert.equal(await resumeOf(page), 'Nuryan-Sultane-CV-EN.pdf');
    assert.equal(await page.getAttribute('#language-button', 'aria-label'), 'PT: Mudar para português');
    await page.goto(site.address('percurso.html'));
    assert.equal(await languageOf(page), 'en');
    await page.click('#language-button');
    assert.equal(await languageOf(page), 'pt');
    assert.equal(await resumeOf(page), 'Nuryan-Sultane-CV.pdf');
    assert.deepEqual(page.problems, []);
  });

  test('voltar ao português repõe a página exactamente como veio', async (t) => {
    for (const { file } of sitePages) {
      const page = await site.open(t, file, { ...COMPUTER, reducedMotion: 'reduce' });
      const text = () => page.evaluate(() => document.querySelector('main').innerText);
      const before = await text();
      await page.click('#language-button');
      const english = await text();
      assert.notEqual(english, before, file);
      assert.doesNotMatch(english, /undefined|\*\*|\[object|ções\b/, file);
      await page.click('#language-button');
      assert.equal(await text(), before, file);
    }
  });

  test('uma morada com ?lang=en abre em inglês, sem mostrar o português antes', async (t) => {
    const page = await site.open(t, 'index.html?lang=en', COMPUTER);
    assert.equal(await languageOf(page), 'en');
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).visibility), 'visible');
    assert.deepEqual(page.problems, []);
  });

  test('sem os scripts, a página em português aparece na mesma', async (t) => {
    const context = { ...PHONE, language: 'en' };
    const page = await site.open(t, '404.html', context);
    await page.route('**/*.js*', (route) => route.abort());
    await page.goto(site.address('servicos.html'));
    await page.waitForTimeout(1700);
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).visibility), 'visible');
  });
});

describe('o tema', needsBrowser, () => {
  test('segue o aparelho enquanto ninguém escolhe', async (t) => {
    const page = await site.open(t, 'servicos.html', { ...COMPUTER, theme: 'dark' });
    assert.equal(await themeOf(page), 'dark');
    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  });

  test('o que se escolhe vale antes da primeira pintura da página seguinte', async (t) => {
    const page = await site.open(t, 'servicos.html', { ...COMPUTER, theme: 'light' });
    await page.click('#theme-button');
    assert.equal(await themeOf(page), 'dark');
    const bars = await page.$$eval('meta[name="theme-color"]', (metas) =>
      metas.map(({ content }) => content),
    );
    assert.deepEqual(bars, ['#08090b', '#08090b']);
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        window.themeAtFirst = document.documentElement.dataset.theme;
        observer.disconnect();
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(site.address('percurso.html'));
    assert.equal(await page.evaluate(() => window.themeAtFirst), 'dark');
  });

  test('um navegador que não guarda nada continua a funcionar', async (t) => {
    const page = await site.open(t, 'index.html', {
      ...COMPUTER,
      script: () => {
        for (const name of ['localStorage', 'sessionStorage']) {
          Object.defineProperty(window, name, {
            get() {
              throw new DOMException('blocked', 'SecurityError');
            },
          });
        }
      },
    });
    await page.click('#theme-button');
    await page.click('#language-button');
    assert.equal(await themeOf(page), 'dark');
    assert.equal(await languageOf(page), 'en');
    assert.deepEqual(page.problems, []);
  });

  test('um valor estranho guardado no navegador não conta', async (t) => {
    const page = await site.open(t, 'servicos.html', {
      ...COMPUTER,
      script: () => {
        localStorage.setItem('ns-theme', '"><script>');
        localStorage.setItem('ns-lang', 'xx');
      },
    });
    assert.equal(await themeOf(page), 'light');
    assert.equal(await languageOf(page), 'pt');
    assert.deepEqual(page.problems, []);
  });
});
