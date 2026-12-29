/** EduFuturo: everything the site says of it. */
export const edufuturo = {
  id: 'edufuturo',
  name: 'EduFuturo',
  fullName: 'EduFuturo Digital',
  kind: { pt: 'Ensino online', en: 'Online learning' },
  description:
    'EduFuturo Digital: plataforma de ensino online para Moçambique, em quatro línguas, com áreas para alunos, instrutores e administradores.',
  /** The picture of a shared link (npm run share-images). */
  share: {
    alt: 'EduFuturo, plataforma de ensino online, por Nuryan Sultane',
    text: 'Plataforma de cursos em quatro línguas, para pouca internet',
    screen: 'media/edufuturo/screen-home.webp',
  },

  /** Its place on the home page. */
  card: {
    size: 'small',
    text: {
      pt: 'Plataforma de cursos para Moçambique, pensada para pouca internet.',
      en: 'A course platform for Mozambique, built for low bandwidth.',
    },
    note: {
      pt: 'Em quatro línguas, com changana e sena. 90+ testes.',
      en: 'In four languages, with Changana and Sena. 90+ tests.',
    },
    sceneAlt: {
      pt: 'EduFuturo num portátil, na secretária de um estudante à noite: a sala de aula',
      en: 'EduFuturo on a laptop on a student’s desk at night: the classroom',
    },
  },

  intro: {
    pt: 'Plataforma de ensino online feita para Moçambique, com áreas para alunos, instrutores e administradores. Os alunos aprendem ao seu ritmo e os instrutores veem quem precisa de ajuda.',
    en: 'An online learning platform built for Mozambique, with areas for students, instructors and admins. Students learn at their own pace and instructors see who needs help.',
  },
  role: {
    pt: 'Projeto pessoal, feito de ponta a ponta por mim: produto, base de dados, API, interface e testes.',
    en: 'Personal project, built end to end by me: product, database, API, interface and tests.',
  },
  stack: [
    'Laravel 12',
    'React 19 + TypeScript',
    'Inertia · Tailwind 4',
    'PWA',
    { pt: 'Videochamadas (Jitsi)', en: 'Video calls (Jitsi)' },
  ],
  numbers: [
    {
      value: '4',
      label: { pt: 'línguas, incluindo changana e sena', en: 'languages, including Changana and Sena' },
    },
    { value: '32', label: { pt: 'ecrãs', en: 'screens' } },
    { value: '90+', label: { pt: 'testes automáticos', en: 'automated tests' } },
  ],
  highlights: [
    {
      pt: '**Pensado para pouca internet:** instala-se como aplicação (PWA), poupa dados e tem página própria sem ligação.',
      en: '**Built for weak connections:** installs as an app (PWA), saves data and has its own offline page.',
    },
    {
      pt: '**Comunidade:** chat com chamadas de vídeo, mentorias e um assistente de estudo.',
      en: '**Community:** chat with video calls, mentoring and a study assistant.',
    },
    {
      pt: '**Para instrutores:** correções, avisos à turma e analítica com exportação para CSV.',
      en: '**For instructors:** grading, class announcements and analytics with CSV export.',
    },
  ],

  /** The tour: a screen of the system for each step. */
  steps: [
    {
      image: 'media/edufuturo/screen-home',
      name: { pt: 'Início do aluno', en: 'Student home' },
      text: {
        pt: 'A aula em curso, a meta semanal, os pontos e os certificados num só ecrã.',
        en: 'The current lesson, weekly goal, points and certificates on one screen.',
      },
    },
    {
      image: 'media/edufuturo/screen-courses',
      name: { pt: 'Catálogo de cursos', en: 'Course catalogue' },
      text: {
        pt: 'Cursos por categoria, cada um com o progresso do aluno.',
        en: "Courses by category, each with the student's progress.",
      },
    },
    {
      image: 'media/edufuturo/screen-classroom',
      name: { pt: 'Sala de aula', en: 'Classroom' },
      text: {
        pt: 'Aulas em vídeo com capa, a lista do que vem a seguir, materiais em PDF e notas pessoais.',
        en: 'Video lessons with covers, an up-next list, PDF materials and personal notes.',
      },
    },
    {
      image: 'media/edufuturo/screen-instructor',
      name: { pt: 'Painel do instrutor', en: 'Instructor dashboard' },
      text: {
        pt: 'Gestão de aulas, exercícios, alunos e avaliações.',
        en: 'Manage lessons, exercises, students and assessments.',
      },
    },
    {
      image: 'media/edufuturo/screen-analytics',
      name: { pt: 'Analítica da turma', en: 'Class analytics' },
      text: {
        pt: 'Atividade de estudo, inscrições e conclusões dos últimos 12 meses, com exportação para CSV.',
        en: 'Study activity, enrolments and completions over the last 12 months, exportable to CSV.',
      },
    },
  ],
  videos: [
    { file: 'media/edufuturo/demo', label: { pt: 'Vídeo · 78 s', en: 'Video · 78 s' } },
    {
      file: 'media/edufuturo/phone-demo',
      onPhone: true,
      label: { pt: 'Telemóvel · 18 s', en: 'Phone · 18 s' },
    },
  ],
  watch: { pt: 'Ver vídeo do EduFuturo', en: 'Watch EduFuturo video' },
  /** The first screen is written in these characters before it shows. */
  code: "const aula = curso.proximaAula(aluno); progresso.guardar(aula, 0.8); certificado.emitir(aluno, curso); turma.avisar('Nova aula'); ",

  phone: {
    text: {
      pt: 'Instala-se no telemóvel como uma app, com o menu em baixo e as aulas a um toque.',
      en: 'It installs on a phone like an app, with the menu at the bottom and lessons one tap away.',
    },
    sceneAlt: { pt: 'EduFuturo no telemóvel: uma aula em vídeo', en: 'EduFuturo on a phone: a video lesson' },
    screens: [{ pt: 'Cursos', en: 'Courses' }, { pt: 'Progresso', en: 'Progress' }, 'Rankings'],
  },
};
