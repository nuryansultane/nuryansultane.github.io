import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';
import { fetchedBy, files, pages, sitePages, valuesOf } from '../support/pages.mjs';
import { filesIn, read, root } from '../support/source.mjs';

const isPublished = (address) => {
  const path = decodeURIComponent(address.replace(/[?#].*$/, '').replace(/^\//, '')) || 'index.html';
  return files.has(path) || existsSync(new URL(path, root));
};

const isElsewhere = (address) => /^(?:https?:|mailto:|tel:)/.test(address);

describe('cada página', () => {
  for (const page of pages) {
    const { file, elements } = page;
    const ids = valuesOf(page, 'id');
    const named = (name) => elements.filter((element) => element.name === name);

    test(`${file}: um título, um h1 e a língua`, () => {
      assert.equal(named('title').length, 1);
      assert.equal(named('h1').length, 1);
      assert.equal(named('html')[0].attributes.lang, 'pt');
    });

    test(`${file}: nenhum id repetido, e cada um que é chamado existe`, () => {
      assert.deepEqual(ids, [...new Set(ids)]);
      const called = ['aria-controls', 'aria-labelledby', 'for', 'data-press', 'data-copy-from'].flatMap(
        (name) => valuesOf(page, name),
      );
      assert.deepEqual(
        called.filter((id) => !ids.includes(id)),
        [],
      );
    });

    test(`${file}: cada ícone está desenhado na página`, () => {
      const symbols = named('symbol').map(({ attributes }) => `#${attributes.id}`);
      const used = named('use').map(({ attributes }) => attributes.href);
      assert.deepEqual([...new Set(used)].sort(), [...new Set(symbols)].sort());
    });

    test(`${file}: cada ficheiro de que precisa existe`, () => {
      assert.deepEqual(
        fetchedBy(page).filter((address) => !isPublished(address)),
        [],
      );
    });

    test(`${file}: cada ligação leva a uma página e a um sítio que existem`, () => {
      const addresses = [
        ...named('a').map(({ attributes }) => attributes.href),
        ...valuesOf(page, 'data-go'),
      ];
      const broken = addresses.filter((address) => {
        if (isElsewhere(address)) return false;
        const [path, id] = address.split('#');
        if (!isPublished(path || file)) return true;
        if (!id || id === 'video') return false;
        const target = path ? pages.find((one) => one.file === path.replace(/^\//, '')) : page;
        return !valuesOf(target, 'id').includes(id);
      });
      assert.deepEqual(broken, []);
    });

    test(`${file}: cada imagem diz o que mostra, ou que é só decoração, e o seu tamanho`, () => {
      const images = named('img').map(({ attributes }) => attributes);
      assert.ok(images.every(({ alt }) => alt !== undefined));
      const withoutSize = images.filter(({ width, height }) => !width || !height).map(({ src }) => src);
      // The screen of a tour takes the size of its frame.
      assert.ok(withoutSize.length <= 1, withoutSize.join(', '));
    });
  }
});

const contentOf = ({ elements }, name) =>
  elements.find(({ attributes: a }) => a.name === name || a.property === name)?.attributes.content;

test('a passagem suave entre páginas é pedida antes de o estilo chegar', () => {
  for (const { file } of sitePages) {
    const text = files.get(file);
    const asked = text.indexOf('@view-transition');
    assert.ok(asked > 0 && asked < text.indexOf('rel="stylesheet"'), file);
  }
});

describe('as imagens e os vídeos', () => {
  test('estão todos à vista em alguma página: nenhum ficheiro a mais', async () => {
    const shown = new Set([
      ...pages.flatMap(fetchedBy),
      ...sitePages.map((page) => new URL(contentOf(page, 'og:image')).pathname.slice(1)),
    ]);
    const hidden = (await filesIn('media')).filter((file) => !shown.has(file));
    assert.deepEqual(hidden, []);
  });

  test('os vídeos têm todos a sua imagem de entrada', () => {
    const videos = pages.flatMap((page) => valuesOf(page, 'data-video'));
    const posters = pages.flatMap((page) => valuesOf(page, 'data-poster'));
    assert.deepEqual(
      posters,
      videos.map((video) => video.replace('.mp4', '-poster.jpg')),
    );
  });
});

describe('os motores de busca e quem partilha', () => {
  test('cada página tem uma descrição só sua, com o tamanho de um resultado', () => {
    const descriptions = sitePages.map((page) => contentOf(page, 'description'));
    assert.equal(new Set(descriptions).size, sitePages.length);
    descriptions.forEach((text) =>
      assert.ok(text.length >= 60 && text.length <= 170, `${text.length}: ${text}`),
    );
  });

  test('cada página diz a sua morada e a sua imagem', () => {
    for (const page of sitePages) {
      const canonical = page.elements.find(({ attributes }) => attributes.rel === 'canonical').attributes
        .href;
      const image = contentOf(page, 'og:image');
      assert.equal(canonical, contentOf(page, 'og:url'));
      assert.ok(canonical.endsWith(page.file === 'index.html' ? '/' : `/${page.file}`), canonical);
      assert.ok(isPublished(new URL(image).pathname), image);
    }
  });

  test('o mapa do site tem todas as páginas, e o robots.txt leva a ele', async () => {
    const listed = [...files.get('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, address]) => address,
    );
    assert.deepEqual(
      listed,
      sitePages.map((page) => contentOf(page, 'og:url')),
    );
    assert.match(await read('robots.txt'), new RegExp(`^Sitemap: ${listed[0]}sitemap\\.xml$`, 'm'));
  });

  test('a página de erro fica fora dos motores de busca', () => {
    const [page] = pages.filter(({ file }) => file === '404.html');
    assert.equal(contentOf(page, 'robots'), 'noindex');
  });
});
