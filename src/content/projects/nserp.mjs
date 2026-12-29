/** nsERP: everything the site says of it. */
export const nserp = {
  id: 'nserp',
  name: 'nsERP',
  kind: { pt: 'Gestão empresarial', en: 'Business management' },
  description:
    'nsERP: sistema de gestão (ERP) em uso em três empresas moçambicanas, com vendas, reservas, facturação, stock, pagamentos M-Pesa e loja online.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'nsERP, sistema de gestão empresarial, por Nuryan Sultane',
    text: 'Um sistema de gestão, em uso em três empresas',
    screen: 'media/nserp/screen-overview.webp',
  },

  /** Its place on the home page. */
  card: {
    text: {
      pt: 'Vendas, reservas, facturas, compras, stock e loja online num só sistema, já usado por três empresas, cada uma com a sua marca.',
      en: 'Sales, bookings, invoices, purchasing, stock and an online shop in one system, already used by three companies, each with its own brand.',
    },
    facts: [
      {
        name: { pt: 'Feito com', en: 'Built with' },
        value: { pt: 'Laravel, React e TypeScript', en: 'Laravel, React and TypeScript' },
      },
      { name: { pt: 'Testes automáticos', en: 'Automated tests' }, value: '370+' },
      {
        name: { pt: 'Origem', en: 'Started as' },
        value: { pt: 'O meu projeto de monografia', en: 'My thesis project' },
      },
    ],
    sceneAlt: {
      pt: 'nsERP num portátil, num armazém de aluguer para eventos: os resultados do ano',
      en: 'nsERP on a laptop in an event-hire warehouse: the results of the year',
    },
  },

  intro: {
    pt: 'Sistema de gestão (ERP) para pequenas e médias empresas moçambicanas. Junta num só lugar o que antes estava em folhas de cálculo e cadernos: vendas, reservas, facturação, compras e stock.',
    en: 'A management system (ERP) for small and medium Mozambican businesses. It brings together what used to live in spreadsheets and notebooks: sales, bookings, invoicing, purchasing and stock.',
  },
  role: {
    pt: '**Em uso em três empresas:** [LemServices](projeto-lemservices.html), [Seaview](projeto-seaview.html) e [Luxacess Bedrooms](projeto-luxacess.html). Nasceu como projeto de monografia e fiz tudo: análise, base de dados, API, interface e testes.',
    en: '**In use at three companies:** [LemServices](projeto-lemservices.html), [Seaview](projeto-seaview.html) and [Luxacess Bedrooms](projeto-luxacess.html). It began as my thesis project and I did everything: analysis, database, API, interface and tests.',
  },
  stack: ['Laravel 12', 'React 19 + TypeScript', 'Inertia · shadcn/ui', 'MariaDB', 'M‑Pesa'],
  numbers: [
    { value: '3', label: { pt: 'empresas que o usam', en: 'companies using it' } },
    { value: '102', label: { pt: 'ecrãs', en: 'screens' } },
    { value: '370+', label: { pt: 'testes automáticos', en: 'automated tests' } },
  ],
  highlights: [
    {
      pt: '**Uma empresa por instalação:** nome, logótipo, cores e textos mudam-se na administração, sem tocar no código.',
      en: '**One company per install:** name, logo, colours and copy are changed in the admin, without touching code.',
    },
    {
      pt: '**Facturação completa:** notas de crédito, pagamentos por M‑Pesa ligados à factura e auditoria de cada ação.',
      en: '**Full invoicing:** credit notes, M‑Pesa payments linked to the invoice and an audit trail of every action.',
    },
    {
      pt: '**Qualidade e segurança:** testes automáticos, PHPStan, ESLint e verificação contínua no GitHub Actions, com cabeçalhos de segurança e limites contra ataques à senha.',
      en: '**Quality and security:** automated tests, PHPStan, ESLint and continuous checks on GitHub Actions, with security headers and limits against password attacks.',
    },
  ],

  /** The tour: a screen of the system for each step, all twice as wide as high. */
  wideScreens: true,
  steps: [
    {
      image: 'media/nserp/screen-overview',
      name: { pt: 'Visão geral', en: 'Overview' },
      text: {
        pt: 'O painel mostra num relance o que está por vender, entregar, facturar e receber.',
        en: 'The dashboard shows at a glance what is waiting to be sold, delivered, invoiced and collected.',
      },
    },
    {
      image: 'media/nserp/screen-sale',
      name: { pt: 'Vendas', en: 'Sales' },
      text: {
        pt: 'Do pedido à entrega e à factura. Cada venda guarda as linhas com IVA, as datas, as notas e o histórico.',
        en: 'From the order to the delivery and the invoice. Each sale keeps its lines with VAT, its dates, notes and history.',
      },
    },
    {
      image: 'media/nserp/screen-invoices',
      name: { pt: 'Facturas a clientes', en: 'Customer invoices' },
      text: {
        pt: 'O vencimento e o estado de cada factura, com filtros e exportação para Excel.',
        en: 'The due date and status of every invoice, with filters and an Excel export.',
      },
    },
    {
      image: 'media/nserp/screen-mpesa',
      name: { pt: 'Pagamentos por M‑Pesa', en: 'M‑Pesa payments' },
      text: {
        pt: 'Cada pagamento fica ligado à factura, que fecha sozinha quando fica saldada. O comprovativo sai pronto a imprimir.',
        en: 'Each payment is linked to its invoice, which closes itself once fully paid. The receipt comes out ready to print.',
      },
    },
    {
      image: 'media/nserp/screen-stock',
      name: { pt: 'Produtos e stock', en: 'Products and stock' },
      text: {
        pt: 'Produtos, serviços e matérias-primas, com o preço de venda, a categoria e a quantidade em armazém.',
        en: 'Products, services and raw materials, with the sale price, the category and the quantity in the warehouse.',
      },
    },
    {
      image: 'media/nserp/screen-results',
      name: { pt: 'Resultados do ano', en: 'Yearly results' },
      text: {
        pt: 'Ganhos, gastos e o que falta receber, mês a mês.',
        en: 'Income, expenses and what is still owed, month by month.',
      },
    },
    {
      image: 'media/nserp/screen-company',
      name: { pt: 'A marca de cada empresa', en: 'Each company’s brand' },
      text: {
        pt: 'O nome, o logótipo e os dados mudam-se aqui e passam para os documentos, o site e o menu do sistema.',
        en: 'The name, the logo and the details are changed here and carry over to the documents, the website and the menu.',
      },
    },
  ],
  videos: [{ file: 'media/nserp/demo', label: { pt: 'Vídeo · 28 s', en: 'Video · 28 s' } }],
  watch: { pt: 'Ver vídeo do nsERP', en: 'Watch nsERP video' },
  /** The first screen is written in these characters before it shows. */
  code: 'const factura = await Facturacao.emitir({ cliente, linhas, iva: 0.16 }); Stock.saida(peca, 2); Mpesa.receber(factura.total); reserva.confirmar(); ',

  /** Who uses it, and for what. */
  companies: {
    title: { pt: 'Em uso em três empresas', en: 'In use at three companies' },
    text: {
      pt: 'Cada empresa tem a sua instalação, com a sua marca e só os módulos de que precisa.',
      en: 'Each company has its own installation, with its own brand and only the modules it needs.',
    },
    list: [
      {
        project: 'lemservices',
        text: {
          pt: 'Reservas por data, entregas e recolhas, material em armazém e facturas. Foi a primeira a usá-lo.',
          en: 'Bookings by date, deliveries and returns, warehouse equipment and invoices. It was the first to use it.',
        },
      },
      {
        project: 'seaview',
        text: {
          pt: 'O painel da recepção: o calendário de ocupação, os preços por época, os pagamentos e o check-in.',
          en: 'The front desk panel: the occupancy calendar, seasonal prices, payments and check-in.',
        },
      },
      {
        project: 'luxacess',
        text: {
          pt: 'Os pedidos da loja online, o stock partilhado com o balcão, as facturas e os recibos.',
          en: 'Orders from the online shop, stock shared with the shop floor, invoices and receipts.',
        },
      },
    ],
  },

  phone: {
    text: {
      pt: 'O painel cabe no bolso: as tabelas passam a fichas, uma por documento, e o cliente vê o catálogo como numa app.',
      en: 'The panel fits in a pocket: tables turn into cards, one per document, and customers see the catalogue as they would in an app.',
    },
    sceneAlt: {
      pt: 'nsERP no telemóvel: os resultados do ano',
      en: 'nsERP on a phone: the results of the year',
    },
    screens: [
      { pt: 'Painel do dia', en: 'The day at a glance' },
      { pt: 'Facturas a clientes', en: 'Customer invoices' },
      { pt: 'Catálogo para os clientes', en: 'Catalogue for customers' },
    ],
  },
};
