import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { projects } from '../../src/content/projects/index.mjs';
import { parseRichText } from '../../src/shared/rich-text.mjs';
import { filesIn } from '../support/source.mjs';

const modules = await Promise.all(
  (await filesIn('src/content')).map(async (file) => [file, await import(`../../${file}`)]),
);

/** Every pair of texts of the content, with where it is. */
function* pairsIn(value, path) {
  if (value === null || typeof value !== 'object') return;
  if ('pt' in value || 'en' in value) {
    yield [path, value];
    return;
  }
  for (const [key, inside] of Object.entries(value)) yield* pairsIn(inside, `${path}.${key}`);
}

const pairs = modules.flatMap(([file, content]) => [...pairsIn({ ...content }, file)]);

describe('os textos', () => {
  test('estão todos nas duas línguas', () => {
    assert.ok(pairs.length > 200, `${pairs.length} textos`);
    const half = pairs
      .filter(([, { pt, en }]) => typeof pt !== typeof en || !pt || !en)
      .map(([path]) => path);
    assert.deepEqual(half, []);
  });

  test('não têm espaços a mais nem a menos', () => {
    const loose = pairs
      .flatMap(([path, { pt, en }]) => [pt, en].map((text) => [path, text]))
      .filter(
        ([, text]) => typeof text === 'string' && (text !== text.trim() || / {2}|\s[,.;:!?]/.test(text)),
      )
      .map(([path]) => path);
    assert.deepEqual(loose, []);
  });

  test('o negrito e as ligações ficam todos resolvidos: nenhuma marca chega à página', () => {
    const raw = pairs
      .flatMap(([path, { pt, en }]) => [pt, en].map((text) => [path, text]))
      .filter(([, text]) => typeof text === 'string')
      .filter(([, text]) => parseRichText(text).some((part) => /\*\*|\]\(/.test(part.text)))
      .map(([path]) => path);
    assert.deepEqual(raw, []);
  });

  test('o negrito e as ligações são os mesmos nas duas línguas', () => {
    const marks = (text) =>
      parseRichText(text)
        .filter(({ type }) => type !== 'text')
        .map(({ type, address }) => address ?? type)
        .sort();
    for (const [path, { pt, en }] of pairs) {
      if (typeof pt === 'string') assert.deepEqual(marks(en), marks(pt), path);
    }
  });
});

describe('os projetos', () => {
  test('têm cada um o seu nome curto, que está nos endereços', () => {
    const ids = projects.map(({ id }) => id);
    assert.equal(new Set(ids).size, projects.length);
    ids.forEach((id) => assert.match(id, /^[a-z]+$/));
  });

  test('têm todos uma história completa: passos, números, vídeos e três ecrãs no telemóvel', () => {
    for (const project of projects) {
      assert.ok(project.steps.length >= 5, project.id);
      assert.ok(project.numbers.length >= 3, project.id);
      assert.ok(project.videos.length >= 1, project.id);
      assert.equal(project.phone.screens.length, 3, project.id);
    }
  });
});
