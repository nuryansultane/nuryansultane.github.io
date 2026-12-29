import { footer } from '../content/interface.mjs';
import { notFound } from '../content/not-found.mjs';
import { html, trusted } from '../templates/html.mjs';
import { label, pt } from '../templates/language.mjs';
import { pageLink } from '../templates/navigation.mjs';

const WAYS_OUT = ['projects', 'services', 'career', 'contact'];

/**
 * GitHub Pages answers with this page at any address, at any depth, so its links start at the root and its style goes inside:
 * it needs no other file. It has its own small layout for the same reason.
 */
export const notFoundPage = {
  file: '404.html',
  render: (assets) => html`<!doctype html>
<html lang="pt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${notFound.title}</title>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<style>${trusted(assets.notFoundStyle)}</style>
</head>
<body>
<main>
  <b>4<span>0</span>4</b>
  <h1>${notFound.heading}</h1>
  <p>${notFound.text}</p>
  <a href="/">${notFound.back}</a>
  <nav ${label(footer.pages)}>
    ${WAYS_OUT.map(pageLink).map(({ address, name }) => html`<a href="/${address}">${pt(name)}</a>`)}
  </nav>
</main>
</body>
</html>
`,
};
