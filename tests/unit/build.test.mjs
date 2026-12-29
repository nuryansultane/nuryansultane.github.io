import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { siteFiles } from '../../tools/site-files.mjs';
import { files } from '../support/pages.mjs';
import { read, root } from '../support/source.mjs';

test('o que está no repositório é o que a construção faz', async () => {
  const old = [];
  for (const [file, content] of files) {
    const current = await readFile(new URL(file, root));
    if (!current.equals(Buffer.from(content))) old.push(file);
  }
  assert.deepEqual(old, [], 'Correr "npm run build".');
});

test('construir duas vezes dá o mesmo', async () => {
  const again = await siteFiles();
  const different = [...files].filter(
    ([file, content]) => !Buffer.from(content).equals(Buffer.from(again.get(file))),
  );
  assert.deepEqual(
    different.map(([file]) => file),
    [],
  );
});

test('as versões dos pacotes são exactas e cada um tem a sua verificação', async () => {
  const { devDependencies, dependencies = {} } = JSON.parse(await read('package.json'));
  assert.deepEqual(dependencies, {});
  Object.values(devDependencies).forEach((version) => assert.match(version, /^\d+\.\d+\.\d+$/));
  const { packages } = JSON.parse(await read('package-lock.json'));
  const unverified = Object.entries(packages)
    .filter(
      ([path, { integrity, resolved }]) =>
        path && !(integrity && resolved.startsWith('https://registry.npmjs.org/')),
    )
    .map(([path]) => path);
  assert.deepEqual(unverified, []);
});
