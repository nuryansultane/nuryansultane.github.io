import { career } from '../content/career.mjs';
import { home } from '../content/home.mjs';
import { navigation } from '../content/interface.mjs';
import { services } from '../content/services.mjs';
import { site } from '../content/site.mjs';
import { contactSection } from '../templates/contact-section.mjs';
import { continueLinks } from '../templates/continue-links.mjs';
import { html } from '../templates/html.mjs';
import { icon, logo } from '../templates/icon.mjs';
import { en, href, label, newTab, pt } from '../templates/language.mjs';
import { projectLinks } from '../templates/links.mjs';
import { sectionTitle } from '../templates/section-title.mjs';
import { technologyFullName, technologyName } from '../templates/technology.mjs';

const resume = html`
<div class="resume"><a class="button button-primary" ${href(site.resume.file)} ${newTab} download><span ${en(career.resume.label)}>${pt(career.resume.label)}</span>${icon('button-down')}</a><span ${en(career.resume.note)}>${pt(career.resume.note)}</span></div>`;

/** The number is already there; the script only makes it count up as it comes into view. */
const figure = ({ value, suffix, label: text }) =>
  html`<div class="figure"><b><span data-count="${value}">${value}</span>${suffix}</b><span ${en(text)}>${pt(text)}</span></div>`;

const timelineEntry = ({ when, name, text, projects }) => html`
<li>
  <span class="timeline-when" ${en(when)}>${pt(when)}</span>
  <div><h4 ${en(name)}>${pt(name)}</h4><p ${en(text)}>${pt(text)}</p></div>
  ${projects && projectLinks(projects)}
</li>`;

const timelineGroup = ({ name, entries }) => html`
<div class="timeline-group">
  <h3 ${en(name)}>${pt(name)}</h3>
  <ol>
    ${entries.map(timelineEntry)}
  </ol>
</div>`;

const { stack } = career;

const technologyGroup = ({ name, technologies }) => html`
<div>
  <p class="stack-heading" ${en(name)}>${pt(name)}</p>
  <div class="tags">
    ${technologies.map((id) => html`<span class="tag technology-${id}">${logo(id)}${technologyFullName(id)}</span>`)}
  </div>
</div>`;

export const careerPage = {
  file: 'percurso.html',
  section: 'percurso',
  title: career.title,
  description: career.description,
  skip: { address: '#percurso' },
  main: html`
<h1 class="visually-hidden" ${en(career.heading)}>${pt(career.heading)}</h1>
<section class="career" id="percurso">
  <div class="container">
    <div class="career-head page-enter">
      ${sectionTitle({ name: career.name, summary: career.summary })}
      ${resume}
    </div>
    <div class="figures page-enter" role="group" ${label(career.figuresLabel)}>
      ${career.figures.map(figure)}
    </div>
    <div class="timeline">
      ${timelineGroup(career.experience)}
      ${timelineGroup(career.education)}
    </div>
  </div>
</section>

<section class="stack" id="stack">
  <div class="container">
    ${sectionTitle({ name: stack.name, summary: stack.hint })}
    <div class="stack-grid">
      <div class="sphere" id="sphere" role="img" ${label(stack.sphereLabel)}>
        ${stack.sphere.map((id) => html`<div class="sphere-item technology-${id}">${logo(id)}<span>${technologyName(id)}</span></div>`)}
      </div>
      <div class="stack-groups">
        <p class="stack-note" ${en(stack.note)}>${pt(stack.note)}</p>
        ${stack.groups.map(technologyGroup)}
      </div>
    </div>
  </div>
</section>

${continueLinks([
  { address: 'index.html#projetos', name: navigation.projects, text: home.projects.summary },
  { address: 'servicos.html', name: navigation.services, text: services.teaser },
])}

${contactSection()}`,
};
