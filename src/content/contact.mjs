/** The contact section, on the home page and on its own, and the form that writes the WhatsApp message. */
export const contact = {
  title: { pt: 'Contacto · Nuryan Sultane', en: 'Contact · Nuryan Sultane' },
  description:
    'Fale com Nuryan Sultane sobre o seu projeto: WhatsApp, e-mail, LinkedIn e GitHub. Respondo em até 24 horas.',
  heading: { pt: 'Contacto', en: 'Contact' },
  call: [
    { pt: 'Vamos', en: "Let's" },
    { pt: 'falar', en: 'talk' },
  ],
  answerTime: { pt: 'Respondo em até 24 horas.', en: 'I reply within 24 hours.' },

  form: {
    title: { pt: 'Conte-me sobre o seu projeto', en: 'Tell me about your project' },
    kindsLabel: { pt: 'Tipo de projeto', en: 'Kind of project' },
    /** `id` is what a link carries to open the form on that kind; `subject` is how the message says it. */
    kinds: [
      {
        id: 'sistema',
        name: { pt: 'Sistema de gestão', en: 'Management system' },
        subject: { pt: 'um sistema de gestão', en: 'a management system' },
      },
      {
        id: 'site',
        name: { pt: 'Site ou loja online', en: 'Website or online store' },
        subject: { pt: 'um site ou loja online', en: 'a website or online store' },
      },
      {
        id: 'aplicacao',
        name: { pt: 'Aplicação web', en: 'Web application' },
        subject: { pt: 'uma aplicação web', en: 'a web application' },
      },
      {
        id: 'integracao',
        name: { pt: 'API ou integração', en: 'API or integration' },
        subject: { pt: 'uma API ou integração', en: 'an API or integration' },
      },
      {
        id: 'emprego',
        name: { pt: 'Vaga de emprego', en: 'Job opportunity' },
        subject: { pt: 'uma vaga de emprego para si', en: 'a job opportunity for you' },
      },
      { id: 'outro', name: { pt: 'Outro', en: 'Other' }, subject: { pt: 'um projeto', en: 'a project' } },
    ],
    nameLabel: { pt: 'O seu nome', en: 'Your name' },
    messageLabel: { pt: 'O que precisa?', en: 'What do you need?' },
    hint: {
      pt: 'A mensagem abre no WhatsApp já escrita. Só precisa de carregar em enviar.',
      en: 'The message opens in WhatsApp already written. Just press send.',
    },
    send: { pt: 'Enviar pelo WhatsApp', en: 'Send via WhatsApp' },
  },

  rows: {
    email: 'E-mail',
    phone: { pt: 'Telefone', en: 'Phone' },
    copy: { pt: 'Copiar', en: 'Copy' },
    open: { pt: 'Abrir', en: 'Open' },
  },
};
