import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { projects } from '../../src/content/projects/index.mjs';
import {
  COMPUTER,
  needsBrowser,
  opened,
  PHONE,
  scrollTo,
  settle,
  topOf,
  useSite,
} from '../support/browser.mjs';

const site = useSite();

/** The top of a section is clear of the header, and near it. */
const isUnderTheHeader = (top) => assert.ok(top >= 60 && top < 160, `a ${top} px do topo`);

const hasFocus = (page, selector) =>
  page.evaluate((target) => document.activeElement === document.querySelector(target), selector);

describe('o painel dos projetos', needsBrowser, () => {
  test('abre com o rato, fica aberto enquanto se está nele e fecha ao sair', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    const panel = page.locator('#projects-panel');
    await page.hover('#header-projects a');
    await panel.waitFor();
    assert.equal(await panel.locator('a').count(), projects.length);
    await page.waitForFunction(() =>
      [...document.querySelectorAll('#projects-panel img')].every(
        (image) => image.complete && image.naturalWidth,
      ),
    );
    await panel.locator('a').last().hover();
    await page.waitForTimeout(400);
    assert.ok(await panel.isVisible());
    await page.mouse.move(700, 850);
    await panel.waitFor({ state: 'hidden' });
    assert.deepEqual(page.problems, []);
  });

  test('com o teclado abre no primeiro projeto e o Esc devolve o foco', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    await page.focus('#projects-button');
    await page.keyboard.press('Enter');
    assert.ok(await hasFocus(page, '#projects-panel a'));
    assert.equal(await page.getAttribute('#projects-button', 'aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#projects-panel').isHidden());
    assert.ok(await hasFocus(page, '#projects-button'));
  });

  test('a seta abre e volta a fechar', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    await page.click('#projects-button');
    await page.waitForTimeout(600);
    assert.ok(await page.locator('#projects-panel').isVisible());
    await page.click('#projects-button');
    assert.ok(await page.locator('#projects-panel').isHidden());
  });
});

describe('o menu do telemóvel', needsBrowser, () => {
  test('abre com as páginas, marca a que está aberta e fecha com o Esc', async (t) => {
    const page = await site.open(t, 'projeto-seaview.html', PHONE);
    await page.tap('#menu-button');
    const menu = page.locator('#phone-menu');
    await menu.waitFor();
    assert.deepEqual(await menu.locator('a').allInnerTexts(), [
      'Início',
      'Projetos',
      'Serviços',
      'Stack',
      'Percurso',
      'Contacto',
    ]);
    assert.equal((await menu.locator('[aria-current]').innerText()).trim(), 'Projetos');
    assert.equal(await page.innerText('#menu-button-text'), 'Fechar');
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    assert.ok(await hasFocus(page, '#menu-button'));
    assert.equal(await page.innerText('#menu-button-text'), 'Menu');
  });

  test('um toque fora fecha-o', async (t) => {
    const page = await site.open(t, 'servicos.html', PHONE);
    await page.tap('#menu-button');
    await page.locator('#phone-menu').waitFor();
    await page.touchscreen.tap(195, 780);
    await page.locator('#phone-menu').waitFor({ state: 'hidden' });
  });
});

describe('de um sítio para outro', needsBrowser, () => {
  test('uma ligação para a mesma página leva até lá, com o foco, sem a voltar a carregar', async (t) => {
    const page = await site.open(t, 'index.html', COMPUTER);
    await page.evaluate(() => (window.sameVisit = true));
    await page.click('.header-nav a[data-page="projetos"]');
    await page.waitForTimeout(300);
    await settle(page);
    isUnderTheHeader(await topOf(page, '#projetos h2'));
    assert.ok(await page.evaluate(() => window.sameVisit));
    assert.ok(await page.evaluate(() => document.activeElement.id === 'projetos'));
  });

  test('a ligação de saltar para o conteúdo é a primeira do teclado', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    await page.keyboard.press('Tab');
    assert.ok(await hasFocus(page, '.skip-link'));
    await page.keyboard.press('Enter');
    await settle(page);
    assert.ok(await page.evaluate(() => document.activeElement.id === 'servicos'));
  });

  for (const [name, device] of [
    ['computador', COMPUTER],
    ['telemóvel', PHONE],
  ]) {
    test(`${name}: de um projeto volta-se a ele na página inicial`, async (t) => {
      const page = await site.open(t, 'projeto-nsedu.html', device);
      await page.click('.project-bar-back');
      await page.waitForURL('**/index.html#p-nsedu');
      await page.waitForTimeout(500);
      await settle(page);
      isUnderTheHeader(await topOf(page, '#p-nsedu'));
      assert.deepEqual(page.problems, []);
    });

    test(`${name}: uma morada com a secção abre nela`, async (t) => {
      for (const [path, selector] of [
        ['index.html#projetos', '#projetos h2'],
        ['percurso.html#stack', '#stack h2'],
      ]) {
        const page = await site.open(t, path, device);
        await page.waitForTimeout(500);
        await settle(page);
        isUnderTheHeader(await topOf(page, selector));
      }
    });
  }

  test('andar para trás volta ao sítio onde se estava', async (t) => {
    const page = await site.open(t, 'index.html', PHONE);
    await opened(page);
    await scrollTo(page, '#p-nsedu');
    await settle(page);
    const before = await page.evaluate(() => scrollY);
    await page.locator('#p-nsedu .project-card-name a').tap();
    await page.waitForURL('**/projeto-nsedu.html');
    await page.goBack();
    await page.waitForTimeout(500);
    await settle(page);
    const now = await page.evaluate(() => scrollY);
    assert.ok(Math.abs(now - before) < 30, `${before} → ${now}`);
  });

  test('no telemóvel, o nome do projeto aberto está à vista na barra', async (t) => {
    const page = await site.open(t, `projeto-${projects.at(-1).id}.html`, PHONE);
    const inView = await page.evaluate(() => {
      const { left, right } = document
        .querySelector('.project-bar-list [aria-current]')
        .getBoundingClientRect();
      return left >= 0 && right <= innerWidth;
    });
    assert.ok(inView);
  });
});

describe('os botões que voltam ao subir', needsBrowser, () => {
  for (const width of [360, 390, 1440]) {
    test(`${width} px: só quando se sobe a página, e nunca um em cima do outro`, async (t) => {
      const phone = width < 700;
      const page = await site.open(t, 'index.html', {
        viewport: { width, height: phone ? 800 : 900 },
        isMobile: phone,
        hasTouch: phone,
      });
      const at = async (screens) => {
        await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), screens * 800);
        await page.waitForTimeout(500);
        return page.evaluate(() =>
          Object.fromEntries(
            ['to-top', 'talk-button'].map((id) => {
              const element = document.getElementById(id);
              const { left, right } = element.getBoundingClientRect();
              const { visibility, opacity, display } = getComputedStyle(element);
              const shown = visibility === 'visible' && Number(opacity) > 0.9 && display !== 'none';
              return [id, { shown, left, right }];
            }),
          ),
        );
      };
      const isAway = ({ 'to-top': top, 'talk-button': talk }) => !top.shown && !talk.shown;

      assert.ok(isAway(await at(0)), 'no topo');
      assert.ok(isAway(await at(2.2)), 'a descer');
      const up = await at(1.6);
      assert.ok(up['to-top'].shown, 'a subir');
      assert.equal(up['talk-button'].shown, phone);
      if (phone) assert.ok(up['talk-button'].left > 0 && up['talk-button'].right <= up['to-top'].left);
      assert.ok(isAway(await at(99)), 'no fim');
    });
  }
});
