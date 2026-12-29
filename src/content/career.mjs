/** The years on the left, what was done on the right, and the technologies behind it. */
export const career = {
  title: { pt: 'Percurso · Nuryan Sultane', en: 'Journey · Nuryan Sultane' },
  description:
    'O percurso de Nuryan Sultane, programador full-stack em Moçambique: experiência, formação e as tecnologias que usa (Laravel, React, TypeScript, MariaDB).',
  heading: { pt: 'Percurso e tecnologias', en: 'Experience and stack' },
  name: { pt: 'Percurso', en: 'Journey' },
  summary: { pt: 'Experiência e formação', en: 'Experience and education' },
  /** The line about this page at the end of the others. */
  teaser: {
    pt: 'Experiência, formação e as tecnologias com que trabalho.',
    en: 'Experience, education and the technologies I work with.',
  },
  resume: {
    label: { pt: 'Ver o currículo', en: 'See my résumé' },
    note: { pt: '1 página · atualizado em dezembro de 2026', en: '1 page · updated December 2026' },
  },

  figuresLabel: { pt: 'Em números', en: 'In numbers' },
  figures: [
    {
      value: 4,
      label: { pt: 'sistemas completos, feitos de ponta a ponta', en: 'complete systems, built end to end' },
    },
    {
      value: 1300,
      suffix: '+',
      label: { pt: 'testes automáticos em todos os projetos', en: 'automated tests across all projects' },
    },
    { value: 241, label: { pt: 'ecrãs desenhados e programados', en: 'screens designed and coded' } },
    {
      value: 4,
      label: {
        pt: 'línguas no EduFuturo, com changana e sena',
        en: 'languages in EduFuturo, with Changana and Sena',
      },
    },
  ],

  experience: {
    name: { pt: 'Experiência', en: 'Experience' },
    entries: [
      {
        when: { pt: 'Atual', en: 'Now' },
        name: { pt: 'Programador full-stack, independente', en: 'Full-stack developer, freelance' },
        text: {
          pt: 'Sistemas e aplicações à medida para empresas e escolas, do levantamento de requisitos à publicação.',
          en: 'Custom systems and applications for companies and schools, from requirements to launch.',
        },
        onHome: true,
      },
      {
        when: '2026',
        name: 'nsERP',
        text: {
          pt: 'O sistema de gestão que concebi e desenvolvi de ponta a ponta como projeto de monografia. Está em uso em três empresas: a LemServices, o Luxacess Seaview Apartments e a Luxacess Bedrooms.',
          en: 'The management system I designed and built end to end as my thesis project. It is in use at three companies: LemServices, Luxacess Seaview Apartments and Luxacess Bedrooms.',
        },
        projects: ['nserp'],
      },
      {
        when: '2026',
        name: 'Luxacess Seaview Apartments',
        text: {
          pt: 'O site de reservas directas de um cliente, em português e inglês, e o painel que o gere. Publicado em seaviewapart.com.',
          en: 'A client’s direct-booking website, in Portuguese and English, and the panel that runs it. Live at seaviewapart.com.',
        },
        projects: ['seaview'],
      },
      {
        when: '2026',
        name: 'Luxacess Bedrooms',
        text: {
          pt: 'A loja online de quartos e mobiliário de um cliente, com o mesmo stock do balcão. Terminada e ainda por abrir ao público.',
          en: 'A client’s online bedroom and furniture shop, with the same stock as the shop floor. Finished and not yet open to the public.',
        },
        projects: ['luxacess'],
      },
      {
        when: '2026',
        name: { pt: 'EduFuturo Digital e nsEDU', en: 'EduFuturo Digital and nsEDU' },
        text: {
          pt: 'Dois sistemas para o ensino: uma plataforma de cursos online em quatro línguas e a gestão académica de faculdades e escolas, ainda em desenvolvimento.',
          en: 'Two systems for education: an online course platform in four languages, and academic management for universities and schools, still in development.',
        },
        projects: ['edufuturo', 'nsedu'],
      },
      {
        when: 'LemServices',
        name: { pt: 'Assistente de gestor e decorador', en: 'Assistant to the manager and decorator' },
        text: {
          pt: 'Apoio à gestão do dia a dia e decoração de espaços e eventos. Foi a primeira empresa a usar o nsERP.',
          en: 'Supported day-to-day management and decorated venues and events. It was the first company to use nsERP.',
        },
        projects: ['lemservices'],
        onHome: true,
      },
    ],
  },

  education: {
    name: { pt: 'Formação', en: 'Education' },
    entries: [
      {
        when: { pt: 'Em curso · 4.º ano', en: 'In progress · 4th year' },
        name: {
          pt: 'Licenciatura em Informática de Economia e Gestão',
          en: 'Degree in Computer Science for Economics and Management',
        },
        text: {
          pt: 'Programação, bases de dados e sistemas de informação, a par de economia, contabilidade e gestão.',
          en: 'Programming, databases and information systems, alongside economics, accounting and management.',
        },
        onHome: true,
      },
      {
        when: { pt: '10.ª–12.ª classe', en: 'Grades 10–12' },
        name: { pt: 'Escola Comunitária Margarida Naseau', en: 'Margarida Naseau Community School' },
        text: {
          pt: 'Ensino secundário geral, da 10.ª à 12.ª classe.',
          en: 'General secondary education, grades 10 to 12.',
        },
      },
    ],
  },

  stack: {
    name: 'Stack',
    hint: { pt: 'Arraste a esfera', en: 'Drag the sphere' },
    sphereLabel: { pt: 'Esfera 3D com as tecnologias que uso', en: '3D sphere with the technologies I use' },
    sphere: [
      'typescript',
      'react',
      'laravel',
      'inertia',
      'mariadb',
      'tailwind',
      'php',
      'javascript',
      'nodejs',
      'python',
      'git',
      'github',
    ],
    note: {
      pt: 'Nos projetos: Laravel 12, React 19, TypeScript, Inertia e MariaDB.',
      en: 'In my projects: Laravel 12, React 19, TypeScript, Inertia and MariaDB.',
    },
    groups: [
      {
        name: { pt: 'Linguagens', en: 'Languages' },
        technologies: ['typescript', 'php', 'javascript', 'python'],
      },
      {
        name: { pt: 'Frameworks e bibliotecas', en: 'Frameworks and libraries' },
        technologies: ['laravel', 'react', 'inertia', 'tailwind', 'shadcn', 'nodejs'],
      },
      {
        name: { pt: 'Dados, ferramentas e integrações', en: 'Data, tools and integrations' },
        technologies: ['mariadb', 'vite', 'git', 'github', 'mpesa'],
      },
    ],
  },
};
