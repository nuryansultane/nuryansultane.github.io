/** nsEDU: everything the site says of it. */
export const nsedu = {
  id: 'nsedu',
  name: 'nsEDU',
  kind: { pt: 'Gestão académica', en: 'Academic management' },
  description:
    'nsEDU: gestão académica para faculdades e escolas moçambicanas, com matrículas, notas e pautas, propinas e o portal do estudante.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'nsEDU, gestão académica, por Nuryan Sultane',
    text: 'Matrículas, notas e pautas, propinas e portal do estudante',
    screen: 'media/nsedu/screen-home.webp',
  },

  /** Its place on the home page. */
  card: {
    size: 'small',
    text: {
      pt: 'Matrículas, notas e pautas, propinas e o portal do estudante, para faculdades e escolas.',
      en: 'Enrolment, grades, fees and the student portal, for universities and schools.',
    },
    note: { pt: 'Em desenvolvimento. 85+ testes.', en: 'In development. 85+ tests.' },
    sceneAlt: {
      pt: 'nsEDU num computador, numa secretaria académica: a pauta de uma disciplina',
      en: 'nsEDU on a computer in a registry office: the grade sheet of a course',
    },
  },

  intro: {
    pt: 'Sistema de gestão académica para faculdades e escolas moçambicanas. Acompanha o estudante do princípio ao fim: matrícula, inscrição, turmas, notas e pautas, propinas e o portal onde ele próprio consulta tudo.',
    en: 'An academic management system for Mozambican universities and schools. It follows each student from start to finish: enrolment, registration, classes, grades and grade sheets, fees and a portal where they check everything themselves.',
  },
  role: {
    pt: '**Em desenvolvimento**, da mesma família do nsERP. Fiz tudo: regras académicas, base de dados, API, interface e testes. [Código no GitHub](https://github.com/nuryansultane/Sistema-de-faculdade-escola).',
    en: '**In development**, from the same family as nsERP. I built all of it: academic rules, database, API, interface and tests. [Code on GitHub](https://github.com/nuryansultane/Sistema-de-faculdade-escola).',
  },
  stack: [
    'Laravel 12',
    'React 19 + TypeScript',
    'Inertia · shadcn/ui',
    'MariaDB',
    { pt: 'Ensino superior e geral', en: 'Higher and secondary education' },
  ],
  numbers: [
    { value: '37', label: { pt: 'tabelas na base de dados', en: 'database tables' } },
    { value: '41', label: { pt: 'ecrãs', en: 'screens' } },
    { value: '85+', label: { pt: 'testes automáticos', en: 'automated tests' } },
  ],
  highlights: [
    {
      pt: '**Regras académicas no código:** precedências, créditos, frequência mínima, peso do exame e pautas que não mudam depois de publicadas.',
      en: '**Academic rules in code:** prerequisites, credits, minimum attendance, exam weight and grade sheets that cannot change once published.',
    },
    {
      pt: '**Perfis e permissões:** secretaria, docentes, direcção e finanças veem só o que lhes cabe, com auditoria de cada alteração.',
      en: '**Roles and permissions:** registry, lecturers, management and finance see only what concerns them, with an audit trail of every change.',
    },
    {
      pt: '**Qualidade:** testes automáticos, PHPStan, ESLint e verificação contínua no GitHub Actions.',
      en: '**Quality:** automated tests, PHPStan, ESLint and continuous checks on GitHub Actions.',
    },
  ],

  /** The tour: a screen of the system for each step, all twice as wide as high. */
  wideScreens: true,
  steps: [
    {
      image: 'media/nsedu/screen-home',
      name: { pt: 'Início', en: 'Home' },
      text: {
        pt: 'A secretaria abre o dia com o ano lectivo em curso e os números de cada área: estudantes, matrículas e o que falta tratar.',
        en: 'The registry starts the day with the current academic year and the numbers for each area: students, enrolments and what is still pending.',
      },
    },
    {
      image: 'media/nsedu/screen-student',
      name: { pt: 'Ficha do estudante', en: 'Student record' },
      text: {
        pt: 'Tudo sobre o estudante num só lugar: matrículas, dados pessoais, encarregados e conta corrente.',
        en: 'Everything about a student in one place: enrolments, personal details, guardians and account balance.',
      },
    },
    {
      image: 'media/nsedu/screen-registration',
      name: { pt: 'Inscrição no semestre', en: 'Semester registration' },
      text: {
        pt: 'Ao escolher as disciplinas, o sistema verifica as precedências e o limite de créditos, incluindo as que estão em atraso.',
        en: 'As courses are picked, the system checks prerequisites and the credit limit, including courses carried over.',
      },
    },
    {
      image: 'media/nsedu/screen-class',
      name: { pt: 'Turmas e docentes', en: 'Classes and lecturers' },
      text: {
        pt: 'Cada disciplina da turma tem o seu docente, e os estudantes sem turma distribuem-se com um clique.',
        en: 'Each course in a class has its lecturer, and students without a class are distributed in one click.',
      },
    },
    {
      image: 'media/nsedu/screen-grades',
      name: { pt: 'Notas e pautas', en: 'Grades and grade sheets' },
      text: {
        pt: 'O docente lança as notas; a média e a situação (dispensado, admitido ou excluído) calculam-se enquanto escreve. A pauta é validada e publicada, e depois não muda.',
        en: 'Lecturers enter grades; the average and status (exempt, admitted or excluded) are worked out as they type. The grade sheet is validated and published, and then it is locked.',
      },
    },
    {
      image: 'media/nsedu/screen-fees',
      name: { pt: 'Propinas e recibos', en: 'Fees and receipts' },
      text: {
        pt: 'As propinas geram-se na inscrição. Cada pagamento (numerário, banco, M‑Pesa ou e‑Mola) salda primeiro a dívida mais antiga e sai com recibo.',
        en: 'Fees are created at registration. Each payment (cash, bank, M‑Pesa or e‑Mola) settles the oldest debt first and comes with a receipt.',
      },
    },
    {
      image: 'media/nsedu/screen-portal',
      name: { pt: 'Portal do estudante', en: 'Student portal' },
      text: {
        pt: 'O estudante entra com o número e a senha e vê as notas publicadas, o que tem por pagar e os seus recibos.',
        en: 'Students sign in with their number and password and see published grades, what they owe and their receipts.',
      },
    },
  ],
  videos: [
    { file: 'media/nsedu/demo', label: { pt: 'Vídeo · 51 s', en: 'Video · 51 s' } },
    { file: 'media/nsedu/phone-demo', onPhone: true, label: { pt: 'Telemóvel · 18 s', en: 'Phone · 18 s' } },
  ],
  watch: { pt: 'Ver vídeo do nsEDU', en: 'Watch nsEDU video' },
  /** The first screen is written in these characters before it shows. */
  code: 'const inscricao = semestre.inscrever(estudante, disciplinas); precedencias.verificar(inscricao); pauta.publicar(turma); propinas.cobrar(estudante); ',

  phone: {
    text: {
      pt: 'O estudante vê as notas, as propinas e os pedidos de documentos no seu portal; a secretaria tem as mesmas fichas à mão.',
      en: 'Students see their grades, fees and document requests in their own portal; the registry has the same records at hand.',
    },
    sceneAlt: { pt: 'nsEDU no telemóvel: o portal do estudante', en: 'nsEDU on a phone: the student portal' },
    screens: [
      { pt: 'Notas do estudante', en: "A student's grades" },
      { pt: 'Lista de estudantes', en: 'Student list' },
      { pt: 'Finanças', en: 'Finance' },
    ],
  },
};
