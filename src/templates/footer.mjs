import { contacts } from '../content/contacts.mjs';
import { footer as words } from '../content/interface.mjs';
import { projects } from '../content/projects/index.mjs';
import { site } from '../content/site.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, href, label, newTab, pt } from './language.mjs';
import { isHere, pageLink, projectAddress } from './navigation.mjs';

const PAGES = ['home', 'services', 'career', 'stack', 'contact'];

const pageEntry = (entry, page) =>
  html`<a href="${entry.address}"${isHere(entry, page)} ${en(entry.name)}>${pt(entry.name)}</a>`;

const projectEntry = (project, page) => {
  const address = projectAddress(project);
  return html`<a href="${address}"${isHere({ address }, page)}>${project.name}</a>`;
};

const outside = (name, address, id) =>
  html`<a${id && html` id="${id}"`} href="${address}" ${newTab}>${name}${icon('arrow-up-right')}</a>`;

/** The map of the site: the pages, the projects and the links, and a last line with the way back up. */
export const footer = (page) => html`
<footer class="site-footer" id="site-footer">
  <div class="container">
    <div class="footer-about"><p class="footer-name">${site.name}</p><p ${en(site.role)}>${pt(site.role)}</p></div>
    <nav ${label(words.pages)}>
      <p class="footer-heading" ${en(words.pages)}>${pt(words.pages)}</p>
      ${PAGES.map((id) => pageEntry(pageLink(id), page))}
    </nav>
    <nav ${label(words.projects)}>
      <p class="footer-heading" ${en(words.projects)}>${pt(words.projects)}</p>
      ${projects.map((project) => projectEntry(project, page))}
    </nav>
    <div class="footer-links">
      <p class="footer-heading" ${en(words.links)}>${pt(words.links)}</p>
      <a id="footer-resume" ${href(site.resume.file)} ${newTab} download><span ${en(site.resume.label)}>${pt(site.resume.label)}</span>${icon('arrow-up-right')}</a>
      ${outside('LinkedIn', contacts.linkedin, 'footer-linkedin')}
      ${outside('GitHub', contacts.github, 'footer-github')}
      ${outside('WhatsApp', contacts.whatsapp)}
    </div>
    <div class="footer-base">
      <span>© ${site.year} ${site.name}</span>
      <button class="footer-action footer-shortcuts" id="footer-shortcuts" type="button"><span ${en(words.shortcuts)}>${pt(words.shortcuts)}</span> · <span class="shortcut-keys">Ctrl K</span></button>
      <a class="footer-action" href="#inicio"><span ${en(words.top)}>${pt(words.top)}</span>${icon('arrow-up')}</a>
    </div>
  </div>
</footer>`;
