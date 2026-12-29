import { all, byId } from '../core/dom.js';
import { onLanguageChange } from '../core/language.js';
import { onScroll } from '../core/scroll.js';

/** The parts of a page that light up a link of the header, from the top of the page to the end. */
const SECTIONS = ['projetos', 'servicos', 'stack', 'percurso', 'contacto'];

/** A part counts as being read while it crosses the band a little above the middle of the window. */
const READING_BAND = '-35% 0px -60% 0px';

const SOLID_AFTER = 24;

/** "Stack" and "Percurso" are on the same page: each one lights up on its own part of it. */
const isAbout = ({ dataset }, { page, section }) =>
  dataset.section
    ? dataset.page === page && dataset.section === section
    : dataset.page === page || dataset.page === section;

function followSections() {
  const { page } = document.body.dataset;
  const links = all('.header-nav a');
  const indicator = byId('header-indicator');
  const inView = new Set();

  const mark = () => {
    const section = [...SECTIONS].reverse().find((id) => inView.has(id));
    const current = links.find((link) => isAbout(link, { page, section }));
    links.forEach((link) => link.classList.toggle('is-active', link === current));

    // "Contacto" is a button of its own: it has no line under it.
    const underlined = Boolean(current?.offsetWidth) && current.dataset.page !== 'contacto';
    indicator.style.opacity = underlined ? '1' : '0';
    if (!underlined) return;
    indicator.style.left = `${current.offsetLeft}px`;
    indicator.style.width = `${current.offsetWidth}px`;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) =>
        isIntersecting ? inView.add(target.id) : inView.delete(target.id),
      );
      mark();
    },
    { rootMargin: READING_BAND },
  );
  SECTIONS.map(byId)
    .filter(Boolean)
    .forEach((section) => observer.observe(section));

  addEventListener('resize', mark);
  onLanguageChange(mark);
  mark();
}

/** The header: solid once the page moves, with the line that fills up and the link of what is being read. */
export function startHeader() {
  const header = byId('site-header');
  const progress = byId('reading-progress');

  onScroll((position) => {
    header.classList.toggle('is-scrolled', position.top > SOLID_AFTER);
    progress.style.transform = `scaleX(${position.progress})`;
  });
  followSections();
}
