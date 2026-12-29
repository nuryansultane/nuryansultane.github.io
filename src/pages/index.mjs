import { projects } from '../content/projects/index.mjs';
import { layout } from '../templates/layout.mjs';
import { careerPage } from './career.mjs';
import { contactPage } from './contact.mjs';
import { homePage } from './home.mjs';
import { notFoundPage } from './not-found.mjs';
import { projectPage } from './project.mjs';
import { servicesPage } from './services.mjs';

const inTheLayout = (page) => ({ ...page, render: (assets) => layout(page, assets) });

/** Every page of the site, in the order of the sitemap. Each one renders with what the build has just made. */
export const pages = [homePage, ...projects.map(projectPage), servicesPage, careerPage, contactPage].map(
  inTheLayout,
);

export const errorPage = notFoundPage;
