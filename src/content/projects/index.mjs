import { edufuturo } from './edufuturo.mjs';
import { luxacess } from './luxacess.mjs';
import { nsedu } from './nsedu.mjs';
import { nserp } from './nserp.mjs';
import { seaview } from './seaview.mjs';

/** Every project, in the order of the menus and of the previous and next links. A new one is a file and a line here. */
export const projects = [nserp, seaview, edufuturo, nsedu, luxacess];

/** The order of the home page. */
export const homeOrder = [seaview, luxacess, nserp, edufuturo, nsedu];

export const projectById = (id) => {
  const project = projects.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`No project is called "${id}"`);
  return project;
};
