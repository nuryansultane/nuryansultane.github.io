/** LemServices, the first company to use nsERP: everything the site says of it. */
export const lemservices = {
  id: 'lemservices',
  name: 'LemServices',
  kind: { pt: 'Aluguer para eventos', en: 'Event hire' },
  description:
    'LemServices: site com catálogo de aluguer para eventos e o painel das reservas, do stock e das facturas. Foi a primeira empresa a usar o nsERP.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'LemServices, aluguer para eventos com o nsERP, por Nuryan Sultane',
    text: 'Aluguer para eventos, do catálogo à factura',
    screen: 'media/lemservices/screen-website.webp',
  },

  /** Its place on the home page. */
  card: {
    text: {
      pt: 'Mobiliário e tendas para eventos: o site com catálogo, as reservas por data e as facturas.',
      en: 'Furniture and tents for events: a website with a catalogue, bookings by date and invoices.',
    },
    note: { pt: 'A primeira empresa a usar o nsERP.', en: 'The first company to use nsERP.' },
  },

  intro: {
    pt: 'A LemServices aluga mobiliário, tendas e decoração para eventos, com a marca LemServ. No site, o cliente escolhe as peças e as datas e pede a reserva; no painel, a equipa confirma, entrega, recolhe e factura.',
    en: 'LemServices hires out furniture, tents and decoration for events under the LemServ brand. On the website, customers choose their pieces and dates and request the booking; in the panel, the team confirms, delivers, collects and invoices.',
  },
  role: {
    pt: '**A empresa-piloto** do [nsERP](projeto-nserp.html), o meu projeto de monografia. Fiz tudo: o site, o painel e a marca nos dois. As capturas mostram dados de demonstração.',
    en: '**The pilot company** of [nsERP](projeto-nserp.html), my thesis project. I built all of it: the website, the panel and the brand across both. The screenshots show demo data.',
  },
  stack: ['Laravel 12', 'React 19 + TypeScript', 'Inertia · shadcn/ui', 'MariaDB', 'M‑Pesa'],
  numbers: [
    {
      value: { pt: '1.ª', en: '1st' },
      label: { pt: 'empresa a usar o nsERP', en: 'company to use nsERP' },
    },
    {
      value: '4',
      label: {
        pt: 'fases de uma reserva, do pedido à devolução',
        en: 'stages of a booking, request to return',
      },
    },
    { value: '370+', label: { pt: 'testes automáticos no nsERP', en: 'automated tests in nsERP' } },
  ],
  highlights: [
    {
      pt: '**O stock segue as datas:** o que está confirmado para um evento deixa de estar livre nesses dias, e volta quando é devolvido.',
      en: '**Stock follows the dates:** what is confirmed for an event is no longer free on those days, and comes back once it is returned.',
    },
    {
      pt: '**Tudo numa só conta:** os dias, as quantidades, a montagem, o transporte e o IVA somam-se na mesma reserva.',
      en: '**A single total:** days, quantities, set-up, transport and VAT all add up in the same booking.',
    },
    {
      pt: '**O cliente começa sozinho:** vê os preços por dia, escolhe as datas e envia o pedido, que a equipa confirma.',
      en: '**Customers start on their own:** they see the daily prices, choose the dates and send a request for the team to confirm.',
    },
  ],

  /** The tour: a screen of the system for each step, all twice as wide as high. */
  wideScreens: true,
  steps: [
    {
      image: 'media/lemservices/screen-website',
      name: { pt: 'Site da empresa', en: 'Company website' },
      text: {
        pt: 'O site público com a marca LemServ. As fotografias, os textos e as cores mudam-se no painel, sem tocar no código.',
        en: 'The public website under the LemServ brand. Photos, copy and colours are changed in the panel, without touching the code.',
      },
    },
    {
      image: 'media/lemservices/screen-catalogue',
      name: { pt: 'Catálogo com preços', en: 'Catalogue with prices' },
      text: {
        pt: 'Sofás, tendas e mesas com o preço por dia, ligados ao inventário. O cliente junta as peças e pede a reserva.',
        en: 'Sofas, tents and tables with their daily price, linked to the inventory. Customers add the pieces and request the booking.',
      },
    },
    {
      image: 'media/lemservices/screen-booking',
      name: { pt: 'A reserva de um evento', en: 'Booking an event' },
      text: {
        pt: 'Cada peça com a quantidade e os dias, a montagem e o transporte. O sistema calcula o IVA e o total.',
        en: 'Each piece with its quantity and days, plus set-up and transport. The system works out the VAT and the total.',
      },
    },
    {
      image: 'media/lemservices/screen-stock',
      name: { pt: 'Material em armazém', en: 'Equipment in the warehouse' },
      text: {
        pt: 'O que existe, o que está alugado e o que falta devolver, com a disponibilidade em cada data.',
        en: 'What there is, what is out on hire and what is still to be returned, with availability on any date.',
      },
    },
    {
      image: 'media/lemservices/screen-overview',
      name: { pt: 'Visão geral', en: 'Overview' },
      text: {
        pt: 'Os pedidos por confirmar, as entregas dos próximos dias e o que falta receber, num só ecrã.',
        en: 'Requests to confirm, deliveries over the next few days and what is still owed, on one screen.',
      },
    },
    {
      image: 'media/lemservices/screen-results',
      name: { pt: 'Resultados do ano', en: 'Yearly results' },
      text: {
        pt: 'Ganhos e gastos mês a mês, e o que rende cada peça.',
        en: 'Income and expenses month by month, and what each piece brings in.',
      },
    },
  ],
  videos: [
    { file: 'media/lemservices/demo', label: { pt: 'Vídeo · 39 s', en: 'Video · 39 s' } },
    {
      file: 'media/lemservices/phone-demo',
      onPhone: true,
      label: { pt: 'Telemóvel · 20 s', en: 'Phone · 20 s' },
    },
  ],
  watch: { pt: 'Ver vídeo da LemServices', en: 'Watch LemServices video' },
  /** The first screen is written in these characters before it shows. */
  code: "const reserva = await Reserva.pedir({ pecas, inicio: '2026-12-11', fim: '2026-12-13' }); Disponibilidade.guardar(reserva); Entrega.marcar(reserva); Stock.devolver(reserva); ",

  phone: {
    text: {
      pt: 'Quem aluga vê o catálogo e as fotografias dos eventos; a equipa vê as reservas, com a data, o local e o total.',
      en: 'Customers see the catalogue and photos of past events; the team sees the bookings, with date, place and total.',
    },
    sceneAlt: {
      pt: 'LemServices no telemóvel, num jardim preparado para um evento: a página inicial',
      en: 'LemServices on a phone in a garden set up for an event: the home page',
    },
    screens: [
      { pt: 'O catálogo', en: 'The catalogue' },
      { pt: 'Os eventos', en: 'The events' },
      { pt: 'As reservas', en: 'The bookings' },
    ],
  },
};
