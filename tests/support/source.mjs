import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const root = new URL('../../', import.meta.url);

/** The files of a folder of the repository, at any depth, by their path from the root. */
export async function filesIn(folder) {
  const entries = await readdir(new URL(`${folder}/`, root), { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map(({ parentPath, name }) =>
      `${parentPath.replace(/\/?$/, '/')}${name}`.slice(fileURLToPath(root).length),
    )
    .sort();
}

export const read = (file) => readFile(new URL(file, root), 'utf8');

/** What a module imports from the repository, by path from the root. */
export async function importsOf(file) {
  const source = await read(file);
  return [...source.matchAll(/^(?:import|export)\b[^;]*?from '(\.[^']+)';|^import '(\.[^']+)';/gm)].map(
    ([, named, whole]) => new URL(named ?? whole, new URL(file, root)).pathname.slice(root.pathname.length),
  );
}
