import { build } from 'esbuild';
import { technologies } from '../src/content/technologies.mjs';

/** The oldest browsers the site is written for. */
const BROWSERS = ['chrome87', 'edge88', 'firefox78', 'safari14.1'];

const source = (path) => new URL(`../src/${path}`, import.meta.url).pathname;

async function bundle(entry, options) {
  const { outputFiles } = await build({
    entryPoints: [source(entry)],
    bundle: true,
    minify: true,
    write: false,
    target: BROWSERS,
    legalComments: 'none',
    logLevel: 'warning',
    ...options,
  });
  return outputFiles[0].text.trim();
}

/** A script and everything it imports, in one file that leaves nothing in the global scope. */
export const bundleScript = (entry) => bundle(entry, { format: 'iife' });

/** The colours are in the content, next to the name and the logo of each technology. */
const technologyColours = {
  name: 'technology-colours',
  setup({ onResolve, onLoad }) {
    onResolve({ filter: /^technology-colours$/ }, ({ path }) => ({ path, namespace: 'content' }));
    onLoad({ filter: /.*/, namespace: 'content' }, () => ({
      loader: 'css',
      contents: Object.entries(technologies)
        .map(([id, { colour }]) => `.technology-${id} { --technology: ${colour}; }`)
        .join('\n'),
    }));
  },
};

/** A style and everything it imports. The fonts and the grain stay files of their own, next to it. */
export const bundleStyle = (entry) =>
  bundle(entry, { external: ['fonts/*', 'grain.svg'], plugins: [technologyColours] });
