import { header as words, navigation } from '../content/interface.mjs';
import { site } from '../content/site.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';
import { isHere, pageLink } from './navigation.mjs';
import { projectsPanel } from './projects-panel.mjs';

/**
 * `lights` is what the script lights the link up for (scripts/components/header.js): a page or, on it, one of its sections. The
 * word is there twice because the second copy rolls up into its place under the pointer.
 */
const rollingLink = (id, page, lights) => {
  const entry = pageLink(id);
  const { name, address } = entry;
  return html`
<a class="rolling-link" href="${address}" data-page="${lights.page}"${lights.section && html` data-section="${lights.section}"`}${isHere(entry, page)}><span ${en(name)}>${pt(name)}</span><span aria-hidden="true" ${en(name)}>${pt(name)}</span></a>`;
};

/** With a mouse, the first button opens the commands; on a phone, the second one opens the pages (the style shows one of them). */
const tools = html`
<div class="header-tools">
  <button class="tool-button shortcut-button" id="command-button" type="button"><span class="visually-hidden" ${en(words.openCommands)}>${pt(words.openCommands)}</span> <span class="shortcut-keys">Ctrl K</span></button>
  <button class="tool-button menu-button" id="menu-button" type="button" aria-expanded="false" aria-controls="phone-menu"><span id="menu-button-text">${words.menu}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path class="menu-line-top" d="M2 5.5h12"/><path class="menu-line-bottom" d="M2 10.5h12"/></svg></button>
  <button class="tool-button" id="language-button" type="button" ${en(words.otherLanguage.code)} ${label(words.otherLanguage.label)}>${pt(words.otherLanguage.code)}</button>
  <button class="tool-button" id="theme-button" type="button" ${label(words.changeTheme)}>${icon('sun')}${icon('moon')}</button>
</div>`;

export const header = (page) => html`
<header class="site-header" id="site-header">
  <div class="container">
    <a class="brand" href="${page.file === 'index.html' ? '#inicio' : 'index.html'}">${site.initials}</a>
    <div class="header-side">
      <nav class="header-nav" ${label(words.landmark)}>
        <span class="header-projects" id="header-projects">
          ${rollingLink('projects', page, { page: 'projetos' })}
          <button class="header-projects-button" id="projects-button" type="button" aria-expanded="false" aria-controls="projects-panel" ${label(words.openProjects)}>${icon('chevron-down')}</button>
        </span>
        ${rollingLink('services', page, { page: 'servicos' })}
        ${rollingLink('stack', page, { page: 'percurso', section: 'stack' })}
        ${rollingLink('career', page, { page: 'percurso', section: 'percurso' })}
        <a class="header-contact" href="#contacto" data-page="contacto"${isHere(pageLink('contact'), page)} ${en(navigation.contact)}>${pt(navigation.contact)}</a>
        <span class="header-indicator" id="header-indicator" aria-hidden="true"></span>
      </nav>
      ${tools}
    </div>
  </div>
  ${projectsPanel(page)}
</header>`;
