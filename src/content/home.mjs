import { contacts } from './contacts.mjs';

/** The home page: the opening, the projects, a line for each service and who is behind them. */
export const home = {
  title: { pt: 'Nuryan Sultane · Programador Full-stack', en: 'Nuryan Sultane · Full-stack Developer' },
  shareDescription:
    'Sistemas de gestão e aplicações web com Laravel, React e TypeScript. Projetos: nsERP, Seaview, EduFuturo Digital e nsEDU.',
  skip: { pt: 'Saltar para os projetos', en: 'Skip to projects' },
  loader: { pt: 'Portfólio · 2026', en: 'Portfolio · 2026' },

  hero: {
    before: {
      pt: 'Programador full-stack em Moçambique. Construo',
      en: 'Full-stack developer in Mozambique. I build',
    },
    /** The words that take turns in the opening sentence. */
    builds: {
      pt: [
        'sistemas de gestão',
        'aplicações web',
        'plataformas de ensino',
        'APIs e integrações',
        'lojas online',
      ],
      en: [
        'management systems',
        'web applications',
        'learning platforms',
        'APIs and integrations',
        'online stores',
      ],
    },
    after: { pt: 'para empresas e escolas.', en: 'for companies and schools.' },
    seeProjects: { pt: 'Ver projetos', en: 'See projects' },
    facts: [
      { pt: '**4** sistemas completos', en: '**4** complete systems' },
      { pt: '**1300+** testes automáticos', en: '**1300+** automated tests' },
      { pt: '**4.º ano** de Informática', en: '**4th year** of Computer Science' },
    ],
    photo: { pt: 'Nuryan Sultane de fato preto', en: 'Nuryan Sultane in a black suit' },
    copyEmail: { pt: 'Copiar e-mail', en: 'Copy email' },
    /** The portrait is written in these characters before it becomes the photograph. */
    code: "const nuryan = { role: 'full-stack', from: 'Moçambique', stack: ['Laravel', 'React', 'TypeScript', 'Node.js', 'MariaDB', 'Tailwind'] }; nuryan.build('nsERP'); nuryan.build('EduFuturo'); nuryan.build('nsEDU'); export default nuryan; ",
    codeLine: 'nuryan.build()',
  },

  technologies: [
    'laravel',
    'php',
    'react',
    'typescript',
    'inertia',
    'javascript',
    'tailwind',
    'mariadb',
    'nodejs',
    'python',
    'git',
  ],
  technologiesLabel: { pt: 'Tecnologias', en: 'Technologies' },

  projects: {
    title: { pt: 'Projetos', en: 'Projects' },
    summary: {
      pt: 'Cinco sistemas, dois deles feitos para clientes.',
      en: 'Five systems, two of them built for clients.',
    },
    note: {
      pt: 'Os ecrãs são os sistemas verdadeiros. Os cenários são ilustrativos.',
      en: 'The screens are the real systems. The settings are illustrative.',
    },
    facts: {
      status: { pt: 'Estado', en: 'Status' },
      tests: { pt: 'Testes automáticos', en: 'Automated tests' },
      security: { pt: 'Segurança', en: 'Security' },
    },
  },

  services: { link: { pt: 'Ver exemplos e processo', en: 'See examples and process' } },

  about: {
    statement: {
      pt: 'Estudo Informática de Economia e **Gestão** e passo os dias a transformar processos de negócio em software. Vendas, facturas, stock, aulas online: sistemas que as pessoas usam **todos os dias.**',
      en: 'I study Computer Science for Economics and **Management** and spend my days turning business processes into software. Sales, invoices, stock, online classes: systems people use **every day.**',
    },
    link: { pt: 'Ver o percurso', en: 'See my journey' },
  },

  social: [
    { name: 'GitHub', icon: 'github', address: contacts.github },
    { name: 'LinkedIn', icon: 'linkedin', address: contacts.linkedin },
    { name: 'WhatsApp', icon: 'whatsapp', address: contacts.whatsapp },
  ],
};
