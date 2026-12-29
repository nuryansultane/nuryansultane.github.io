import { career } from '../content/career.mjs';
import { home } from '../content/home.mjs';
import { navigation } from '../content/interface.mjs';
import { projectById } from '../content/projects/index.mjs';
import { services } from '../content/services.mjs';
import { contactSection } from '../templates/contact-section.mjs';
import { continueLinks } from '../templates/continue-links.mjs';
import { html } from '../templates/html.mjs';
import { icon } from '../templates/icon.mjs';
import { en, pt } from '../templates/language.mjs';
import { projectLinks } from '../templates/links.mjs';
import { projectAddress } from '../templates/navigation.mjs';
import { computerScene, picture } from '../templates/picture.mjs';
import { sectionTitle } from '../templates/section-title.mjs';

const FIRST_ONES = 2;

/** The place where the service was already done or, when it has no place of its own, a detail of the screen. */
const servicePhoto = ({ project, image }, lazy) =>
  image
    ? html`<img src="${image.file}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async" alt="">`
    : computerScene(projectById(project), { sizes: '(max-width: 759px) 104px, 32vw', lazy });

const service = ({ name, text, photo, projects, subject }, index) => html`
<li class="service">
  <div class="service-text"><h3 ${en(name)}>${pt(name)}</h3><p ${en(text)}>${pt(text)}</p></div>
  <a class="service-photo" href="${projectAddress(projectById(photo.project))}" tabindex="-1" aria-hidden="true">${servicePhoto(photo, index >= FIRST_ONES)}</a>
  <div class="service-foot">
    <div><span class="service-examples" ${en(services.examples)}>${pt(services.examples)}</span>${projectLinks(projects)}</div>
    <a class="button service-request" href="#composer" data-kind-choice="${subject}"><span ${en(services.request)}>${pt(services.request)}</span></a>
  </div>
</li>`;

const checkList = (checks) => html`
<ul class="check-list">
  ${checks.map((check) => html`<li>${icon('check')}<span ${en(check)}>${pt(check)}</span></li>`)}
</ul>`;

const tableList = (tables) => html`
<div class="table-list">
  ${tables.map(({ name, columns }) => html`<div class="table-item"><b>${name}</b>${columns.map((column) => html`<span>${column}</span>`)}</div>`)}
</div>`;

const screen = (file) =>
  picture({
    file,
    small: 960,
    large: 1400,
    height: 875,
    sizes: '(max-width: 639px) 90vw, (max-width: 1099px) 45vw, 24vw',
  });

/** What each step leaves behind, taken from the real projects: a list, three tables or a screen. */
const example = ({ caption, checks, tables, image }) => html`
<figure class="process-example${image && ' process-example-photo'}">
  ${checks && checkList(checks)}
  ${tables && tableList(tables)}
  ${image && screen(image)}
  <figcaption ${en(caption)}>${pt(caption)}</figcaption>
</figure>`;

const processStep = ({ name, when, text, example: leaves }, index) => html`
<li class="process-step">
  ${example(leaves)}
  <div class="process-step-text">
    <span class="process-step-number">${index + 1}</span>
    <h3 ${en(name)}>${pt(name)}</h3>
    <span class="process-step-when" ${en(when)}>${pt(when)}</span>
    <p ${en(text)}>${pt(text)}</p>
  </div>
</li>`;

const { process } = services;

export const servicesPage = {
  file: 'servicos.html',
  section: 'servicos',
  title: services.title,
  description: services.description,
  skip: { address: '#servicos' },
  main: html`
<h1 class="visually-hidden" ${en(services.heading)}>${pt(services.heading)}</h1>
<section class="services" id="servicos">
  <div class="container">
    ${sectionTitle({ name: services.name, summary: services.summary, first: true })}
    <ul class="service-list">
      ${services.list.map(service)}
    </ul>
  </div>
</section>

<section class="process" id="processo">
  <div class="container">
    ${sectionTitle({ name: process.name, summary: process.summary })}
    <ol class="process-steps">
      ${process.steps.map(processStep)}
    </ol>
  </div>
</section>

${continueLinks([
  { address: 'index.html#projetos', name: navigation.projects, text: home.projects.summary },
  { address: 'percurso.html', name: navigation.career, text: career.teaser },
])}

${contactSection()}`,
};
