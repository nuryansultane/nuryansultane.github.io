import { career } from '../content/career.mjs';
import { home } from '../content/home.mjs';
import { projectById } from '../content/projects/index.mjs';
import { services } from '../content/services.mjs';
import { site } from '../content/site.mjs';
import { contactSection } from '../templates/contact-section.mjs';
import { html, trusted } from '../templates/html.mjs';
import { icon, logo } from '../templates/icon.mjs';
import { alt, en, enRich, href, label, newTab, pt, rich } from '../templates/language.mjs';
import { textLink } from '../templates/links.mjs';
import { companyCard, largeCard, smallCard } from '../templates/project-card.mjs';
import { sectionTitle } from '../templates/section-title.mjs';
import { technologiesLabel, technologyName } from '../templates/technology.mjs';

const PORTRAIT = {
  file: 'media/me-suit',
  small: 842,
  large: 1745,
  height: 2281,
  sizes: '(max-width: 640px) 70vw, 48vw',
};
const portraitFiles = `${PORTRAIT.file}-m.webp ${PORTRAIT.small}w, ${PORTRAIT.file}.webp ${PORTRAIT.large}w`;

/** Drawn over the page on the first visit, while the letters and the portrait arrive. The script starts it and always ends it. */
const loader = (assets) => html`
<div class="loader" id="loader" aria-hidden="true">
  <div class="loader-top"><span class="brand">${site.initials}</span><span class="note" ${en(home.loader)}>${pt(home.loader)}</span></div>
  <div><div class="loader-count" id="loader-count">000</div><div class="loader-bar"><i id="loader-bar"></i></div></div>
  <div class="loader-curtain" id="loader-curtain"></div>
</div>
<script>${trusted(assets.intro)}</script>`;

const [firstName, lastName] = site.name.split(' ');

const nameLine = (name) =>
  html`<span class="line-mask" aria-hidden="true"><span class="line split-letters">${name}</span></span>`;

const { hero } = home;

const portrait = html`
<div class="hero-photo" id="hero-photo" data-code="${hero.code}" data-code-line="${hero.codeLine}"><img src="${PORTRAIT.file}.webp" srcset="${portraitFiles}" sizes="${PORTRAIT.sizes}" width="${PORTRAIT.large}" height="${PORTRAIT.height}" decoding="async" fetchpriority="high" ${alt(hero.photo)}></div>`;

const statement = html`
<p class="hero-statement hero-enter"><span ${en(hero.before)}>${pt(hero.before)}</span> <span class="scramble" id="scramble" data-words="${hero.builds.pt.join('|')}" data-en-words="${hero.builds.en.join('|')}">${hero.builds.pt[0]}</span><br><span ${en(hero.after)}>${pt(hero.after)}</span></p>`;

const socialLink = ({ name, icon: symbol, address }) =>
  html`<a href="${address}" ${newTab} aria-label="${name}">${icon(symbol)}</a>`;

const heroSection = html`
<section class="hero" id="hero">
  <span class="hero-light" aria-hidden="true"></span>
  ${portrait}
  <div class="container">
    <div class="hero-copy">
      ${statement}
      <h1 class="hero-name display-text" id="hero-name" aria-label="${site.name}">
        ${nameLine(firstName)}
        ${nameLine(lastName)}
      </h1>
      <div class="buttons hero-enter">
        <a class="button button-primary magnetic" href="#projetos"><span ${en(hero.seeProjects)}>${pt(hero.seeProjects)}</span>${icon('button-down')}</a>
        <a class="button magnetic" ${href(site.resume.file)} ${newTab} download><span ${en(site.resume.label)}>${pt(site.resume.label)}</span>${icon('button-diagonal')}</a>
      </div>
      <ul class="hero-facts hero-enter">
        ${hero.facts.map((fact) => html`<li ${enRich(fact)}>${rich(fact)}</li>`)}
      </ul>
    </div>
    <div class="hero-foot">
      <div class="social-links hero-enter">
        ${home.social.map(socialLink)}
        <button class="copy-email" type="button" data-copy-from="contact-email" ${label(hero.copyEmail)}>${icon('mail')}</button>
      </div>
    </div>
  </div>
</section>`;

const stripItem = (id) =>
  html`<span class="technology-strip-item technology-${id}">${logo(id)}${technologyName(id)}</span>`;

/** The row is there twice, for the strip to run without an end; the label says each name once. */
const technologyStrip = html`
<div class="technology-strip" role="img" ${label(technologiesLabel(home.technologiesLabel, home.technologies))}>
  <div class="technology-strip-row" id="technology-strip" aria-hidden="true">
    ${[...home.technologies, ...home.technologies].map(stripItem)}
  </div>
</div>`;

const { projects: work } = home;

const projectGroup = ({ id, title, projects }, card) => html`
<section class="project-group project-group-${id}" aria-labelledby="group-${id}">
  <h3 class="project-group-title" id="group-${id}" ${en(title)}>${pt(title)}</h3>
  <div class="project-group-cards">
    ${projects.map((project) => card(projectById(project)))}
  </div>
</section>`;

const projectsSection = html`
<section class="work-section" id="projetos">
  <div class="container">
    ${sectionTitle({ name: work.title, summary: work.summary })}
    <div class="project-list">
      ${largeCard(projectById(work.first))}
      ${projectGroup({ id: 'companies', ...work.companies }, companyCard)}
      ${projectGroup({ id: 'others', ...work.others }, smallCard)}
    </div>
    <p class="project-list-note" ${en(work.note)}>${pt(work.note)}</p>
  </div>
</section>`;

const servicesBand = html`
<section class="service-band" id="servicos">
  <div class="container">
    <div class="service-band-head"><h2 class="display-text section-heading" ${en(services.name)}>${pt(services.name)}</h2>${textLink({ address: 'servicos.html', text: home.services.link })}</div>
    <ul>
      ${services.list.map(({ name, text }) => html`<li><h3 ${en(name)}>${pt(name)}</h3><p ${en(text)}>${pt(text)}</p></li>`)}
    </ul>
  </div>
</section>`;

const onHome = [...career.experience.entries, ...career.education.entries].filter((entry) => entry.onHome);

const aboutSection = html`
<section class="about" id="sobre">
  <div class="container">
    <div class="about-copy">
      <p class="about-statement" id="about-statement" ${enRich(home.about.statement)}>${rich(home.about.statement)}</p>
      <ol class="about-list">
        ${onHome.map(({ when, name }) => html`<li><span ${en(when)}>${pt(when)}</span><b ${en(name)}>${pt(name)}</b></li>`)}
      </ol>
      ${textLink({ address: 'percurso.html', text: home.about.link })}
    </div>
    <div class="about-photo" id="about-photo"><img loading="lazy" decoding="async" src="media/me-about.webp" srcset="media/me-about-m.webp 1048w, media/me-about.webp 1955w" sizes="(max-width: 720px) 110vw, 50vw" width="1955" height="1679" alt="${site.name}"></div>
  </div>
</section>`;

export const homePage = {
  file: 'index.html',
  section: 'inicio',
  title: home.title,
  description: site.description,
  shareDescription: home.shareDescription,
  skip: { address: '#projetos', text: home.skip },
  preload: html`<link rel="preload" as="image" href="${PORTRAIT.file}-m.webp" imagesrcset="${portraitFiles}" imagesizes="${PORTRAIT.sizes}" fetchpriority="high">`,
  opening: loader,
  main: html`
${heroSection}

${technologyStrip}

${projectsSection}

${servicesBand}

${aboutSection}

${contactSection()}`,
};
