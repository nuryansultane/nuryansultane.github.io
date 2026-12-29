/** nsERP: everything the site says of it. */
export const nserp = {
  id: 'nserp',
  name: 'nsERP',
  kind: { pt: 'Gestão empresarial', en: 'Business management' },
  description:
    'nsERP: sistema de gestão (ERP) para pequenas e médias empresas moçambicanas, com vendas, reservas, facturação, stock, pagamentos M-Pesa e loja online.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'nsERP, sistema de gestão empresarial, por Nuryan Sultane',
    text: 'Vendas, reservas, facturação, stock e loja online',
    screen: 'media/nserp/screen-website.webp',
  },

  /** Its place on the home page. */
  card: {
    size: 'small',
    text: {
      pt: 'Vendas, reservas, facturação, stock e loja online para PME moçambicanas.',
      en: 'Sales, bookings, invoicing, stock and an online shop for Mozambican SMEs.',
    },
    note: {
      pt: 'Projeto de monografia, testado na LemServices. 370+ testes.',
      en: 'My thesis project, piloted at LemServices. 370+ tests.',
    },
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
    pt: '**Projeto de monografia**, testado na **LemServices** (empresa-piloto). Fiz tudo: análise, base de dados, API, interface e testes.',
    en: '**My thesis project**, piloted at **LemServices**. I did everything: analysis, database, API, interface and tests.',
  },
  stack: ['Laravel 12', 'React 19 + TypeScript', 'Inertia · shadcn/ui', 'MariaDB', 'M‑Pesa'],
  numbers: [
    { value: '55', label: { pt: 'tabelas na base de dados', en: 'database tables' } },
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
      image: 'media/nserp/screen-website',
      name: { pt: 'Site da empresa', en: 'Company website' },
      text: {
        pt: 'O site público da empresa, com o nome, o logótipo e as cores escolhidos na administração: sete modelos de página inicial, modo claro e escuro e versão em inglês.',
        en: 'The company’s public website, with the name, logo and colours chosen in the admin area: seven home page designs, light and dark mode and an English version.',
      },
    },
    {
      image: 'media/nserp/screen-catalogue',
      name: { pt: 'Catálogo com preços', en: 'Catalogue with prices' },
      text: {
        pt: 'Os clientes escolhem as peças no catálogo do site, ligado ao inventário, e pedem orçamento.',
        en: 'Customers pick items from the website catalogue, linked to the inventory, and ask for a quote.',
      },
    },
    {
      image: 'media/nserp/screen-overview',
      name: { pt: 'Visão geral', en: 'Overview' },
      text: {
        pt: 'O painel mostra num relance o que está por vender, entregar, facturar e receber.',
        en: 'The dashboard shows at a glance what is waiting to be sold, delivered, invoiced and collected.',
      },
    },
    {
      image: 'media/nserp/screen-products',
      name: { pt: 'Produtos e stock', en: 'Products and stock' },
      text: {
        pt: 'Produtos com preços de venda e de aluguer, as fotos e as quantidades em armazém.',
        en: 'Products with sale and rental prices, photos and the quantities in the warehouse.',
      },
    },
    {
      image: 'media/nserp/screen-quote',
      name: { pt: 'Reservas e orçamentos', en: 'Bookings and quotes' },
      text: {
        pt: 'O sistema calcula IVA, dias e totais à medida que as linhas são adicionadas.',
        en: 'The system calculates VAT, days and totals as lines are added.',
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
      image: 'media/nserp/screen-results',
      name: { pt: 'Resultados do ano', en: 'Yearly results' },
      text: {
        pt: 'Ganhos, gastos e o que falta receber, mês a mês.',
        en: 'Income, expenses and what is still owed, month by month.',
      },
    },
  ],
  videos: [
    { file: 'media/nserp/demo', label: { pt: 'Vídeo · 39 s', en: 'Video · 39 s' } },
    {
      file: 'media/nserp/phone-demo',
      onPhone: true,
      label: { pt: 'Telemóvel · 20 s', en: 'Phone · 20 s' },
    },
  ],
  watch: { pt: 'Ver vídeo do nsERP', en: 'Watch nsERP video' },
  /** The first screen is written in these characters before it shows. */
  code: 'const factura = await Facturacao.emitir({ cliente, linhas, iva: 0.16 }); Stock.saida(peca, 2); Mpesa.receber(factura.total); reserva.confirmar(); ',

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
