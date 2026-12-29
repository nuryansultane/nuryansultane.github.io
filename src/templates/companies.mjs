import { projectById } from '../content/projects/index.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, pt } from './language.mjs';
import { projectAddress } from './navigation.mjs';
import { computerScene } from './picture.mjs';
import { projectSectionHead } from './project-section.mjs';

const company = ({ project: id, text }) => {
  const project = projectById(id);
  return html`
<li class="project-company">
  <span class="project-company-photo">${computerScene(project, { sizes: '(max-width: 759px) 100vw, 31vw' })}</span>
  <h3><a href="${projectAddress(project)}">${project.name}${icon('arrow-right')}</a></h3>
  <p ${en(text)}>${pt(text)}</p>
</li>`;
};

/** The companies that use a system, each with the place where it works and what it uses the system for. */
export const companies = ({ title, text, list }) => html`
<section class="companies" id="empresas" aria-labelledby="companies-title">
  ${projectSectionHead({ id: 'companies-title', title, text })}
  <ul class="companies-list">
    ${list.map(company)}
  </ul>
</section>`;
