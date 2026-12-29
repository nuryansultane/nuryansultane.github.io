import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { palette } from '../../src/content/interface.mjs';
import { projects } from '../../src/content/projects/index.mjs';
import { COMPUTER, needsBrowser, useSite } from '../support/browser.mjs';

const site = useSite();
const shown = (page) => page.locator('.palette-command:not([hidden]) .palette-label').allInnerTexts();

describe('Ctrl K', needsBrowser, () => {
  test('encontra pelo nome, sem acentos, e abre com o teclado', async (t) => {
    const page = await site.open(t, 'percurso.html', COMPUTER);
    await page.keyboard.press('Control+k');
    await page.locator('#command-palette').waitFor();
    assert.equal(
      await page.locator('.palette-command[aria-current="page"] .palette-here').innerText(),
      palette.here.pt,
    );

    await page.fill('#palette-input', 'preferencias');
    assert.deepEqual(await shown(page), ['Modo escuro', 'Switch to English']);

    await page.fill('#palette-input', 'xyz');
    assert.deepEqual(await shown(page), []);
    assert.ok(await page.locator('#palette-empty').isVisible());

    const project = projects.at(-1);
    await page.fill('#palette-input', project.name.toLowerCase());
    assert.deepEqual(await shown(page), [project.name, project.watch.pt]);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Enter');
    await page.waitForURL(`**/projeto-${project.id}.html`);
    assert.deepEqual(page.problems, []);
  });

  test('muda o tema e a língua, e só oferece o tema que não está posto', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    const run = async (words) => {
      await page.keyboard.press('Control+k');
      await page.fill('#palette-input', words);
      await page.keyboard.press('Enter');
      await page.locator('#command-palette').waitFor({ state: 'hidden' });
    };
    await run('modo escuro');
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.keyboard.press('Control+k');
    assert.ok((await shown(page)).includes('Modo claro'));
    assert.ok(!(await shown(page)).includes('Modo escuro'));
    await page.keyboard.press('Escape');
    await run('english');
    await page.waitForFunction(() => document.documentElement.lang === 'en');
  });

  test('cada comando do mapa leva a uma página que existe', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    const addresses = await page.$$eval('[data-go]', (items) => items.map((item) => item.dataset.go));
    const answers = await Promise.all(
      [...new Set(addresses)].map(async (address) => {
        const response = await page.request.get(site.address(address));
        return [address, response.status()];
      }),
    );
    assert.deepEqual(
      answers.filter(([, status]) => status !== 200),
      [],
    );
  });
});
