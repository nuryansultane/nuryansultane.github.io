import { navigation } from '../content/interface.mjs';
import { html } from './html.mjs';

/** The pages, in the order of every menu. `section` is where on the page a link stops. */
export const pages = [
  { id: 'home', name: navigation.home, address: 'index.html', icon: 'home' },
  { id: 'projects', name: navigation.projects, address: 'index.html#projetos', icon: 'grid' },
  { id: 'services', name: navigation.services, address: 'servicos.html', icon: 'briefcase' },
  { id: 'stack', name: navigation.stack, address: 'percurso.html#stack', icon: 'layers' },
  { id: 'career', name: navigation.career, address: 'percurso.html', icon: 'route' },
  { id: 'contact', name: navigation.contact, address: 'contacto.html', icon: 'mail' },
];

export const pageLink = (id) => pages.find((page) => page.id === id);

/**
 * The link of a menu that says where the visitor is. On the page of a project that is "Projetos", though the link goes to
 * another page: hence `true` and not `page`.
 */
export function isHere({ id, address }, page) {
  if (address === page.file) return html` aria-current="page"`;
  return id === 'projects' && page.section === 'projetos' && html` aria-current="true"`;
}

export const projectAddress = (project) => `projeto-${project.id}.html`;
