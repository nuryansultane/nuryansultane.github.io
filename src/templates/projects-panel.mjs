import { footer } from '../content/interface.mjs';
import { projects } from '../content/projects/index.mjs';
import { html } from './html.mjs';
import { en, label, pt } from './language.mjs';
import { projectAddress } from './navigation.mjs';

const link = (project, current) => html`
<a href="${projectAddress(project)}"${current && html` aria-current="page"`}>
  <span class="projects-panel-photo"><img src="media/${project.id}/computer-m.webp" width="800" height="500" loading="lazy" alt=""></span>
  <b>${project.name}</b>
  <small ${en(project.kind)}>${pt(project.kind)}</small>
</a>`;

/** What "Projetos" opens under the header: every project with its picture. */
export const projectsPanel = (page) => html`
<div class="projects-panel" id="projects-panel" role="group" ${label(footer.projects)} hidden>
  <div class="container">
    ${projects.map((project) => link(project, projectAddress(project) === page.file))}
  </div>
</div>`;
