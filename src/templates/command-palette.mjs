import { palette as words } from '../content/interface.mjs';
import { projects } from '../content/projects/index.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, placeholder, pt } from './language.mjs';
import { pageLink, projectAddress } from './navigation.mjs';

const { groups, commands } = words;

/**
 * A command goes to an address of the site (`go`) or presses a button or a link that every page has (`press`, by its id).
 * The script only filters, moves and opens what is written here.
 */
const goTo = (id, text) => {
  const { icon: symbol, address } = pageLink(id);
  return { text, symbol, go: address };
};

const list = [
  {
    group: groups.pages,
    commands: [
      goTo('home', pageLink('home').name),
      goTo('projects', commands.projects),
      goTo('services', commands.services),
      goTo('stack', commands.stack),
      goTo('career', commands.career),
      goTo('contact', commands.contact),
    ],
  },
  {
    group: groups.projects,
    commands: [
      ...projects.map((project, index) => ({
        text: project.name,
        number: String(index + 1).padStart(2, '0'),
        go: projectAddress(project),
      })),
      ...projects.map((project) => ({
        text: project.watch,
        symbol: 'play',
        go: `${projectAddress(project)}#video`,
      })),
    ],
  },
  {
    group: groups.contact,
    commands: [
      { text: commands.copyEmail, symbol: 'copy', press: 'contact-email' },
      { text: commands.openWhatsapp, symbol: 'whatsapp', press: 'contact-whatsapp' },
      { text: commands.openLinkedin, symbol: 'linkedin', press: 'footer-linkedin' },
      { text: commands.openGithub, symbol: 'github', press: 'footer-github' },
      { text: commands.openResume, symbol: 'file', press: 'footer-resume' },
    ],
  },
  {
    group: groups.preferences,
    commands: [
      { text: commands.darkMode, symbol: 'moon', press: 'theme-button', theme: 'dark' },
      { text: commands.lightMode, symbol: 'sun', press: 'theme-button', theme: 'light' },
      { text: commands.otherLanguage, symbol: 'globe', press: 'language-button' },
    ],
  },
];

const command = ({ text, symbol, number, go, press, theme }, page) => html`
<li class="palette-command" role="option" aria-selected="false"${go && html` data-go="${go}"`}${press && html` data-press="${press}"`}${theme && html` data-theme-choice="${theme}"`}${go === page.file && html` aria-current="page"`}>
  <span class="palette-icon${number && ' palette-number'}">${number ?? icon(symbol)}</span>
  <span class="palette-label" ${en(text)}>${pt(text)}</span>
  ${go === page.file && html`<span class="palette-here" ${en(words.here)}>${pt(words.here)}</span>`}
  <kbd class="palette-enter">${icon('enter')}</kbd>
</li>`;

const key = (content, text) => html`<span>${content}<span ${en(text)}>${pt(text)}</span></span>`;

/** Ctrl K, or ⌘K: everything the site can do, by name. */
export const commandPalette = (page) => html`
<dialog class="command-palette" id="command-palette" ${label(words.title)}>
  <div class="palette-search">${icon('search')}<input id="palette-input" type="text" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="palette-list" autocomplete="off" spellcheck="false" ${placeholder(words.placeholder)} ${label(words.search)}></div>
  <ul class="palette-list" id="palette-list" role="listbox" tabindex="-1" autofocus data-lenis-prevent ${label(words.title)}>
    ${list.map(
      ({
        group,
        commands: entries,
      }) => html`<li class="palette-group" role="presentation" ${en(group)}>${pt(group)}</li>
${entries.map((entry) => command(entry, page))}`,
    )}
  </ul>
  <p class="palette-empty" id="palette-empty" hidden ${en(words.empty)}>${pt(words.empty)}</p>
  <div class="palette-foot">
    ${key(html`<kbd>${icon('arrow-up')}</kbd><kbd>${icon('arrow-down')}</kbd>`, words.keys.move)}
    ${key(html`<kbd>Enter</kbd>`, words.keys.open)}
    ${key(html`<kbd>Esc</kbd>`, words.keys.close)}
  </div>
</dialog>`;
