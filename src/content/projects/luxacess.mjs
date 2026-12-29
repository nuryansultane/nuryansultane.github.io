/** Luxacess Bedrooms: everything the site says of it. */
export const luxacess = {
  id: 'luxacess',
  name: 'Luxacess Bedrooms',
  kind: { pt: 'Loja online', en: 'Online shop' },
  description:
    'Luxacess Bedrooms: loja online de quartos e mobiliário em português e inglês, com cesto, conta de cliente e um painel de gestão que trata do pedido à factura.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'Luxacess Bedrooms, loja online e painel de gestão, por Nuryan Sultane',
    text: 'Loja de quartos e mobiliário, do cesto à factura',
    screen: 'media/luxacess/screen-home.webp',
  },

  /** Its place on the home page. */
  card: {
    size: 'large',
    text: {
      pt: 'Loja de quartos e mobiliário em português e inglês. O site e o balcão usam o mesmo stock, e o painel leva cada pedido até à factura.',
      en: 'A bedroom and furniture shop in Portuguese and English. The website and the shop floor share the same stock, and the panel takes each order through to the invoice.',
    },
    status: { pt: 'Terminada, por abrir ao público', en: 'Finished, not yet open to the public' },
    tests: '430+',
    security: { pt: '41 ameaças estudadas', en: '41 threats studied' },
    sceneAlt: {
      pt: 'Luxacess Bedrooms num portátil, num quarto: as peças da loja',
      en: 'Luxacess Bedrooms on a laptop in a bedroom: the pieces in the shop',
    },
  },

  intro: {
    pt: 'Loja online de quartos e mobiliário, com o painel que a gere. O cliente escolhe as peças, junta-as ao cesto e confirma o pedido com um código no e-mail; a equipa recebe-o no painel e trata do pagamento, da factura e da entrega.',
    en: 'An online shop for bedrooms and furniture, with the panel that runs it. Customers pick their pieces, add them to the cart and confirm the order with a code sent by email; the team receives it in the panel and handles payment, invoice and delivery.',
  },
  role: {
    pt: '**Projeto para um cliente**, terminado e ainda por abrir ao público: as capturas mostram dados de demonstração. Fiz tudo; o painel é uma versão do meu [nsERP](projeto-nserp.html).',
    en: '**Client project**, finished and not yet open to the public: the screenshots show demo data. I built all of it; the panel is a version of my [nsERP](projeto-nserp.html).',
  },
  stack: [
    'Laravel 12',
    'React 19 + TypeScript',
    'Inertia · Tailwind 4',
    'MariaDB',
    { pt: 'Português e inglês', en: 'Portuguese and English' },
  ],
  numbers: [
    { value: '50', label: { pt: 'tabelas na base de dados', en: 'database tables' } },
    { value: '84', label: { pt: 'ecrãs, com os do painel', en: 'screens, panel included' } },
    { value: '430+', label: { pt: 'testes automáticos', en: 'automated tests' } },
  ],
  highlights: [
    {
      pt: '**A última peça vende-se uma só vez:** o site e o balcão usam o mesmo stock, e as peças de um pedido ficam guardadas até ao prazo de pagamento.',
      en: '**The last piece is sold only once:** the website and the shop floor share the same stock, and the pieces in an order are held until the payment deadline.',
    },
    {
      pt: '**Do pedido à factura:** confirmar o pagamento faz a venda, a factura e o recibo, e o cliente recebe o PDF por e-mail.',
      en: '**From order to invoice:** confirming the payment creates the sale, the invoice and the receipt, and the customer gets the PDF by email.',
    },
    {
      pt: '**Segurança pensada como um atacante:** 41 ameaças estudadas, com os ataques repetidos em testes automáticos.',
      en: '**Security designed like an attacker:** 41 threats studied, with the attacks replayed as automated tests.',
    },
  ],

  /** The tour: a screen of the system for each step, all twice as wide as high. */
  wideScreens: true,
  steps: [
    {
      image: 'media/luxacess/screen-home',
      name: { pt: 'Página inicial', en: 'Home' },
      text: {
        pt: 'A abertura em ecrã inteiro, as divisões da casa e as novidades. As fotografias e os textos mudam-se no painel.',
        en: 'A full-screen opening, the rooms of the house and what is new. Photos and copy are changed in the panel.',
      },
    },
    {
      image: 'media/luxacess/screen-pieces',
      name: { pt: 'As peças', en: 'The pieces' },
      text: {
        pt: 'Por categoria, com filtros por material e disponibilidade. Cada cartão diz o preço, quantas opções há e o que está a acabar.',
        en: 'By category, with filters for material and availability. Each card shows the price, how many options there are and what is running out.',
      },
    },
    {
      image: 'media/luxacess/screen-piece',
      name: { pt: 'A peça', en: 'Product page' },
      text: {
        pt: 'As fotografias, as medidas e os cuidados. Cada tamanho tem o seu preço, com IVA, e o seu stock ou prazo de fabrico.',
        en: 'Photos, measurements and care. Each size has its own price, VAT included, and its own stock or production time.',
      },
    },
    {
      image: 'media/luxacess/screen-checkout',
      name: { pt: 'Finalizar a compra', en: 'Checkout' },
      text: {
        pt: 'Os dados, a entrega por zonas e o pagamento numa só página. Um código de 6 algarismos no e-mail confirma o pedido, sem senhas.',
        en: 'Details, delivery by area and payment on a single page. A 6-digit code sent by email confirms the order, with no passwords.',
      },
    },
    {
      image: 'media/luxacess/screen-orders',
      name: { pt: 'Pedidos da loja', en: 'Shop orders' },
      text: {
        pt: 'A equipa vê cada pedido pelo estado: por pagar, pago, em preparação, a caminho ou entregue.',
        en: 'The team sees every order by status: unpaid, paid, being prepared, on its way or delivered.',
      },
    },
    {
      image: 'media/luxacess/screen-order',
      name: { pt: 'Ficha do pedido', en: 'Order sheet' },
      text: {
        pt: 'Confirmar o pagamento faz a venda, a factura e o recibo. Sem pagamento dentro do prazo, o pedido cancela-se sozinho.',
        en: 'Confirming the payment creates the sale, the invoice and the receipt. If it is not paid in time, the order cancels itself.',
      },
    },
    {
      image: 'media/luxacess/screen-photos',
      name: { pt: 'Fotografias da loja', en: 'Shop photos' },
      text: {
        pt: 'O cliente troca as fotografias e os textos sozinho, também no telemóvel; cada imagem fica pronta em quatro tamanhos.',
        en: 'The client changes photos and copy without help, from a phone too; every image is prepared in four sizes.',
      },
    },
  ],
  videos: [
    { file: 'media/luxacess/demo', label: { pt: 'Vídeo · 31 s', en: 'Video · 31 s' } },
    {
      file: 'media/luxacess/phone-demo',
      onPhone: true,
      label: { pt: 'Telemóvel · 14 s', en: 'Phone · 14 s' },
    },
  ],
  watch: { pt: 'Ver vídeo da Luxacess Bedrooms', en: 'Watch Luxacess Bedrooms video' },
  /** The first screen is written in these characters before it shows. */
  code: "const pedido = await Checkout.enviar({ cesto, codigo, entrega: 'Maputo' }); StockLoja.guardar(pedido); PedidosLoja.confirmarPagamento(pedido); Factura.enviarPdf(cliente); ",

  phone: {
    text: {
      pt: 'Escolher a peça, juntar ao cesto e finalizar a compra, sem sair do ecrã do telemóvel.',
      en: "Choose the piece, add it to the cart and check out, all from the phone's screen.",
    },
    sceneAlt: {
      pt: 'Luxacess Bedrooms no telemóvel: a página de uma cama',
      en: 'Luxacess Bedrooms on a phone: the page of a bed',
    },
    screens: [
      { pt: 'Os quartos', en: 'Bedrooms' },
      { pt: 'A peça no cesto', en: 'In the cart' },
      { pt: 'Finalizar a compra', en: 'Checkout' },
    ],
  },
};
