import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { filesIn, importsOf, read } from '../support/source.mjs';

/**
 * Who may know whom. The content knows nobody; the templates give it a shape; the pages put the templates together; the build
 * writes the pages. On the other side, the scripts of the page only share with them the pure functions and a few messages.
 */
const LAYERS = [
  { layer: 'src/content/', knows: ['src/content/'] },
  { layer: 'src/shared/', knows: ['src/shared/'] },
  { layer: 'src/templates/', knows: ['src/templates/', 'src/content/', 'src/shared/'] },
  { layer: 'src/pages/', knows: ['src/pages/', 'src/templates/', 'src/content/'] },
  // The résumé and the pictures of the shared links: the same content and drawings, in something that is not a page.
  { layer: 'src/print/', knows: ['src/print/', 'src/templates/', 'src/content/'] },
  { layer: 'src/scripts/core/', knows: ['src/scripts/core/', 'src/shared/'] },
  {
    layer: 'src/scripts/motion/',
    knows: ['src/scripts/motion/', 'src/scripts/core/', 'src/shared/', 'src/content/messages.mjs'],
  },
  {
    layer: 'src/scripts/components/',
    knows: ['src/scripts/components/', 'src/scripts/core/', 'src/shared/', 'src/content/messages.mjs'],
  },
  // The two small ones that go inside the page only have the ground to stand on.
  { layer: 'src/scripts/head.js', knows: ['src/scripts/core/'] },
  { layer: 'src/scripts/intro.js', knows: ['src/scripts/core/'] },
  {
    layer: 'src/scripts/main.js',
    knows: ['src/scripts/core/', 'src/scripts/components/', 'src/scripts/motion/'],
  },
  { layer: 'tools/', knows: ['tools/', 'src/pages/', 'src/print/', 'src/templates/', 'src/content/'] },
];

const modules = [...(await filesIn('src')), ...(await filesIn('tools'))].filter((file) =>
  /\.m?js$/.test(file),
);
const imports = new Map(await Promise.all(modules.map(async (file) => [file, await importsOf(file)])));

const startsWithOneOf = (path, starts) => starts.some((start) => path.startsWith(start));

describe('as camadas', () => {
  test('cada módulo está numa camada, e só numa', () => {
    const lost = modules.filter((file) => LAYERS.filter(({ layer }) => file.startsWith(layer)).length !== 1);
    assert.deepEqual(lost, []);
  });

  for (const { layer, knows } of LAYERS) {
    test(`${layer} só conhece ${knows.join(', ')}`, () => {
      const strangers = modules
        .filter((file) => file.startsWith(layer))
        .flatMap((file) =>
          imports
            .get(file)
            .filter((path) => !startsWithOneOf(path, knows))
            .map((path) => `${file} → ${path}`),
        );
      assert.deepEqual(strangers, []);
    });
  }

  test('nenhum módulo se importa a si próprio pelo caminho', () => {
    const walk = (file, path) => {
      if (path.includes(file)) return [[...path.slice(path.indexOf(file)), file].join(' → ')];
      return imports.get(file).flatMap((next) => walk(next, [...path, file]));
    };
    assert.deepEqual([...new Set(modules.flatMap((file) => walk(file, [])))], []);
  });

  test('cada módulo tem quem o use, ou é um comando do package.json', async () => {
    const used = new Set([...imports.values()].flat());
    const entries = ['src/scripts/head.js', 'src/scripts/intro.js', 'src/scripts/main.js'];
    const commands = Object.values(JSON.parse(await read('package.json')).scripts)
      .map((script) => /^node (tools\/\S+)/.exec(script)?.[1])
      .filter(Boolean);
    const unused = modules.filter((file) => !used.has(file) && ![...entries, ...commands].includes(file));
    assert.deepEqual(unused, []);
  });

  test('os módulos puros não conhecem o navegador nem o Node', async () => {
    const pure = (await filesIn('src/shared')).concat(await filesIn('src/content'));
    const sources = await Promise.all(pure.map(async (file) => [file, await read(file)]));
    const impure = /\b(?:document|window|localStorage|process|require)\b\s*[.([]|from 'node:/;
    assert.deepEqual(
      sources.filter(([, source]) => impure.test(source)).map(([file]) => file),
      [],
    );
  });
});

describe('os estilos', () => {
  test('cada parte está na folha do site, uma vez', async () => {
    const [sheet, all] = await Promise.all([read('src/styles/site.css'), filesIn('src/styles')]);
    const imported = [...sheet.matchAll(/@import '\.\/([^']+)'/g)].map(([, file]) => `src/styles/${file}`);
    assert.deepEqual(imported, [...new Set(imported)]);
    // The error page has a small sheet of its own.
    const parts = all.filter((file) => !['src/styles/site.css', 'src/styles/not-found.css'].includes(file));
    assert.deepEqual([...imported].sort(), parts);
  });

  test('as cores estão todas em tokens.css; fora dele só há preto, branco e transparências', async () => {
    const parts = (await filesIn('src/styles')).filter((file) => !/tokens|not-found/.test(file));
    const colours = await Promise.all(
      parts.map(async (file) => [
        file,
        [...(await read(file)).matchAll(/#[0-9a-f]{3,8}\b/gi)].map(([hex]) => hex),
      ]),
    );
    assert.deepEqual(
      colours.filter(([, found]) => found.length > 0),
      [],
    );
  });
});
