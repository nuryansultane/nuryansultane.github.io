/*
 * Makes the site: `npm run build` writes the pages, the style and the scripts from src/ to where GitHub Pages serves them, and
 * `npm run check` only says whether what is there is up to date.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteFiles } from './site-files.mjs';

const root = new URL('../', import.meta.url);
const onlyCheck = process.argv.includes('--check');

const pathOf = (file) => fileURLToPath(new URL(file, root));

const isUpToDate = async ([file, content]) => {
  const current = await readFile(pathOf(file)).catch(() => null);
  return current !== null && current.equals(Buffer.from(content));
};

const write = async ([file, content]) => {
  await mkdir(dirname(pathOf(file)), { recursive: true });
  await writeFile(pathOf(file), content);
};

const files = [...(await siteFiles())];
const upToDate = await Promise.all(files.map(isUpToDate));
const old = files.filter((_, index) => !upToDate[index]);
const names = old.map(([file]) => file).join(', ');

if (old.length === 0) {
  console.log(`Tudo em dia (${files.length} ficheiros).`);
} else if (onlyCheck) {
  console.error(`Por construir: ${names}. Correr "npm run build".`);
  process.exitCode = 1;
} else {
  await Promise.all(old.map(write));
  console.log(`Escritos ${old.length} de ${files.length} ficheiros: ${names}`);
}
