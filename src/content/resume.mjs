/** The résumé, one page in each language: `npm run resume` makes the two PDFs. */
export const resume = {
  title: { pt: 'Nuryan Sultane · Currículo', en: 'Nuryan Sultane · Résumé' },
  role: { pt: 'Programador Full-stack', en: 'Full-stack Developer' },
  tools: 'Laravel · React · TypeScript · Inertia · MariaDB',
  updated: { pt: 'Currículo atualizado em dezembro de 2026', en: 'Résumé updated December 2026' },

  contact: { pt: 'Contacto', en: 'Contact' },
  country: { pt: 'Moçambique', en: 'Mozambique' },

  /** By the ids of content/technologies.mjs, or by name when they have no logo. */
  technologies: {
    title: { pt: 'Tecnologias', en: 'Technologies' },
    groups: [
      {
        name: { pt: 'Linguagens', en: 'Languages' },
        items: ['typescript', 'javascript', 'php', 'python'],
      },
      { name: 'Frameworks', items: ['react', 'laravel', 'nodejs', 'tailwind'] },
      { name: { pt: 'Dados e ferramentas', en: 'Data and tools' }, items: ['mariadb', 'git', 'github'] },
      {
        name: { pt: 'Integrações', en: 'Integrations' },
        items: ['mpesa'],
        others: [
          { pt: 'Excel e CSV', en: 'Excel and CSV' },
          { pt: 'APIs REST', en: 'REST APIs' },
        ],
      },
    ],
  },
  languages: {
    title: { pt: 'Línguas', en: 'Languages' },
    list: [{ name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } }],
  },

  profile: {
    title: { pt: 'Perfil', en: 'Profile' },
    text: {
      pt: 'Programador full-stack e estudante do 4.º ano de Informática de Economia e Gestão. Desenho e construo sistemas completos, da base de dados à interface, para empresas e escolas. A formação em gestão ajuda-me a perceber o negócio antes de escrever código.',
      en: 'Full-stack developer and 4th-year student of Computer Science for Economics and Management. I design and build complete systems, from the database to the interface, for companies and schools. My management background helps me understand the business before writing code.',
    },
  },

  /** What was done, where and when: `about` is a line under the name and `points` what there is to say of it. */
  sections: [
    {
      title: { pt: 'Experiência', en: 'Experience' },
      entries: [
        {
          name: { pt: 'Programador Full-stack', en: 'Full-stack Developer' },
          where: { pt: 'Independente', en: 'Freelance' },
          when: { pt: 'Atual', en: 'Current' },
          points: [
            {
              pt: 'Desenvolvo sistemas e aplicações web à medida para empresas e escolas, dos requisitos à publicação.',
              en: 'I build custom systems and web applications for companies and schools, from requirements to launch.',
            },
            {
              pt: 'Traduzo processos de negócio, como vendas, facturação, stock e ensino, em fluxos simples de usar.',
              en: 'I turn business processes such as sales, invoicing, stock and teaching into workflows that are simple to use.',
            },
          ],
        },
        {
          name: { pt: 'Assistente de Gestor e Decorador', en: 'Assistant to the Manager and Decorator' },
          where: 'LemServices',
          points: [
            {
              pt: 'Apoio à gestão diária e decoração de eventos. Primeira empresa a usar o nsERP.',
              en: 'Daily management support and event decoration. First company to use nsERP.',
            },
          ],
        },
      ],
    },
    {
      title: { pt: 'Projetos', en: 'Projects' },
      entries: [
        {
          name: 'nsERP',
          where: { pt: 'Sistema de gestão e loja online', en: 'Management system and online shop' },
          when: { pt: '2026 · em uso em três empresas', en: '2026 · in use at three companies' },
          about: {
            pt: 'Projeto de monografia · Laravel 12, React 19, TypeScript, MariaDB',
            en: 'Thesis project · Laravel 12, React 19, TypeScript, MariaDB',
          },
          points: [
            {
              pt: 'Usado pela LemServices, Seaview e Luxacess Bedrooms, cada uma com a sua marca.',
              en: 'Used by LemServices, Seaview and Luxacess Bedrooms, each with its own brand.',
            },
            {
              pt: 'Vendas, reservas, facturação, stock e M-Pesa; mais de 370 testes automáticos.',
              en: 'Sales, bookings, invoicing, stock and M-Pesa; more than 370 automated tests.',
            },
          ],
        },
        {
          name: 'Seaview',
          where: { pt: 'Reservas online e painel de gestão', en: 'Online bookings and management panel' },
          when: { pt: '2026 · publicado', en: '2026 · live' },
          about: {
            pt: 'Projeto para um cliente, em [seaviewapart.com](https://seaviewapart.com) · Laravel 12, React 19, TypeScript, MariaDB',
            en: 'Client project, at [seaviewapart.com](https://seaviewapart.com) · Laravel 12, React 19, TypeScript, MariaDB',
          },
          points: [
            {
              pt: 'Site em português e inglês com o preço de cada noite, conta do hóspede e pedidos de reserva sem noites duplicadas.',
              en: 'Website in Portuguese and English with a price for each night, guest accounts and booking requests with no double bookings.',
            },
            {
              pt: 'Painel com calendário, épocas e pagamentos; mais de 580 testes automáticos e 18 ataques de segurança repetidos em testes.',
              en: 'Panel with calendar, seasons and payments; more than 580 automated tests and 18 security attacks replayed as tests.',
            },
          ],
        },
        {
          name: 'Luxacess Bedrooms',
          where: { pt: 'Loja online de quartos e mobiliário', en: 'Online bedroom and furniture shop' },
          when: { pt: '2026 · terminado', en: '2026 · finished' },
          about: {
            pt: 'Projeto para um cliente, ainda por abrir ao público · Laravel 12, React 19, TypeScript, MariaDB',
            en: 'Client project, not yet open to the public · Laravel 12, React 19, TypeScript, MariaDB',
          },
          points: [
            {
              pt: 'Em português e inglês, com o mesmo stock do balcão. Confirmar o pagamento faz a venda, a factura e o recibo. Mais de 430 testes automáticos.',
              en: 'In Portuguese and English, sharing its stock with the counter. Confirming a payment creates the sale, invoice and receipt. More than 430 automated tests.',
            },
          ],
        },
        {
          name: 'EduFuturo Digital',
          where: { pt: 'Plataforma de ensino online', en: 'Online learning platform' },
          when: '2026',
          about: {
            pt: 'Projeto pessoal · Laravel 12, React 19, TypeScript, PWA',
            en: 'Personal project · Laravel 12, React 19, TypeScript, PWA',
          },
          points: [
            {
              pt: 'Quatro línguas (com changana e sena), cursos em vídeo, exercícios corrigidos, certificados, assistente de estudo e analítica da turma.',
              en: 'Four languages (with Changana and Sena), video courses, graded exercises, certificates, a study assistant and class analytics.',
            },
          ],
        },
        {
          name: 'nsEDU',
          where: { pt: 'Gestão académica', en: 'Academic management' },
          when: { pt: 'Em curso', en: 'In progress' },
          about: {
            pt: 'Em desenvolvimento · Laravel 12, React 19, TypeScript, MariaDB',
            en: 'In development · Laravel 12, React 19, TypeScript, MariaDB',
          },
          points: [
            {
              pt: 'Matrículas, inscrições com precedências e créditos, notas e pautas, propinas com recibo e portal do estudante.',
              en: 'Enrolment, registration with prerequisites and credits, grades and grade sheets, fees with receipts and a student portal.',
            },
          ],
        },
      ],
    },
    {
      title: { pt: 'Formação', en: 'Education' },
      entries: [
        {
          name: {
            pt: 'Licenciatura em Informática de Economia e Gestão',
            en: 'Degree in Computer Science for Economics and Management',
          },
          when: { pt: '4.º ano · em curso', en: '4th year · in progress' },
          about: {
            pt: 'Programação, bases de dados e sistemas de informação, com economia e contabilidade.',
            en: 'Programming, databases and information systems, with economics and accounting.',
          },
        },
        {
          name: { pt: 'Ensino Secundário', en: 'Secondary school' },
          where: { pt: 'Escola Comunitária Margarida Naseau', en: 'Margarida Naseau Community School' },
          when: { pt: '10.ª–12.ª classe', en: 'Grades 10–12' },
        },
      ],
    },
  ],

  /** Two short lists, side by side at the end. */
  lists: [
    {
      title: { pt: 'Competências', en: 'Strengths' },
      items: [
        { pt: 'Comunicação direta com clientes', en: 'Direct communication with clients' },
        { pt: 'Visão de negócio e de processo', en: 'Business and process mindset' },
        { pt: 'Autonomia do início ao lançamento', en: 'Independent from start to launch' },
      ],
    },
    {
      title: { pt: 'Áreas', en: 'Areas' },
      items: [
        { pt: 'Sistemas de gestão (ERP) e facturação', en: 'ERP systems and invoicing' },
        { pt: 'Reservas, lojas online e pagamentos', en: 'Bookings, online stores and payments' },
        { pt: 'Plataformas de ensino online', en: 'Online learning platforms' },
      ],
    },
  ],
};
