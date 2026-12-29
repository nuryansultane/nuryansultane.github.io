/** Seaview: everything the site says of it. */
export const seaview = {
  id: 'seaview',
  name: 'Seaview',
  kind: { pt: 'Reservas directas', en: 'Direct bookings' },
  description:
    'Seaview: site de reservas directas em português e inglês e painel de gestão de apartamentos com serviços de hotel, publicado em seaviewapart.com.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'Seaview, site de reservas directas e painel de gestão, por Nuryan Sultane',
    text: 'Site de reservas e painel de gestão, publicado para um cliente',
    screen: 'media/seaview/screen-home.webp',
  },

  /** Its place on the home page. */
  card: {
    size: 'large',
    text: {
      pt: 'Site de reservas em português e inglês e o painel da recepção. Cada noite de cada apartamento só se ocupa uma vez, mesmo com duas pessoas a reservar ao mesmo tempo.',
      en: 'A booking website in Portuguese and English and the front desk panel. Each night of each apartment can only be taken once, even when two people book at the same moment.',
    },
    status: {
      pt: 'Publicado em [seaviewapart.com](https://seaviewapart.com)',
      en: 'Live at [seaviewapart.com](https://seaviewapart.com)',
    },
    tests: '580+',
    security: { pt: '18 ataques repetidos em testes', en: '18 attacks replayed as tests' },
    sceneAlt: {
      pt: 'Seaview num portátil, numa varanda sobre o mar: a página inicial',
      en: 'Seaview on a laptop on a balcony over the sea: the home page',
    },
  },

  intro: {
    pt: 'Site de reservas directas e painel de gestão para apartamentos com serviços de hotel em Moçambique. O hóspede escolhe as datas, vê o preço de cada noite e pede a reserva; a recepção confirma, recebe e faz o check-in no painel.',
    en: 'A direct-booking website and management panel for serviced apartments in Mozambique. Guests choose their dates, see the price of each night and request the booking; the front desk confirms it, takes payment and checks guests in from the panel.',
  },
  role: {
    pt: '**Projeto para um cliente**, publicado em [seaviewapart.com](https://seaviewapart.com). Fiz tudo: análise, base de dados, motor de preços, interface, testes, segurança e publicação.',
    en: '**Client project**, live at [seaviewapart.com](https://seaviewapart.com). I did everything: analysis, database, pricing engine, interface, tests, security and deployment.',
  },
  stack: [
    'Laravel 12',
    'React 19 + TypeScript',
    'Inertia · Tailwind 4',
    'MariaDB',
    { pt: 'Português e inglês', en: 'Portuguese and English' },
  ],
  website: { address: 'https://seaviewapart.com', label: { pt: 'Abrir o site', en: 'Open the site' } },
  numbers: [
    { value: '64', label: { pt: 'tabelas na base de dados', en: 'database tables' } },
    { value: '49', label: { pt: 'ecrãs', en: 'screens' } },
    { value: '580+', label: { pt: 'testes automáticos', en: 'automated tests' } },
  ],
  highlights: [
    {
      pt: '**Sem reservas duplicadas:** cada noite de cada apartamento só se ocupa uma vez, mesmo com duas pessoas a reservar ao mesmo tempo.',
      en: '**No double bookings:** each night of each apartment can only be taken once, even when two people book at the same moment.',
    },
    {
      pt: '**Segurança testada como um atacante:** 18 ataques repetidos em testes, um código por e-mail na entrada do painel e o painel num endereço próprio.',
      en: '**Security tested like an attacker:** 18 attacks replayed as tests, an email code to sign in to the panel, and the panel on its own address.',
    },
    {
      pt: '**Pronto para o Google:** português e inglês com hreflang, dados estruturados, sitemap e os avisos do Search Console corrigidos.',
      en: '**Ready for Google:** Portuguese and English with hreflang, structured data, a sitemap and the Search Console warnings fixed.',
    },
  ],

  /** The tour: a screen of the system for each step, all twice as wide as high. */
  wideScreens: true,
  steps: [
    {
      image: 'media/seaview/screen-home',
      name: { pt: 'Página inicial', en: 'Home' },
      text: {
        pt: 'A fotografia do mar, a pesquisa por destino, datas e hóspedes, e o botão de reservar sempre à mão.',
        en: 'The sea photo, the search by destination, dates and guests, and the booking button always at hand.',
      },
    },
    {
      image: 'media/seaview/screen-search',
      name: { pt: 'Pesquisa por datas', en: 'Search by dates' },
      text: {
        pt: 'Os apartamentos livres nas datas escolhidas, com o preço total da estadia calculado no servidor e filtros por cancelamento, pequeno-almoço e acessibilidade.',
        en: 'The apartments free on the chosen dates, with the total price of the stay worked out on the server and filters for free cancellation, breakfast and accessibility.',
      },
    },
    {
      image: 'media/seaview/screen-apartment',
      name: { pt: 'Apartamento', en: 'Apartment' },
      text: {
        pt: 'As fotografias e os vídeos, o que vem incluído na estadia e um calendário com o preço de cada noite. Quem reserva confirma o e-mail com um código de 6 algarismos.',
        en: 'Photos and videos, what the stay includes and a calendar with the price of each night. Whoever books confirms their email with a 6-digit code.',
      },
    },
    {
      image: 'media/seaview/screen-panel',
      name: { pt: 'Painel da recepção', en: 'Front desk panel' },
      text: {
        pt: 'Chegadas e saídas do dia, ocupação, o que falta receber e atalhos para o que o hotel muda no site, pensado para quem não é de informática.',
        en: 'The day’s arrivals and departures, occupancy, what is still to be received and shortcuts to what the hotel changes on the site, made for non-technical staff.',
      },
    },
    {
      image: 'media/seaview/screen-calendar',
      name: { pt: 'Calendário de ocupação', en: 'Occupancy calendar' },
      text: {
        pt: 'Cada unidade, noite a noite: reservas confirmadas, por pagar, alojadas e bloqueios. Duas pessoas nunca conseguem ocupar a mesma noite.',
        en: 'Each unit, night by night: confirmed, unpaid and checked-in bookings and blocks. Two people can never take the same night.',
      },
    },
    {
      image: 'media/seaview/screen-booking',
      name: { pt: 'Ficha da reserva', en: 'Booking sheet' },
      text: {
        pt: 'Check-in, não compareceu, cancelamento e o voucher em PDF; os pagamentos e cada mudança ficam na auditoria.',
        en: 'Check-in, no-show, cancellation and the PDF voucher; payments and every change are kept in the audit log.',
      },
    },
    {
      image: 'media/seaview/screen-rates',
      name: { pt: 'Preços e épocas', en: 'Rates and seasons' },
      text: {
        pt: 'O preço por noite de cada apartamento, de domingo a quinta e ao fim de semana, em cada época: o hotel muda-o no painel, sem tocar no código.',
        en: 'Each apartment’s nightly price, weeknights and weekends, in every season: the hotel changes it in the panel, without touching the code.',
      },
    },
  ],
  videos: [
    { file: 'media/seaview/demo', label: { pt: 'Vídeo · 26 s', en: 'Video · 26 s' } },
    {
      file: 'media/seaview/phone-demo',
      onPhone: true,
      label: { pt: 'Telemóvel · 13 s', en: 'Phone · 13 s' },
    },
  ],
  watch: { pt: 'Ver vídeo do Seaview', en: 'Watch Seaview video' },
  /** The first screen is written in these characters before it shows. */
  code: "const reserva = await Booking.request({ checkin: '2026-12-18', checkout: '2026-12-21', adults: 2 }); UnitNights.hold(apartment, 15); GuestEmail.sendCode(guest); ",

  phone: {
    text: {
      pt: 'O apartamento, as datas e o pedido ficam à distância do polegar, com a pesquisa e as reservas num menu em baixo.',
      en: 'The apartment, the dates and the request are all within reach of the thumb, with search and bookings in a menu at the bottom.',
    },
    sceneAlt: { pt: 'Seaview no telemóvel: a página inicial', en: 'Seaview on a phone: the home page' },
    screens: [
      { pt: 'O apartamento', en: 'The apartment' },
      { pt: 'Experiências', en: 'Experiences' },
      { pt: 'Serviços', en: 'Services' },
    ],
  },
};
