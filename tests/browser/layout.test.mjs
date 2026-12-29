import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { sitePages } from '../support/pages.mjs';
import { needsBrowser, useSite } from '../support/browser.mjs';

const site = useSite();

/** Phones, tablets and computers, with the widths where the style changes and the ones right before them. */
const WIDTHS = [320, 360, 390, 600, 699, 720, 759, 820, 999, 1000, 1100, 1280, 1440, 1920];

/** What does not fit in the window: the page itself, or something that would be cut. */
const misplaced = () => {
  const problems = [];
  const root = document.documentElement;
  if (root.scrollWidth > innerWidth) problems.push(`a página tem ${root.scrollWidth} px`);

  const shown = (element) => element.offsetWidth > 0 && getComputedStyle(element).visibility !== 'hidden';
  const nameOf = (element) =>
    `${element.className || element.id || element.tagName} "${element.textContent.trim().slice(0, 24)}"`;
  document
    .querySelectorAll(
      '.site-header a, .site-header button, .site-footer a, .site-footer button, main a, main button, main h1, main h2, main h3',
    )
    .forEach((element) => {
      // The bar with the names of the projects slides on a phone.
      if (!shown(element) || element.closest('.project-bar-list, .tour-steps, .phone-screens-row')) return;
      const { left, right } = element.getBoundingClientRect();
      if (left < -1 || right > innerWidth + 1) problems.push(`fora do ecrã: ${nameOf(element)}`);
    });

  // In the header nothing touches anything else, and no word goes to a second line.
  const inHeader = [
    ...document.querySelectorAll('.site-header > .container a, .site-header > .container button'),
  ]
    .filter(shown)
    .map((element) => ({ element, box: element.getBoundingClientRect() }))
    .sort((one, other) => one.box.left - other.box.left);
  inHeader.forEach(({ element, box }, index) => {
    const before = inHeader[index - 1];
    if (before && box.left < before.box.right - 1) {
      problems.push(`em cima: ${nameOf(before.element)} e ${nameOf(element)}`);
    }
    if (box.height > 50) problems.push(`em duas linhas: ${nameOf(element)}`);
  });
  return problems;
};

describe('cada largura de ecrã', needsBrowser, () => {
  for (const width of WIDTHS) {
    test(`${width} px: tudo cabe, nas duas línguas`, async (t) => {
      const problems = [];
      const page = await site.open(t, '404.html', {
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
      });
      for (const { file } of sitePages) {
        for (const language of ['pt', 'en']) {
          await page.goto(site.address(`${file}?lang=${language}`));
          await page.evaluate(() => document.fonts.ready);
          problems.push(
            ...(await page.evaluate(misplaced)).map((problem) => `${file} ${language}: ${problem}`),
          );
        }
      }
      assert.deepEqual([...problems, ...page.problems], []);
    });
  }
});

describe('com o dedo', needsBrowser, () => {
  test('o que se toca tem pelo menos 40 px, ou espaço à volta', async (t) => {
    const small = [];
    for (const { file } of sitePages) {
      const page = await site.open(t, file, {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      small.push(
        ...(await page.evaluate(() =>
          [...document.querySelectorAll('button, .button, .site-header a, .site-footer a, .project-bar a')]
            .filter((element) => element.offsetWidth > 0 && !element.closest('dialog'))
            // The whole card of a step answers, not only its title.
            .filter((element) => !element.closest('.tour-step'))
            .filter((element) => element.getBoundingClientRect().height < 40)
            .map((element) => `${location.pathname} ${element.className || element.id}`),
        )),
      );
    }
    assert.deepEqual([...new Set(small)], []);
  });
});
