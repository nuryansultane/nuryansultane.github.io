import { contacts } from '../content/contacts.mjs';
import { site } from '../content/site.mjs';
import { html, trusted } from './html.mjs';
import { en, pt } from './language.mjs';

/** Data for search engines. It is not code, but a `<` would still end the element. */
const structuredData = (data) =>
  html`<script type="application/ld+json">${trusted(JSON.stringify(data).replaceAll('<', '\\u003c'))}</script>`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.jobTitle,
  description: site.description,
  url: site.address,
  image: site.address + site.image.file,
  email: `mailto:${contacts.email}`,
  telephone: contacts.phone.dial,
  address: { '@type': 'PostalAddress', addressCountry: site.country },
  sameAs: [contacts.github, contacts.linkedin],
  knowsAbout: site.knowsAbout,
};

/** How a link to the page looks when it is shared. */
const shareCard = ({
  title,
  description,
  shareDescription = description,
  image = site.image,
  address,
}) => html`
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_PT">
<meta property="og:url" content="${address}">
<meta property="og:title" content="${pt(title)}">
<meta property="og:description" content="${shareDescription}">
<meta property="og:image" content="${site.address}${image.file}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${image.alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${site.address}${image.file}">`;

/**
 * From one page to the next, a fade (motion.css says how long). The browser needs to know of it before the style arrives: on a
 * first visit it would sometimes give the fade up, with an error in the console.
 */
const pageFade = trusted(
  '@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }',
);

export const pageAddress = (file) => site.address + (file === 'index.html' ? '' : file);

/**
 * `assets.head` is the script that applies the theme and the language chosen before, ahead of the first paint; `assets.version`
 * changes with the files, so a new page never runs with the style or the scripts of the one before it.
 */
export const head = (page, assets) => html`
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title ${en(page.title)}>${pt(page.title)}</title>
<meta name="description" content="${page.description}">
<meta name="author" content="${site.name}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="canonical" href="${pageAddress(page.file)}">
<meta name="theme-color" content="#08090b" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#f1f2f6" media="(prefers-color-scheme: light)">
${shareCard({ ...page, address: pageAddress(page.file) })}
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
${page.preload}
${page.file === 'index.html' && structuredData(person)}
<script>${trusted(assets.head)}</script>
<style>${pageFade}</style>
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/ibm-plex-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v=${assets.version}">`;
