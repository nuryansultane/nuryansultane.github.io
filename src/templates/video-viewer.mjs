import { videoViewer as words } from '../content/interface.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';

/** What the window says is playing: the project and, for its second video, that it is on a phone. */
const caption = (name, { onPhone }) =>
  onPhone
    ? html`data-title="${name} · ${words.onPhone.pt}" data-en-title="${name} · ${words.onPhone.en}"`
    : html`data-title="${name}"`;

export const videoButton = (video, name) => html`
<button class="video-button" type="button" data-video="${video.file}.mp4" data-poster="${video.file}-poster.jpg" ${caption(name, video)}>${icon('video')}<span ${en(video.label)}>${pt(video.label)}</span></button>`;

/** The window where the videos of a project play. */
export const videoViewer = html`
<dialog class="video-viewer" id="video-viewer" ${label(words.title)}>
  <video id="video-player" controls playsinline></video>
  <div class="video-viewer-bar"><span id="video-caption"></span><button id="video-close" type="button" ${en(words.close)}>${pt(words.close)}</button></div>
</dialog>`;
