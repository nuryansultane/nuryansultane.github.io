import { projectPage as words } from '../content/project-page.mjs';
import { html } from './html.mjs';
import { en, pt } from './language.mjs';
import { phoneScene } from './picture.mjs';
import { projectSectionHead } from './project-section.mjs';

const screen = (project, caption, index) => html`
<figure><img src="media/${project.id}/phone-${index + 1}.webp" width="585" height="1200" loading="lazy" decoding="async" alt=""><figcaption ${en(caption)}>${pt(caption)}</figcaption></figure>`;

/** The same system on a phone: a photograph and three real screens, all at the same height. */
export const phoneScreens = (project) => html`
<section class="phone-screens" aria-labelledby="on-the-phone">
  ${projectSectionHead({ id: 'on-the-phone', title: words.onThePhone, text: project.phone.text })}
  <div class="phone-screens-row" role="group" aria-labelledby="on-the-phone">
    <figure class="phone-screens-scene">${phoneScene(project, { sizes: '(max-width: 999px) 330px, 32vw', description: project.phone.sceneAlt })}<figcaption ${en(words.sceneNote)}>${pt(words.sceneNote)}</figcaption></figure>
    ${project.phone.screens.map((caption, index) => screen(project, caption, index))}
  </div>
</section>`;
