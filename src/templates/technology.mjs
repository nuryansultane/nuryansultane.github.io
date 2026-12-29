import { technologies } from '../content/technologies.mjs';

/** The short name, for tight places. */
export const technologyName = (id) => technologies[id].name;

/** The name as its authors write it. */
export const technologyFullName = (id) => technologies[id].fullName ?? technologies[id].name;

const listIn = (language) => new Intl.ListFormat(language, { type: 'conjunction' });

/** "Tecnologias: Laravel, PHP e React", in the two languages, for who cannot see the logos. */
export const technologiesLabel = (title, ids) => {
  const names = ids.map(technologyName);
  return {
    pt: `${title.pt}: ${listIn('pt').format(names)}`,
    en: `${title.en}: ${listIn('en').format(names)}`,
  };
};
