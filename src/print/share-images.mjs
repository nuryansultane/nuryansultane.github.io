import { projects } from '../content/projects/index.mjs';
import { site } from '../content/site.mjs';
import { html } from '../templates/html.mjs';
import { pt } from '../templates/language.mjs';
import { printed, shortAddress } from './document.mjs';

/** What a shared link shows, in Portuguese: the languages of the site are not known to who only reads its address. */
const shareImage = (options) =>
  printed({ name: 'share-images', language: 'pt', title: site.name, ...options });

const [firstName, lastName] = site.name.split(' ');

const home = {
  id: 'nuryan',
  quality: 90,
  page: shareImage({
    kind: 'share-home',
    content: html`
<img src="media/me-suit.webp" alt="">
<div class="words">
  <p class="role">${pt(site.role).replace(/\.$/, '')}</p>
  <h1>${firstName} <span>${lastName}</span></h1>
  <p class="address">${shortAddress(site.address)}</p>
</div>`,
  }),
};

/** The longer names go in smaller letters. */
const LONG_NAME = 7;

const project = ({ id, name, kind, share }, index) => ({
  id,
  quality: 86,
  page: shareImage({
    kind: 'share-project',
    content: html`
<div class="words">
  <p class="kind">${String(index + 1).padStart(2, '0')} · ${pt(kind)}</p>
  <h1${name.length > LONG_NAME && html` class="is-long"`}>${name}</h1>
  <p class="text">${share.text}</p>
  <p class="author">${site.name}<span>${site.jobTitle}</span></p>
</div>
<div class="window"><div class="window-bar"><i></i><i></i><i></i></div><img src="${share.screen}" alt=""></div>`,
  }),
});

/** The pictures of the shared links (1200 x 630): the home page and each project. */
export const shareImages = [home, ...projects.map(project)];
