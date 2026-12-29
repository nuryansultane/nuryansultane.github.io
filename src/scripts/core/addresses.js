import { byId } from './dom.js';

const TOP = 'inicio';

/** "/" and "/index.html" are the same page. */
const page = ({ protocol, host, pathname }) => `${protocol}//${host}${pathname.replace(/index\.html$/, '')}`;

/** The part of this page an address leads to; nothing when it is on another page. */
export function targetOnThisPage(address) {
  const url = new URL(address, location.href);
  return page(url) === page(location) ? byId(url.hash.slice(1) || TOP) : null;
}
