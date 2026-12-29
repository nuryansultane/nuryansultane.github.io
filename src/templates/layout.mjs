import { header as words } from '../content/interface.mjs';
import { commandPalette } from './command-palette.mjs';
import { floatingButtons } from './floating-buttons.mjs';
import { footer } from './footer.mjs';
import { head } from './head.mjs';
import { header } from './header.mjs';
import { html, trusted } from './html.mjs';
import { sprite } from './icon.mjs';
import { en, pt } from './language.mjs';
import { phoneMenu } from './phone-menu.mjs';
import { videoViewer } from './video-viewer.mjs';

const skipLink = ({ address, text = words.skipToContent }) =>
  html`<a class="skip-link" href="${address}" ${en(text)}>${pt(text)}</a>`;

/** What every page has around its own content, in the order a keyboard goes through it. */
const body = (page, assets) => html`
${page.opening?.(assets)}
${skipLink(page.skip)}
<div class="grain" aria-hidden="true"></div>
<div class="cursor" id="cursor" aria-hidden="true"><div class="cursor-dot"></div><div class="cursor-ring"></div></div>
<div class="reading-progress" id="reading-progress" aria-hidden="true"></div>

${header(page)}

<main id="inicio"${page.file !== 'index.html' && html` class="inner-page"`}>
${page.main}
</main>

${footer(page)}

<div class="toast" id="toast" role="status" aria-live="polite"></div>
${floatingButtons}
${commandPalette(page)}
${page.hasVideos && videoViewer}
${phoneMenu(page)}`;

/** The other pages of the site are fetched as the pointer comes near their links: they open at once (Chromium, for now). */
const fetchAhead = trusted(
  JSON.stringify({
    prefetch: [
      {
        where: { and: [{ href_matches: '/*.html' }, { not: { selector_matches: '[target=_blank]' } }] },
        eagerness: 'moderate',
      },
    ],
  }),
);

/**
 * A whole page. `page` says what it is (its file, titles and content) and `assets` what the build has just made: the inline
 * scripts and the version of the style and of the scripts.
 */
export const layout = (page, assets) => {
  const content = body(page, assets);
  return html`<!doctype html>
<html lang="pt">
<head>
${head(page, assets)}
</head>
<body data-page="${page.section}">
${sprite(content)}

${content}

<script defer src="assets/vendor/gsap.min.js?v=${assets.vendorVersion}"></script>
<script defer src="assets/vendor/ScrollTrigger.min.js?v=${assets.vendorVersion}"></script>
<script defer src="assets/vendor/lenis.min.js?v=${assets.vendorVersion}"></script>
<script defer src="assets/site.js?v=${assets.version}"></script>
<script type="speculationrules">${fetchAhead}</script>
</body>
</html>
`;
};
