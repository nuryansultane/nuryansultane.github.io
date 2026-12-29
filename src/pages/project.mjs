import { site } from '../content/site.mjs';
import { projects } from '../content/projects/index.mjs';
import { companies } from '../templates/companies.mjs';
import { contactSection } from '../templates/contact-section.mjs';
import { html } from '../templates/html.mjs';
import { projectAddress } from '../templates/navigation.mjs';
import { phoneScreens } from '../templates/phone-screens.mjs';
import { projectBar, projectNeighbours } from '../templates/project-navigation.mjs';
import { tour } from '../templates/tour.mjs';

/** One page for each project, all alike: what it is, its screens, who uses it, the same on a phone, and the next one. */
export const projectPage = (project) => {
  const name = project.fullName ?? project.name;
  return {
    file: projectAddress(project),
    section: 'projetos',
    title: { pt: `${name} · Projetos · ${site.name}`, en: `${name} · Projects · ${site.name}` },
    description: project.description,
    image: { file: `media/og-${project.id}.jpg`, alt: project.share.alt },
    skip: { address: '#projeto' },
    hasVideos: true,
    main: html`
<section class="work-section" id="projeto">
  <div class="container">
    ${projectBar(project)}
    ${tour(project, projects.indexOf(project) + 1)}
    ${project.companies && companies(project.companies)}
    ${phoneScreens(project)}
    ${projectNeighbours(project)}
  </div>
</section>

${contactSection()}`,
  };
};
