import { projectById } from '../content/projects/index.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, pt } from './language.mjs';
import { projectAddress } from './navigation.mjs';

export const textLink = ({ address, text }) =>
  html`<a class="text-link" href="${address}"><span ${en(text)}>${pt(text)}</span>${icon('arrow-right')}</a>`;

/** The projects something was done in, by their ids. */
export const projectLinks = (ids) => html`
<span class="project-links">
  ${ids.map(projectById).map((project) => html`<a class="text-link text-link-small" href="${projectAddress(project)}">${project.name}${icon('arrow-right')}</a>`)}
</span>`;
