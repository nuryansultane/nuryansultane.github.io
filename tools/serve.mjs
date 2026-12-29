/*
 * The site on this computer, as GitHub Pages serves it: `npm start` opens it at http://127.0.0.1:8080 (or at the port in PORT).
 * It answers only to this computer, only to reading, and only with the files that GitHub Pages also publishes.
 */
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

/** What is at the top of the site; everything else in the repository stays in the repository (_config.yml). */
const PUBLISHED = /^(?:assets|media|[^/]+\.(?:html|pdf|png|txt|xml))(?:\/|$)/;

const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

/** The file of an address, or nothing: `..` has already been worked out by URL, and nothing outside the site is served. */
function fileOf(address) {
  const { pathname } = new URL(address, 'http://127.0.0.1');
  const path = decodeURIComponent(pathname).slice(1) || 'index.html';
  const file = join(root, path);
  return PUBLISHED.test(path) && file.startsWith(root) && !path.split(sep).includes('..') ? file : null;
}

/** A film is asked for in parts: "bytes=100-" or "bytes=100-199". A part that makes no sense gets the whole file. */
function rangeOf(header, size) {
  const [, first, last] = /^bytes=(\d+)-(\d*)$/.exec(header ?? '') ?? [];
  const start = Number(first);
  const end = Math.min(last ? Number(last) : size - 1, size - 1);
  return first && start <= end ? { start, end } : null;
}

async function answer(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const file = fileOf(request.url);
  const info = file && (await stat(file).catch(() => null));
  if (!info?.isFile()) {
    response.writeHead(404, { 'Content-Type': TYPES['.html'] });
    response.end(await readFile(join(root, '404.html')));
    return;
  }
  const headers = { 'Accept-Ranges': 'bytes', 'Content-Type': TYPES[extname(file)] };
  const range = rangeOf(request.headers.range, info.size);
  if (range) {
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${info.size}`;
    headers['Content-Length'] = range.end - range.start + 1;
  } else {
    headers['Content-Length'] = info.size;
  }
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === 'HEAD') response.end();
  else createReadStream(file, range ?? {}).pipe(response);
}

/** Starts the server; with port 0 it takes a free one. Gives back its address and how to stop it. */
export function serve(port = 0) {
  const server = createServer((request, response) => {
    answer(request, response).catch(() => response.writeHead(400).end());
  });
  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(port, '127.0.0.1', () =>
      resolve({
        address: `http://127.0.0.1:${server.address().port}/`,
        stop: () => {
          server.closeAllConnections();
          return new Promise((stopped) => server.close(stopped));
        },
      }),
    );
  });
}

const isTheCommand = process.argv[1] === fileURLToPath(import.meta.url);
if (isTheCommand) {
  const { address } = await serve(Number(process.env.PORT ?? 8080));
  console.log(`O site está em ${address} (Ctrl C para parar).`);
}
