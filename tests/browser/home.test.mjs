import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { home } from '../../src/content/home.mjs';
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
  const { first } = home.projects;

  test('nada se descarrega antes de alguém descer, e passam uma vez, sem som, quando se vêem', async (t) => {
    const { page, films } = await openListening(t, COMPUTER);
    await opened(page);
    assert.deepEqual(films, []);
    await page.evaluate(() => scrollTo({ top: 120, behavior: 'instant' }));
    // Ready before anyone sees its place: only then does it play.
    await page.locator(`#p-${first} .project-card-computer.is-ready`).waitFor();
    assert.ok(films.includes(`/media/${first}/opening.mp4`), films.join(', '));
    await scrollTo(page, `#p-${first}`);
    await page.waitForFunction((id) => document.querySelector(`#p-${id} video`)?.currentTime > 0.3, first);
    assert.ok((await stateOf(page, first)).muted);
    await page.waitForFunction((id) => document.querySelector(`#p-${id} video`)?.ended ?? true, first);
    assert.deepEqual(page.problems, []);
  });

  test('no telemóvel só o do primeiro, e o ficheiro pequeno', async (t) => {
    const { page, films } = await openListening(t, PHONE);
    await opened(page);
    await readThrough(page);
    await until(() => films.length > 0);
    assert.deepEqual([...new Set(films)], [`/media/${first}/opening-m.mp4`]);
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
    await scrollTo(page, `#p-${first}`);
    await page.waitForTimeout(3600);
    assert.equal(await stateOf(page, first), null);
  });
});

describe('a página inicial', needsBrowser, () => {
  test('sem scripts tem tudo: os projetos, as imagens e as ligações', async (t) => {
    const page = await site.open(t, 'index.html', { ...COMPUTER, javaScriptEnabled: false });
    for (const { id } of projects) {
      assert.ok(await page.locator(`#p-${id} .project-card-name a`).isVisible(), id);
      assert.ok(await page.locator(`#p-${id} .project-card-phone img`).isVisible(), id);
    }
  });

  test('os projetos estão pela ordem dos menus, e as empresas são as que usam o nsERP', () => {
    const { first, companies, others } = home.projects;
    assert.deepEqual(
      [first, ...companies.projects, ...others.projects],
      projects.map(({ id }) => id),
    );
    const { list } = projects.find(({ id }) => id === first).companies;
    assert.deepEqual(
      list.map(({ project }) => project),
      companies.projects,
    );
  });

  for (const [name, device] of Object.entries({ computador: COMPUTER, telemóvel: PHONE })) {
    test(`${name}: a imagem de um projeto também o abre, até à borda`, async (t) => {
      const page = await site.open(t, 'index.html', { ...device, reducedMotion: 'reduce' });
      const elsewhere = await page.evaluate(() =>
        [...document.querySelectorAll('.project-card-scene')]
          .filter((scene) => scene.checkVisibility())
          .flatMap((scene) => {
            scene.scrollIntoView({ behavior: 'instant', block: 'center' });
            const { left, right, top, bottom } = scene.getBoundingClientRect();
            const middle = (top + bottom) / 2;
            const link = scene.closest('.project-card').querySelector('.project-card-name a');
            return [left + 2, (left + right) / 2, right - 2]
              .filter((x) => document.elementFromPoint(x, middle) !== link)
              .map((x) => `${link.textContent.trim()}: ${Math.round(x)}`);
          }),
      );
      assert.deepEqual(elsewhere, []);
      const scene = `#p-${projects[0].id} .project-card-scene`;
      await scrollTo(page, scene, 'center');
      const { x, y, height } = await page.locator(scene).first().boundingBox();
      await page.mouse.click(x + 2, y + height / 2);
      await page.waitForURL(`**/projeto-${projects[0].id}.html`);
    });
  }

  test('uma ligação dentro de um cartão leva à sua morada, e não ao projeto', async (t) => {
    const page = await site.open(t, 'index.html', { ...COMPUTER, reducedMotion: 'reduce' });
    const links = page.locator('.project-card-note a');
    assert.ok((await links.count()) > 0);
    for (const link of await links.all()) {
      await link.scrollIntoViewIfNeeded();
      const onTop = await link.evaluate((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return document.elementFromPoint(x + width / 2, y + height / 2) === element;
      });
      assert.ok(onTop, await link.getAttribute('href'));
    }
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
