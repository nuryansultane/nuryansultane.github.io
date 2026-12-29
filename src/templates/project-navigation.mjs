import { projectPage as words } from '../content/project-page.mjs';
import { projects } from '../content/projects/index.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';
import { projectAddress } from './navigation.mjs';
import { computerScene } from './picture.mjs';

/** The bar at the top of a project: back to all of them, and from one to another. */
export const projectBar = (current) => html`
<nav class="project-bar page-enter" ${label(words.chooseProject)}>
  <a class="project-bar-back" href="index.html#p-${current.id}">${icon('arrow-left')}<span ${en(words.allProjects)}>${pt(words.allProjects)}</span></a>
  <div class="project-bar-list" id="project-bar-list">
    ${projects.map((project) => html`<a href="${projectAddress(project)}"${project === current && html` aria-current="page"`}>${project.name}</a>`)}
  </div>
</nav>`;

const neighbour = (project, text, className) => html`
<a class="${className}" href="${projectAddress(project)}">
  <span class="project-neighbours-photo">${computerScene(project, { sizes: '(max-width: 1279px) 47vw, 600px' })}</span>
  <span class="project-neighbours-text"><small ${en(text)}>${pt(text)}</small><b>${project.name}</b></span>
</a>`;

/** The end of a project: the one before and the one after, round and round. */
export const projectNeighbours = (current) => {
  const index = projects.indexOf(current);
  return html`
<nav class="project-neighbours" ${label(words.otherProjects)}>
  ${neighbour(projects.at(index - 1), words.previous, 'project-previous')}
  ${neighbour(projects[(index + 1) % projects.length], words.next, 'project-next')}
</nav>`;
};
