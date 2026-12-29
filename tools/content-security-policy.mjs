import { policyHash } from './hash.mjs';

/**
 * The content security policy of a page, written into the page itself because GitHub Pages does not let a site send headers.
 *
 * Nothing is allowed that the site does not use: every file comes from the site, the only code inside a page is the one the
 * build put there (each piece by its hash), and no text can become markup or code (Trusted Types with no policy at all). What
 * a page cannot say about itself, such as who may put it in a frame, stays out: that only works in a header.
 */
const INLINE = {
  // JSON-LD is data, not code: a browser never runs it, so it needs no hash.
  script: /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g,
  style: /<style[^>]*>([\s\S]*?)<\/style>/g,
};

const hashesOf = (html, kind) => [...html.matchAll(INLINE[kind])].map(([, source]) => policyHash(source));

const OWN_FILES = "'self'";
const NOTHING = "'none'";

export function contentSecurityPolicy(html) {
  const directives = {
    'default-src': [NOTHING],
    'script-src': [OWN_FILES, ...hashesOf(html, 'script')],
    'style-src': [OWN_FILES, ...hashesOf(html, 'style')],
    'img-src': [OWN_FILES],
    'font-src': [OWN_FILES],
    'media-src': [OWN_FILES],
    // The site asks for nothing by itself: this is for the tools that measure it, which read robots.txt from inside the page.
    'connect-src': [OWN_FILES],
    'base-uri': [NOTHING],
    'form-action': [NOTHING],
    'require-trusted-types-for': ["'script'"],
    'trusted-types': [NOTHING],
  };
  return Object.entries(directives)
    .map(([name, sources]) => `${name} ${sources.join(' ')}`)
    .join('; ');
}

const CHARSET = '<meta charset="utf-8">';

/** The page with its policy, as early as it can be: a policy only holds for what comes after it. */
export function withContentSecurityPolicy(html) {
  if (!html.includes(CHARSET)) throw new Error('A page has no place for its content security policy');
  const policy = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(html)}">`;
  return html.replace(CHARSET, () => `${CHARSET}\n${policy}`);
}
