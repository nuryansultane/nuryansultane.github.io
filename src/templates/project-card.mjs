import { home } from '../content/home.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, enRich, pt, rich } from './language.mjs';
import { projectAddress } from './navigation.mjs';
import { phoneScene, picture } from './picture.mjs';

const { facts: names } = home.projects;

/** How much of the window each picture takes, for the browser to choose the file. */
const SIZES = {
  large: { computer: '64vw', phone: '30vw' },
  small: { computer: '34vw', phone: '18vw' },
};
const computerSizes = (size) => `(max-width: 759px) 100vw, (max-width: 999px) 66vw, ${SIZES[size].computer}`;
const phoneSizes = (size) => `(max-width: 759px) 44vw, (max-width: 999px) 32vw, ${SIZES[size].phone}`;

/** `data-opening` is the four seconds before the picture: the screen itself, and the camera steps back to where it is used. */
const scenes = (project, { size, sceneAlt }) => html`
<div class="project-card-scenes">
  <span class="project-card-scene project-card-computer" data-opening="media/${project.id}/opening">${picture({ file: `media/${project.id}/opening-end`, small: 1280, large: 1920, height: 1080, sizes: computerSizes(size), description: sceneAlt })}</span>
  <span class="project-card-scene project-card-phone">${phoneScene(project, { sizes: phoneSizes(size), description: project.phone.sceneAlt })}</span>
</div>`;

const heading = (project) => html`
<h3 class="project-card-name"><a href="${projectAddress(project)}"><b>${project.name}</b>${icon('arrow-right')}</a></h3>
<p class="project-card-kind" ${en(project.kind)}>${pt(project.kind)}</p>`;

const text = ({ text: words }) => html`<p class="project-card-text" ${en(words)}>${pt(words)}</p>`;

const largeCard = (project, card) => html`
<article class="project-card project-card-large" id="p-${project.id}">
  ${scenes(project, card)}
  <div class="project-card-heading">
    ${heading(project)}
  </div>
  <div class="project-card-info">
    ${text(card)}
    <dl class="project-card-facts">
      <div><dt ${en(names.status)}>${pt(names.status)}</dt><dd ${enRich(card.status)}>${rich(card.status)}</dd></div>
      <div><dt ${en(names.tests)}>${pt(names.tests)}</dt><dd>${card.tests}</dd></div>
      <div><dt ${en(names.security)}>${pt(names.security)}</dt><dd ${en(card.security)}>${pt(card.security)}</dd></div>
    </dl>
  </div>
</article>`;

const smallCard = (project, card) => html`
<article class="project-card project-card-small" id="p-${project.id}">
  ${scenes(project, card)}
  <div class="project-card-heading">
    ${heading(project)}
    ${text(card)}
    <p class="project-card-note" ${en(card.note)}>${pt(card.note)}</p>
  </div>
</article>`;

/** A project on the home page. */
export const projectCard = (project) =>
  project.card.size === 'large' ? largeCard(project, project.card) : smallCard(project, project.card);
