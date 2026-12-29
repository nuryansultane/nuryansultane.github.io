import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, enRich, newTab, pt, rich } from './language.mjs';
import { videoButton } from './video-viewer.mjs';

/** "Luxacess Bedrooms" takes one line on the computer and one word per line on a phone. */
const isLong = ({ name }) => name.includes(' ');

const titleWords = ({ name }) => {
  const [first, ...others] = name.split(' ').map((word) => html`<span class="title-word">${word}</span>`);
  return others.reduce((before, word) => html`${before} ${word}`, first);
};

const twoDigits = (number) => String(number).padStart(2, '0');

const introduction = (project) => html`
<div class="tour-intro">
  <p ${en(project.intro)}>${pt(project.intro)}</p>
  <p class="tour-role" ${enRich(project.role)}>${rich(project.role)}</p>
  <div class="tour-stack">
    ${project.stack.map((name) => html`<span ${en(name)}>${pt(name)}</span>`)}
  </div>
  ${project.website && html`<a class="button button-primary tour-visit" href="${project.website.address}" ${newTab}><span ${en(project.website.label)}>${pt(project.website.label)}</span>${icon('arrow-up-right')}</a>`}
</div>`;

const facts = (project) => html`
<div class="tour-facts">
  <div class="tour-numbers">
    ${project.numbers.map(({ value, label }) => html`<div><b ${en(value)}>${pt(value)}</b><span ${en(label)}>${pt(label)}</span></div>`)}
  </div>
  <ul class="tour-highlights">
    ${project.highlights.map((highlight) => html`<li ${enRich(highlight)}>${rich(highlight)}</li>`)}
  </ul>
</div>`;

/** Each step is a screen of the system; the button that opens it is its title. */
const step = ({ image, name, text }, index) => html`
<li class="tour-step${index === 0 && ' is-active'}" data-image="${image}">
  <span class="tour-step-progress" aria-hidden="true"><i></i></span>
  <span class="tour-step-number" aria-hidden="true">${twoDigits(index + 1)}</span>
  <div>
    <h2><button type="button"${index === 0 && html` aria-current="step"`} ${en(name)}>${pt(name)}</button></h2>
    <div class="tour-step-text"><p ${en(text)}>${pt(text)}</p></div>
  </div>
</li>`;

const device = (project) => {
  const [first] = project.steps;
  const title = project.fullName ?? project.name;
  return html`
<div class="device${project.wideScreens && ' device-wide'}">
  <div class="device-bar"><i></i><i></i><i></i><span>${title}</span><span class="device-segments">${project.steps.map(() => html`<b></b>`)}</span></div>
  <div class="device-screen"><img src="${first.image}.webp" srcset="${first.image}-m.webp 960w, ${first.image}.webp 1400w" sizes="(max-width: 699px) 92vw, 52vw" loading="lazy" decoding="async" alt="${pt(first.name)}"></div>
  <div class="device-foot"><span class="device-caption"></span><span class="video-buttons">${project.videos.map((video) => videoButton(video, title))}</span></div>
</div>`;
};

/** What a project is, in words and numbers, and a walk through its screens. */
export const tour = (project, number) => html`
<article class="tour" id="caso-${project.id}" data-code="${project.code}" data-code-line="${project.id}.render()">
  <div class="tour-head">
    <div class="tour-title"><span class="tour-number">${twoDigits(number)}</span><h1 class="display-text${isLong(project) && ' is-long'}">${titleWords(project)}</h1></div>
    <div class="tour-columns">
      ${introduction(project)}
      ${facts(project)}
    </div>
  </div>
  <div class="tour-grid">
    <ol class="tour-steps">
      ${project.steps.map(step)}
    </ol>
    <div class="tour-stage">
      ${device(project)}
    </div>
  </div>
</article>`;
