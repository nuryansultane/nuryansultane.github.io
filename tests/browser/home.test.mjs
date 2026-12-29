import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { projects } from '../../src/content/projects/index.mjs';
import {
  COMPUTER,
  needsBrowser,
  opened,
  PHONE,
  readThrough,
  scrollTo,
  until,
  useSite,
} from '../support/browser.mjs';

const site = useSite();

const filmsOf = (page) => {
  const films = [];
  page.on('request', (request) => {
    const { pathname } = new URL(request.url());
    if (pathname.endsWith('.mp4')) films.push(pathname);
  });
  return films;
};

/** Opens the home page listening to it from the very beginning. */
async function openListening(t, options) {
  const page = await site.open(t, '404.html', options);
  const films = filmsOf(page);
  await page.goto(site.address('index.html'));
  return { page, films };
}

const stateOf = (page, id) =>
  page.evaluate((project) => {
    const scene = document.querySelector(`#p-${project} .project-card-computer`);
    const film = scene.querySelector('video');
    return film && { paused: film.paused, time: film.currentTime, ended: film.ended, muted: film.muted };
  }, id);

describe('as aberturas dos projetos', needsBrowser, () => {
  const first = projects.find(({ card }) => card.size === 'large');

  test('nada se descarrega antes de alguém descer, e passam uma vez, sem som, quando se vêem', async (t) => {
    const { page, films } = await openListening(t, COMPUTER);
    await opened(page);
    assert.deepEqual(films, []);
    await page.evaluate(() => scrollTo({ top: 120, behavior: 'instant' }));
    // Ready before anyone sees its place: only then does it play.
    await page.locator(`#p-${first.id} .project-card-computer.is-ready`).waitFor();
    assert.ok(films.includes(`/media/${first.id}/opening.mp4`), films.join(', '));
    await scrollTo(page, `#p-${first.id}`);
    await page.waitForFunction((id) => document.querySelector(`#p-${id} video`)?.currentTime > 0.3, first.id);
    assert.ok((await stateOf(page, first.id)).muted);
    await page.waitForFunction((id) => document.querySelector(`#p-${id} video`)?.ended ?? true, first.id);
    assert.deepEqual(page.problems, []);
  });

  test('no telemóvel só os vídeos pequenos dos projetos grandes', async (t) => {
    const { page, films } = await openListening(t, PHONE);
    await opened(page);
    await readThrough(page);
    const large = projects
      .filter(({ card }) => card.size === 'large')
      .map(({ id }) => `/media/${id}/opening-m.mp4`);
    await until(() => new Set(films).size >= large.length);
    assert.deepEqual([...new Set(films)].sort(), large.sort());
  });

  test('com menos movimento, ou a poupar dados, fica só a imagem', async (t) => {
    const saving = () => Object.defineProperty(navigator, 'connection', { value: { saveData: true } });
    for (const options of [
      { ...PHONE, reducedMotion: 'reduce' },
      { ...PHONE, script: saving },
    ]) {
      const { page, films } = await openListening(t, options);
      await opened(page);
      await readThrough(page);
      assert.deepEqual(films, []);
    }
  });

  test('um vídeo que chega tarde não troca a imagem que já se viu', async (t) => {
    const page = await site.open(t, '404.html', COMPUTER);
    await page.route('**/*.mp4', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await route.continue().catch(() => {});
    });
    await page.goto(site.address('index.html'));
    await opened(page);
    await scrollTo(page, `#p-${first.id}`);
    await page.waitForTimeout(3600);
    assert.equal(await stateOf(page, first.id), null);
  });
});

describe('a página inicial', needsBrowser, () => {
  test('sem scripts tem tudo: os projetos, as imagens e as ligações', async (t) => {
    const page = await site.open(t, 'index.html', { ...COMPUTER, javaScriptEnabled: false });
    for (const { id } of projects) {
      assert.ok(await page.locator(`#p-${id} h3 a`).isVisible(), id);
      assert.ok(await page.locator(`#p-${id} .project-card-computer img`).isVisible(), id);
    }
  });

  test('a imagem de um projeto também o abre', async (t) => {
    const page = await site.open(t, 'index.html', { ...COMPUTER, reducedMotion: 'reduce' });
    const [{ id }] = projects;
    await scrollTo(page, `#p-${id}`);
    const { x, y } = await page.locator(`#p-${id} .project-card-computer`).boundingBox();
    await page.mouse.click(x + 60, y + 60);
    await page.waitForURL(`**/projeto-${id}.html`);
  });

  test('com menos movimento a página aparece logo, inteira', async (t) => {
    const page = await site.open(t, 'index.html', { ...PHONE, reducedMotion: 'reduce' });
    assert.ok(await page.evaluate(() => !document.documentElement.matches('.is-loading, .waits-reveal')));
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('main h1, main h2, main h3, main p')]
        .filter((element) => element.checkVisibility())
        .filter((element) => Number(getComputedStyle(element).opacity) < 1)
        .map((element) => element.textContent.trim().slice(0, 30)),
    );
    assert.deepEqual(hidden, []);
  });

  test('a abertura só passa na primeira página de uma visita', async (t) => {
    const page = await site.open(t, 'index.html', COMPUTER);
    await opened(page);
    await page.reload();
    assert.ok(await page.evaluate(() => !document.documentElement.matches('.is-loading')));
  });
});
