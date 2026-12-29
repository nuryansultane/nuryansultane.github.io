import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { projects } from '../../src/content/projects/index.mjs';
import { COMPUTER, needsBrowser, opened, PHONE, scrollTo, useSite } from '../support/browser.mjs';

const site = useSite();

const addressOf = ({ id }) => `projeto-${id}.html`;
const openStep = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.tour-step')].findIndex((step) => step.matches('.is-active')),
  );

/** The picture that shows, once the change has ended. */
const shownPicture = (page) =>
  page.waitForFunction(() => {
    const pictures = document.querySelectorAll('.tour .device-screen img');
    return pictures.length === 1 && pictures[0].complete && pictures[0].getAttribute('src');
  });

describe('os ecrãs de um projeto', needsBrowser, () => {
  test('sem scripts lê-se o texto de todos os passos', async (t) => {
    const [project] = projects;
    const page = await site.open(t, addressOf(project), { ...COMPUTER, javaScriptEnabled: false });
    for (const text of await page.locator('.tour-step-text > p').all()) {
      assert.ok((await text.boundingBox()).height > 20);
    }
  });

  test('cada passo mostra o seu, com o número e o nome por baixo', async (t) => {
    const [project] = projects;
    const page = await site.open(t, addressOf(project), { ...COMPUTER, reducedMotion: 'reduce' });
    for (const [index, { image, name }] of project.steps.entries()) {
      await page.locator('.tour-step button').nth(index).click();
      const picture = await (await shownPicture(page)).jsonValue();
      assert.equal(picture.replace(/(?:-m)?\.webp$/, ''), image);
      const caption = `0${index + 1} / 0${project.steps.length} · ${name.pt}`;
      assert.equal(await page.innerText('.device-caption'), caption);
      assert.equal(await page.locator('.tour-step [aria-current="step"]').innerText(), name.pt);
    }
    assert.deepEqual(page.problems, []);
  });

  test('passam sozinhos, e param enquanto o rato está em cima', async (t) => {
    const page = await site.open(t, addressOf(projects[0]), COMPUTER);
    await opened(page);
    await scrollTo(page, '.tour-grid');
    assert.equal(await openStep(page), 0);
    // Six seconds each: the clock of the page goes faster here, and the test does not wait for them.
    const hurry = () =>
      page.evaluate(() =>
        document.getAnimations().forEach((animation) => {
          if (animation.effect.target.closest('.tour-step-progress')) animation.currentTime = 5900;
        }),
      );
    await hurry();
    await page.waitForFunction(() => document.querySelectorAll('.tour-step')[1].matches('.is-active'));
    await page.hover('.device-screen');
    await hurry();
    await page.waitForTimeout(400);
    assert.equal(await openStep(page), 1);
    await page.mouse.move(5, 5);
    await page.waitForFunction(() => document.querySelectorAll('.tour-step')[2].matches('.is-active'));
  });

  test('com menos movimento só mudam quando alguém escolhe', async (t) => {
    const page = await site.open(t, addressOf(projects[0]), { ...COMPUTER, reducedMotion: 'reduce' });
    const moving = await page.evaluate(() => document.getAnimations().length);
    assert.equal(moving, 0);
  });

  test('no telemóvel o ecrã muda com o cartão que se desliza', async (t) => {
    const page = await site.open(t, addressOf(projects[0]), PHONE);
    await opened(page);
    await scrollTo(page, '.tour-steps', 'center');
    await page.evaluate(() => {
      const row = document.querySelector('.tour-steps');
      row.scrollTo({ left: row.children[2].offsetLeft - row.offsetLeft, behavior: 'instant' });
    });
    await page.waitForFunction(() => document.querySelectorAll('.tour-step')[2].matches('.is-active'));
  });
});

describe('os vídeos', needsBrowser, () => {
  for (const project of projects) {
    test(`${project.name}: cada um abre, tem imagem e pára ao fechar`, async (t) => {
      const page = await site.open(t, addressOf(project), { ...COMPUTER, reducedMotion: 'reduce' });
      for (const index of project.videos.keys()) {
        await page.locator('.video-button').nth(index).click();
        // Without the codec of the films (the Chromium of the tests may not have it) at least the poster has to be there.
        const film = await page.waitForFunction(() => {
          const player = document.getElementById('video-player');
          return player.videoWidth ? [player.videoWidth, player.videoHeight] : player.error && 'sem codec';
        });
        const size = await film.jsonValue();
        if (size !== 'sem codec') assert.deepEqual(size, [1920, 1080]);
        const poster = await page.evaluate(async () => {
          const image = new Image();
          image.src = document.getElementById('video-player').poster;
          await image.decode();
          return image.naturalWidth;
        });
        assert.ok(poster >= 1280, String(poster));
        await page.keyboard.press('Escape');
        assert.ok(await page.locator('#video-viewer').isHidden());
        await page.waitForFunction(() => !document.getElementById('video-player').hasAttribute('src'));
      }
    });
  }

  test('#video abre a página com o vídeo a passar, e fechar limpa a morada', async (t) => {
    const page = await site.open(t, `${addressOf(projects[0])}#video`, COMPUTER);
    await page.locator('#video-viewer').waitFor();
    await page.click('#video-close');
    await page.waitForFunction(() => location.hash === '');
  });
});

describe('de um projeto para outro', needsBrowser, () => {
  test('o anterior e o seguinte dão a volta a todos', async (t) => {
    const page = await site.open(t, addressOf(projects[0]), { ...COMPUTER, reducedMotion: 'reduce' });
    assert.equal(await page.getAttribute('.project-previous', 'href'), addressOf(projects.at(-1)));
    for (const next of [...projects.slice(1), projects[0]]) {
      await page.click('.project-next');
      await page.waitForURL(`**/${addressOf(next)}`);
      assert.equal(await page.innerText('.project-bar-list [aria-current="page"]'), next.name);
    }
    assert.deepEqual(page.problems, []);
  });
});
