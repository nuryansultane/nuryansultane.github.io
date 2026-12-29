import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { describe, test } from 'node:test';
import { pages } from '../support/pages.mjs';
import { COMPUTER, needsBrowser, PHONE, useSite } from '../support/browser.mjs';

const site = useSite();
const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function violationsOf(page) {
  await page.evaluate(axe);
  const violations = await page.evaluate(
    async (rules) => (await window.axe.run(document, { runOnly: rules })).violations,
    RULES,
  );
  return violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`,
  );
}

describe('acessibilidade (axe, WCAG 2.2 AA)', needsBrowser, () => {
  for (const { file } of pages) {
    for (const [name, options] of [
      ['computador, claro, em português', { ...COMPUTER, theme: 'light' }],
      ['telemóvel, escuro, em inglês', { ...PHONE, theme: 'dark', language: 'en' }],
    ]) {
      test(`${file}: ${name}`, async (t) => {
        // The policy of the page would not let axe in; it is the test that goes around it, not the site.
        const page = await site.open(t, file, { ...options, reducedMotion: 'reduce', bypassCSP: true });
        assert.deepEqual(await violationsOf(page), []);
      });
    }
  }

  test('o que abre por cima da página também', async (t) => {
    const options = { reducedMotion: 'reduce', bypassCSP: true };
    const computer = await site.open(t, 'projeto-seaview.html', { ...COMPUTER, ...options });
    await computer.click('#projects-button');
    assert.deepEqual(await violationsOf(computer), [], 'painel dos projetos');
    await computer.keyboard.press('Escape');
    await computer.keyboard.press('Control+k');
    assert.deepEqual(await violationsOf(computer), [], 'comandos');
    await computer.keyboard.press('Escape');
    await computer.locator('.video-button').first().click();
    assert.deepEqual(await violationsOf(computer), [], 'vídeo');

    const phone = await site.open(t, 'index.html', { ...PHONE, ...options, theme: 'dark' });
    await phone.tap('#menu-button');
    assert.deepEqual(await violationsOf(phone), [], 'menu do telemóvel');
  });
});
