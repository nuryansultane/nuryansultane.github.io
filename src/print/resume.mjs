import { contacts } from '../content/contacts.mjs';
import { resume } from '../content/resume.mjs';
import { site } from '../content/site.mjs';
import { technologies } from '../content/technologies.mjs';
import { html } from '../templates/html.mjs';
import { icon, logo } from '../templates/icon.mjs';
import { rich } from '../templates/language.mjs';
import { technologyName } from '../templates/technology.mjs';
import { printed, shortAddress } from './document.mjs';

/** Each contact: its icon, what is read and, if it leads somewhere, where. */
const contactLines = [
  { symbol: 'mail', text: contacts.email, address: `mailto:${contacts.email}` },
  { symbol: 'phone', text: contacts.phone.shown, address: `tel:${contacts.phone.dial}` },
  ...[
    ['github', contacts.github],
    ['linkedin', contacts.linkedin],
    ['globe', site.address],
  ].map(([symbol, address]) => ({ symbol, address, text: shortAddress(address) })),
  { symbol: 'pin', text: resume.country },
];

/** With a plain hyphen: it is what the programs that read résumés look for. */
const plain = (text) => text.replaceAll('\u2011', '-');

const technology = (id) => html`
<span class="technology technology-${id}" style="--technology: ${technologies[id].colour}">${logo(id)}${plain(technologyName(id))}</span>`;

/** The parts of the page, saying every text in one of the two languages. */
const partsIn = (say) => {
  const list = (items) => html`
<ul>
  ${items.map((item) => html`<li>${say(item)}</li>`)}
</ul>`;

  const contact = ({ symbol, text, address }) => html`
<p class="contact">${icon(symbol)}${address ? html`<a href="${address}">${say(text)}</a>` : html`<span>${say(text)}</span>`}</p>`;

  const technologyGroup = ({ name, items = [], others = [] }) => html`
<h3>${say(name)}</h3>
<p class="technologies">
  ${items.map(technology)}
  ${others.map((other) => html`<span class="technology">${say(other)}</span>`)}
</p>`;

  const entry = ({ name, where, when, about, points }) => html`
<article>
  <header>
    <h3>${say(name)}${where && html`<span> · ${say(where)}</span>`}</h3>
    ${when && html`<b>${say(when)}</b>`}
  </header>
  ${about && html`<p class="about">${rich(say(about))}</p>`}
  ${points && list(points)}
</article>`;

  const section = (title, content) => html`
<section>
  <h2>${say(title)}</h2>
  ${content}
</section>`;

  return { contact, entry, list, section, technologyGroup };
};

const side = (say, { contact, technologyGroup }) => html`
<aside>
  <img src="artwork/resume/photo.jpg" alt="${site.name}">
  <h2>${say(resume.contact)}</h2>
  ${contactLines.map(contact)}
  <h2>${say(resume.technologies.title)}</h2>
  ${resume.technologies.groups.map(technologyGroup)}
  <h2>${say(resume.languages.title)}</h2>
  ${resume.languages.list.map(({ name, level }) => html`<p class="language">${say(name)}<span>${say(level)}</span></p>`)}
  <p class="updated">${say(resume.updated)}</p>
</aside>`;

const main = (say, { entry, list, section }) => {
  const [firstName, lastName] = site.name.split(' ');
  return html`
<main>
  <h1>${firstName} <span>${lastName}</span></h1>
  <p class="role">${say(resume.role)}</p>
  <p class="tools">${resume.tools}</p>
  ${section(resume.profile.title, html`<p>${say(resume.profile.text)}</p>`)}
  ${resume.sections.map(({ title, entries }) => section(title, entries.map(entry)))}
  <div class="lists">
    ${resume.lists.map(({ title, items }) => section(title, list(items)))}
  </div>
</main>`;
};

/** The whole résumé in a language, `pt` or `en`. */
export function resumeIn(language) {
  const say = (text) => (typeof text === 'string' ? text : text[language]);
  const parts = partsIn(say);
  return {
    file: site.resume.file[language],
    page: printed({
      name: 'resume',
      language,
      title: say(resume.title),
      content: html`${side(say, parts)}
${main(say, parts)}`,
    }),
  };
}
