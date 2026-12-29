import { alt } from './language.mjs';
import { html } from './html.mjs';

const NOTHING_TO_SAY = '';

/**
 * A photograph in two sizes: `name-m.webp` for small screens and `name.webp`, with the space it takes already known, so the
 * page does not jump when it arrives. Without a description it is decoration, and a screen reader passes over it.
 */
export const picture = ({ file, small, large, height, sizes, description = NOTHING_TO_SAY, lazy = true }) =>
  html`<img src="${file}-m.webp" srcset="${file}-m.webp ${small}w, ${file}.webp ${large}w" sizes="${sizes}" width="${large}" height="${height}"${lazy && html` loading="lazy"`} decoding="async" ${alt(description)}>`;

/** The system in the place where it is used, on a computer. */
export const computerScene = (project, options) =>
  picture({ file: `media/${project.id}/computer`, small: 800, large: 1600, height: 1000, ...options });

/** The same system on a phone. */
export const phoneScene = (project, options) =>
  picture({ file: `media/${project.id}/phone`, small: 600, large: 1200, height: 1600, ...options });
