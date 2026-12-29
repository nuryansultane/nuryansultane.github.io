import { edufuturo } from './edufuturo.mjs';
import { lemservices } from './lemservices.mjs';
import { luxacess } from './luxacess.mjs';
import { nsedu } from './nsedu.mjs';
import { nserp } from './nserp.mjs';
import { seaview } from './seaview.mjs';

/**
 * Every project, in the order of the menus and of the previous and next links: nsERP, the three companies that use it and the
 * systems for education. A new one is a file, a line here and its place on the home page (content/home.mjs).
 */
export const projects = [nserp, lemservices, seaview, luxacess, edufuturo, nsedu];

export const projectById = (id) => {
  const project = projects.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`No project is called "${id}"`);
  return project;
};
