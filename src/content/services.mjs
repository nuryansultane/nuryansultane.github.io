/** What can be asked for, with the projects where each thing was already done, and how the work goes. */
export const services = {
  title: { pt: 'Serviços · Nuryan Sultane', en: 'Services · Nuryan Sultane' },
  description:
    'Sistemas de gestão, aplicações web, sites e lojas online e integrações como o M-Pesa, da ideia à publicação, com Laravel, React e TypeScript.',
  heading: { pt: 'Serviços e processo', en: 'Services and process' },
  name: { pt: 'Serviços', en: 'Services' },
  summary: { pt: 'Como posso ajudar', en: 'How I can help' },
  /** The line about this page at the end of the others. */
  teaser: {
    pt: 'Sistemas de gestão, aplicações web, lojas online e integrações.',
    en: 'Management systems, web applications, online stores and integrations.',
  },
  examples: { pt: 'Exemplos', en: 'Examples' },
  request: { pt: 'Pedir orçamento', en: 'Request a quote' },

  /** `subject` is the kind of project the contact form opens with. */
  list: [
    {
      name: { pt: 'Sistemas de gestão', en: 'Management systems' },
      text: {
        pt: 'ERPs à medida: vendas, facturação, stock, reservas e relatórios.',
        en: 'Custom ERPs: sales, invoicing, stock, bookings and reports.',
      },
      subject: 'sistema',
      photo: { project: 'nserp' },
      projects: ['nserp', 'lemservices', 'nsedu'],
    },
    {
      name: { pt: 'Aplicações web', en: 'Web applications' },
      text: {
        pt: 'Plataformas completas com Laravel e React, prontas para muitos utilizadores.',
        en: 'Complete platforms with Laravel and React, ready for many users.',
      },
      subject: 'aplicacao',
      photo: { project: 'edufuturo' },
      projects: ['edufuturo'],
    },
    {
      name: { pt: 'Sites e lojas online', en: 'Websites and online stores' },
      text: {
        pt: 'Sites rápidos e lojas ligadas ao stock, com pedidos e pagamentos.',
        en: 'Fast websites and stores linked to stock, with orders and payments.',
      },
      subject: 'site',
      photo: { project: 'luxacess' },
      projects: ['luxacess', 'seaview'],
    },
    {
      name: { pt: 'APIs e integrações', en: 'APIs and integrations' },
      text: {
        pt: 'Pagamentos por M‑Pesa, exportações e ligação a outros sistemas.',
        en: 'M‑Pesa payments, exports and connections to other systems.',
      },
      subject: 'integracao',
      photo: { project: 'nserp', image: { file: 'media/nserp/receipt.webp', width: 544, height: 335 } },
      projects: ['nserp'],
    },
  ],

  process: {
    name: { pt: 'Processo', en: 'Process' },
    summary: { pt: 'Da ideia à publicação', en: 'From idea to launch' },
    steps: [
      {
        name: { pt: 'Perceber o negócio', en: 'Understand the business' },
        when: { pt: 'Semana 1', en: 'Week 1' },
        text: {
          pt: 'Começo pelas pessoas e pelo processo: o que se vende, como se factura, onde se perde tempo. Sai daqui uma lista clara do que o sistema tem de fazer.',
          en: 'I start with the people and the process: what is sold, how it is invoiced, where time gets lost. The result is a clear list of what the system must do.',
        },
        example: {
          caption: { pt: 'O que o nsERP tinha de fazer', en: 'What nsERP had to do' },
          checks: [
            { pt: 'Vendas e reservas num só lugar', en: 'Sales and bookings in one place' },
            { pt: 'Factura com IVA automático', en: 'Invoices with automatic VAT' },
            { pt: 'Pagamentos por M-Pesa', en: 'M-Pesa payments' },
            { pt: 'Relatórios do mês', en: 'Monthly reports' },
            { pt: 'Funciona no telemóvel', en: 'Works on the phone' },
          ],
        },
      },
      {
        name: { pt: 'Desenhar os dados', en: 'Design the data' },
        when: { pt: 'Antes do 1.º ecrã', en: 'Before the 1st screen' },
        text: {
          pt: 'Modelo a base de dados antes de desenhar ecrãs. Tabelas, relações e regras certas evitam erros caros mais tarde.',
          en: 'I model the database before designing screens. The right tables, relations and rules avoid costly mistakes later.',
        },
        example: {
          caption: { pt: 'Três tabelas do nsERP', en: 'Three nsERP tables' },
          tables: [
            { name: 'reservas', columns: ['data_evento', 'estado'] },
            { name: 'facturas', columns: ['terceiro_id', 'total_iva', 'estado'] },
            { name: 'pagamentos', columns: ['metodo', 'valor'] },
          ],
        },
      },
      {
        name: { pt: 'Construir e testar', en: 'Build and test' },
        when: 'Laravel · React · TS',
        text: {
          pt: 'Laravel no servidor, React e TypeScript na interface. Cada regra importante tem um teste automático.',
          en: 'Laravel on the server, React and TypeScript on the interface. Every important rule has an automated test.',
        },
        example: {
          caption: { pt: 'Quatro dos 370 testes do nsERP', en: 'Four of nsERP’s 370 tests' },
          checks: [
            { pt: 'Não se credita mais do que a factura', en: 'You cannot credit more than the invoice' },
            { pt: 'Não valida uma factura sem linhas', en: 'An invoice with no lines is rejected' },
            {
              pt: 'Um pagamento parcial e depois total passa a paga',
              en: 'A part payment, then the rest, marks it paid',
            },
            {
              pt: 'Mexer no cliente de uma factura é detectado',
              en: 'Changing the client on an invoice is detected',
            },
          ],
        },
      },
      {
        name: { pt: 'Publicar e acompanhar', en: 'Launch and support' },
        when: { pt: 'E depois', en: 'Then' },
        text: {
          pt: 'Publico, formo a equipa que vai usar o sistema e continuo por perto para ajustar o que for preciso.',
          en: 'I launch it, train the team who will use it and stay close to adjust whatever is needed.',
        },
        example: {
          caption: { pt: 'O Seaview, publicado', en: 'Seaview, live' },
          image: 'media/seaview/screen-home',
        },
      },
    ],
  },
};
