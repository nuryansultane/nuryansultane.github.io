import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, enRich, pt, rich } from './language.mjs';
import { projectAddress } from './navigation.mjs';
import { phoneScene, picture } from './picture.mjs';

/** `data-opening` is the four seconds before the picture: the screen itself, and the camera steps back to where it is used. */
const computer = (project, sizes) => html`
<span class="project-card-scene project-card-computer" data-opening="media/${project.id}/opening">${picture({ file: `media/${project.id}/opening-end`, small: 1280, large: 1920, height: 1080, sizes, description: project.card.sceneAlt })}</span>`;

const phone = (project, sizes) => html`
<span class="project-card-scene project-card-phone">${phoneScene(project, { sizes, description: project.phone.sceneAlt })}</span>`;

/** Its name, which is the link of the whole card, a level below the title of where the card is. */
const heading = (project, level) => html`
<h${level} class="project-card-name"><a href="${projectAddress(project)}"><b>${project.name}</b>${icon('arrow-right')}</a></h${level}>
<p class="project-card-kind" ${en(project.kind)}>${pt(project.kind)}</p>`;

const text = ({ card }) => html`<p class="project-card-text" ${en(card.text)}>${pt(card.text)}</p>`;

/** How much of the window a picture takes on a phone, where the cards are all alike, for the browser to choose the file. */
const PHONE_ROW = '(max-width: 759px) 44vw';

/** The one that opens the list, as wide as the page: a computer, a phone and what there is to know of it. */
export const largeCard = (project) => html`
<article class="project-card project-card-large" id="p-${project.id}">
  <div class="project-card-scenes">
    ${computer(project, '(max-width: 759px) 100vw, 66vw')}
    ${phone(project, `${PHONE_ROW}, 32vw`)}
  </div>
  <div class="project-card-heading">
    ${heading(project, 3)}
  </div>
  <div class="project-card-info">
    ${text(project)}
    <dl class="project-card-facts">
      ${project.card.facts.map(({ name, value }) => html`<div><dt ${en(name)}>${pt(name)}</dt><dd ${en(value)}>${pt(value)}</dd></div>`)}
    </dl>
  </div>
</article>`;

const words = (project) => html`
<div class="project-card-heading">
  ${heading(project, 4)}
  ${text(project)}
  <p class="project-card-note" ${enRich(project.card.note)}>${rich(project.card.note)}</p>
</div>`;

/** One of the companies: the system on a phone, in the place where the company works. */
export const companyCard = (project) => html`
<article class="project-card project-card-company" id="p-${project.id}">
  ${phone(project, `${PHONE_ROW}, 31vw`)}
  ${words(project)}
</article>`;

/** One of the others: a computer and a phone, side by side. */
export const smallCard = (project) => html`
<article class="project-card project-card-small" id="p-${project.id}">
  <div class="project-card-scenes">
    ${computer(project, '34vw')}
    ${phone(project, `${PHONE_ROW}, 16vw`)}
  </div>
  ${words(project)}
</article>`;
