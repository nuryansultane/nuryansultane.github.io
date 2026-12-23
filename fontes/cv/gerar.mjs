// Faz os dois currículos (português e inglês) em PDF, uma página A4 cada, na raiz do site:
//   node fontes/cv/gerar.mjs
// Os textos estão aqui em baixo; os contactos vêm de contacto.html e os símbolos das
// tecnologias de percurso.html, para se mudarem num só sítio. Precisa do Playwright.
import {createRequire} from 'node:module';
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {tmpdir} from 'node:os';
import path from 'node:path';

const {chromium} = createRequire(import.meta.url)('playwright');
const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, '../..');
const url = f => pathToFileURL(path.join(raiz, f)).href;

const contacto = readFileSync(path.join(raiz, 'contacto.html'), 'utf8');
const percurso = readFileSync(path.join(raiz, 'percurso.html'), 'utf8');
const [correio, telefone] = [...contacto.matchAll(/data-copy="([^"]+)"/g)].map(m => m[1]);
const telefoneLido = telefone.replace(/(\+258)(\d\d)(\d{3})(\d{4})/, '$1 $2 $3 $4');
const logos = Object.fromEntries(
  [...percurso.matchAll(/<span class="tg" style="--c:([^"]+)">(<svg.*?<\/svg>)(.*?)<\/span>/g)].map(m => [m[3], {cor: m[1], svg: m[2]}]),
);

const T = {
  pt: {
    ficheiro: 'Nuryan-Sultane-CV.pdf', titulo: 'Nuryan Sultane · Currículo', idioma: 'pt',
    cargo: 'Programador Full-stack',
    contacto: 'Contacto', pais: 'Moçambique', tecnologias: 'Tecnologias', linguas: 'Línguas',
    grupos: ['Linguagens', 'Frameworks', 'Dados e ferramentas', 'Integrações'], integracoes: ['M‑Pesa', 'Excel e CSV', 'APIs REST'],
    lingua: ['Português', 'Nativo'], nota: 'Currículo atualizado em dezembro de 2026',
    perfil: ['Perfil', 'Programador full-stack e estudante do 4.º ano de Informática de Economia e Gestão. Desenho e construo sistemas completos, da base de dados à interface, para empresas e escolas. A formação em gestão ajuda-me a perceber o negócio antes de escrever código.'],
    experiencia: ['Experiência', [
      {h: 'Programador Full-stack', s: 'Independente', d: 'Atual', l: ['Desenvolvo sistemas e aplicações web à medida para empresas e escolas, dos requisitos à publicação.', 'Traduzo processos de negócio, como vendas, facturação, stock e ensino, em fluxos simples de usar.']},
      {h: 'Assistente de Gestor e Decorador', s: 'LemServices', l: ['Apoio à gestão diária e decoração de eventos. Empresa-piloto do nsERP.']},
    ]],
    projetos: ['Projetos', [
      {h: 'Seaview', s: 'Reservas online e painel de gestão', d: '2026 · publicado', p: 'Projeto para um cliente, em <a href="https://seaviewapart.com">seaviewapart.com</a> · Laravel 12, React 19, TypeScript, MariaDB', l: ['Site em português e inglês com o preço de cada noite, conta do hóspede e pedidos de reserva sem noites duplicadas.', 'Painel com calendário, épocas e pagamentos; mais de 580 testes automáticos e 18 ataques de segurança repetidos em testes.']},
      {h: 'Luxacess Bedrooms', s: 'Loja online de quartos e mobiliário', d: '2026 · terminado', p: 'Projeto para um cliente, ainda por abrir ao público · Laravel 12, React 19, TypeScript, MariaDB', l: ['Em português e inglês, com o mesmo stock do balcão. Confirmar o pagamento faz a venda, a factura e o recibo. Mais de 430 testes automáticos.']},
      {h: 'nsERP', s: 'Sistema de gestão empresarial', d: '2026', p: 'Projeto de monografia, testado na LemServices · Laravel 12, React 19, TypeScript', l: ['Sete módulos, das vendas e reservas ao stock, com IVA automático.', 'Pagamentos M‑Pesa, loja online, auditoria e mais de 370 testes automáticos.']},
      {h: 'EduFuturo Digital', s: 'Plataforma de ensino online', d: '2026', p: 'Projeto pessoal · Laravel 12, React 19, TypeScript, PWA', l: ['Quatro línguas (com changana e sena), cursos em vídeo, exercícios corrigidos, certificados, assistente de estudo e analítica da turma.']},
      {h: 'nsEDU', s: 'Gestão académica', d: 'Em curso', p: 'Em desenvolvimento · Laravel 12, React 19, TypeScript, MariaDB', l: ['Matrículas, inscrições com precedências e créditos, notas e pautas, propinas com recibo e portal do estudante.']},
    ]],
    formacao: ['Formação', [
      {h: 'Licenciatura em Informática de Economia e Gestão', d: '4.º ano · em curso', p: 'Programação, bases de dados e sistemas de informação, com economia e contabilidade.'},
      {h: 'Ensino Secundário', s: 'Escola Comunitária Margarida Naseau', d: '10.ª–12.ª classe'},
    ]],
    listas: [['Competências', ['Comunicação direta com clientes', 'Visão de negócio e de processo', 'Autonomia do início ao lançamento']], ['Áreas', ['Sistemas de gestão (ERP) e facturação', 'Reservas, lojas online e pagamentos', 'Plataformas de ensino online']]],
  },
  en: {
    ficheiro: 'Nuryan-Sultane-CV-EN.pdf', titulo: 'Nuryan Sultane · Résumé', idioma: 'en',
    cargo: 'Full-stack Developer',
    contacto: 'Contact', pais: 'Mozambique', tecnologias: 'Technologies', linguas: 'Languages',
    grupos: ['Languages', 'Frameworks', 'Data and tools', 'Integrations'], integracoes: ['M‑Pesa', 'Excel and CSV', 'REST APIs'],
    lingua: ['Portuguese', 'Native'], nota: 'Résumé updated December 2026',
    perfil: ['Profile', 'Full-stack developer and 4th-year student of Computer Science for Economics and Management. I design and build complete systems, from the database to the interface, for companies and schools. My management background helps me understand the business before writing code.'],
    experiencia: ['Experience', [
      {h: 'Full-stack Developer', s: 'Freelance', d: 'Current', l: ['I build custom systems and web applications for companies and schools, from requirements to launch.', 'I turn business processes such as sales, invoicing, stock and teaching into workflows that are simple to use.']},
      {h: 'Assistant to the Manager and Decorator', s: 'LemServices', l: ['Daily management support and event decoration. Pilot company for nsERP.']},
    ]],
    projetos: ['Projects', [
      {h: 'Seaview', s: 'Online bookings and management panel', d: '2026 · live', p: 'Client project, at <a href="https://seaviewapart.com">seaviewapart.com</a> · Laravel 12, React 19, TypeScript, MariaDB', l: ['Website in Portuguese and English with a price for each night, guest accounts and booking requests with no double bookings.', 'Panel with calendar, seasons and payments; more than 580 automated tests and 18 security attacks replayed as tests.']},
      {h: 'Luxacess Bedrooms', s: 'Online bedroom and furniture shop', d: '2026 · finished', p: 'Client project, not yet open to the public · Laravel 12, React 19, TypeScript, MariaDB', l: ['In Portuguese and English, sharing its stock with the counter. Confirming a payment creates the sale, invoice and receipt. More than 430 automated tests.']},
      {h: 'nsERP', s: 'Business management system', d: '2026', p: 'Thesis project, piloted at LemServices · Laravel 12, React 19, TypeScript', l: ['Seven modules, from sales and bookings to stock, with automatic VAT.', 'M‑Pesa payments, online shop, audit trail and more than 370 automated tests.']},
      {h: 'EduFuturo Digital', s: 'Online learning platform', d: '2026', p: 'Personal project · Laravel 12, React 19, TypeScript, PWA', l: ['Four languages (with Changana and Sena), video courses, graded exercises, certificates, a study assistant and class analytics.']},
      {h: 'nsEDU', s: 'Academic management', d: 'In progress', p: 'In development · Laravel 12, React 19, TypeScript, MariaDB', l: ['Enrolment, registration with prerequisites and credits, grades and grade sheets, fees with receipts and a student portal.']},
    ]],
    formacao: ['Education', [
      {h: 'Degree in Computer Science for Economics and Management', d: '4th year · in progress', p: 'Programming, databases and information systems, with economics and accounting.'},
      {h: 'Secondary school', s: 'Margarida Naseau Community School', d: 'Grades 10–12'},
    ]],
    listas: [['Strengths', ['Direct communication with clients', 'Business and process mindset', 'Independent from start to launch']], ['Areas', ['ERP systems and invoicing', 'Bookings, online stores and payments', 'Online learning platforms']]],
  },
};

// letras de um só peso: com as variáveis do site, o PDF guarda-as como desenhos (Type 3) e os
// programas que lêem currículos percebem-nas pior
const LETRAS = [['Archivo', 700], ['Archivo', 800], ['Plex', 400], ['Plex', 500], ['Plex', 600]]
  .map(([f, p]) => `@font-face{font-family:${f};font-weight:${p};src:url(${url(`fontes/cv/letras/${f.toLowerCase()}-${p}.woff2`)})}`).join('');

const ICONES = {
  correio: '<svg class="t" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  telefone: '<svg class="t" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  site: '<svg class="t" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  github: '<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin: '<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  sitio: '<svg class="t" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
};
const daLinha = alvo => {
  const m = contacto.match(new RegExp(`href="(https://[^"]*${alvo}\\.com/[^"]*)"`));
  if (!m) throw new Error(`contacto.html: falta a ligação do ${alvo}`);
  return {href: m[1], svg: ICONES[alvo], texto: m[1].replace(/^https:\/\/(www\.)?/, '')};
};

const chip = n => {
  const l = logos[n] ?? logos[{Tailwind: 'Tailwind CSS', MariaDB: 'MariaDB / MySQL', GitHub: 'GitHub Actions'}[n]];
  const svg = n === 'GitHub' ? daLinha('github').svg : l?.svg ?? '';
  return `<span class="chip"${l ? ` style="--c:${n === 'GitHub' ? '#fff' : l.cor}"` : ''}>${svg}${n}</span>`;
};
const entrada = e => `<div class="e"><div class="eh"><h3>${e.h}${e.s ? `<span> · ${e.s}</span>` : ''}</h3>${e.d ? `<b>${e.d}</b>` : ''}</div>${e.p ? `<p class="ep">${e.p}</p>` : ''}${e.l ? `<ul>${e.l.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`;
const seccao = ([t, c]) => `<section><h2><span>${t}</span></h2>${typeof c === 'string' ? `<p>${c}</p>` : c.map(entrada).join('')}</section>`;

function pagina(t) {
  const gh = daLinha('github'), li = daLinha('linkedin');
  const linhas = [
    [ICONES.correio, correio, 'mailto:' + correio], [ICONES.telefone, telefoneLido, 'tel:' + telefone],
    [gh.svg, gh.texto, gh.href], [li.svg, li.texto, li.href], [ICONES.site, 'nuryansultane.github.io', 'https://nuryansultane.github.io/'], [ICONES.sitio, t.pais],
  ];
  const grupos = [['TypeScript', 'JavaScript', 'PHP', 'Python'], ['React', 'Laravel', 'Node.js', 'Tailwind'], ['MariaDB', 'Git', 'GitHub'], t.integracoes];
  return `<!doctype html><html lang="${t.idioma}"><meta charset="utf-8"><title>${t.titulo}</title><style>
${LETRAS}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{width:210mm;height:297mm;overflow:hidden;display:grid;grid-template-columns:249px 1fr;font:400 12.2px/1.42 Plex;color:#24262d;background:#fff}
a{color:inherit;text-decoration:none}ul{list-style:none}
aside{position:relative;background:radial-gradient(150px 200px at 240px 25px,#2c3b92 0,transparent 100%),#0e0f13;color:#d5d7df;padding:45px 28px 30px;font-size:11.4px}
aside .foto{display:block;width:145px;height:181px;object-fit:cover;border-radius:17px;outline:1.5px solid rgba(255,255,255,.16)}
aside h2{font:700 9.8px Archivo;letter-spacing:.14em;text-transform:uppercase;color:#a9b6ff;margin:27px 0 11px}
.c{display:grid;grid-template-columns:14px 1fr;gap:10px;align-items:center;margin-bottom:9px;line-height:1.4;overflow-wrap:anywhere}
.c svg{width:14px;height:14px;fill:#a9b6ff}.c svg.t{fill:none;stroke:#a9b6ff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.g{color:#9a9da8;font-size:10.6px;margin:9px 0 6px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{display:inline-flex;align-items:center;gap:5px;height:23px;padding:0 8px 0 7px;border:1px solid rgba(255,255,255,.13);border-radius:6px;background:rgba(255,255,255,.05);font-size:10.8px;color:#eceef4}
.chip svg{width:12px;height:12px;fill:var(--c)}
.lg{display:flex;justify-content:space-between}.lg span{color:#9a9da8}
.nota{position:absolute;left:28px;bottom:37px;font-size:9.8px;color:#8b8f99}
main{padding:43px 41px 0 38px}
h1{font:800 34.5px/.99 Archivo;letter-spacing:-.01em;text-transform:uppercase;color:#0e0f13}h1 span{display:block;color:#4f6bff}
.cargo{font-weight:500;font-size:15.2px;margin-top:12px;color:#0e0f13}.stack{color:#6a6e7a;font-size:11.6px;margin-top:4px}
section{margin-top:14.5px}
main h2{display:flex;align-items:center;gap:9px;font:700 10.2px Archivo;letter-spacing:.12em;text-transform:uppercase;color:#0e0f13;margin-bottom:8px}
main h2::before{content:"";width:8px;height:8px;border-radius:2px;background:#4f6bff}main h2::after{content:"";flex:1;height:1px;background:#e2e4ea}
.e+.e{margin-top:8.5px}.eh{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
h3{font-weight:600;font-size:12.8px;color:#0e0f13}h3 span{font-weight:400;color:#6a6e7a}.eh b{flex:none;font-weight:500;font-size:10.8px;color:#3a52f0}
.ep{color:#6a6e7a;font-size:10.9px;margin-top:1px}.ep a{color:#3a52f0;font-weight:500}
main li{position:relative;padding-left:14px;margin-top:2.5px;font-size:11.9px;line-height:1.4}
main li::before{content:"";position:absolute;left:0;top:.42em;width:7px;height:7px;border:1.3px solid #4f6bff;border-radius:50%}
.duas{display:grid;grid-template-columns:1fr 1fr;gap:20px}.duas li::before{width:6px;height:0;border:0;border-top:1.5px solid #4f6bff;border-radius:0;top:.68em}
</style><body><aside><img class="foto" src="${url('fontes/cv/foto.jpg')}" alt="Nuryan Sultane"><h2>${t.contacto}</h2>
${linhas.map(([i, x, h]) => `<div class="c">${i}${h ? `<a href="${h}">${x}</a>` : `<span>${x}</span>`}</div>`).join('')}
<h2>${t.tecnologias}</h2>${grupos.map((g, i) => `<p class="g">${t.grupos[i]}</p><div class="chips">${g.map(chip).join('')}</div>`).join('')}
<h2>${t.linguas}</h2><div class="lg">${t.lingua[0]}<span>${t.lingua[1]}</span></div><p class="nota">${t.nota}</p></aside>
<main><h1>Nuryan<span>Sultane</span></h1><p class="cargo">${t.cargo}</p><p class="stack">Laravel · React · TypeScript · Inertia · MariaDB</p>
${seccao(t.perfil)}${seccao(t.experiencia)}${seccao(t.projetos)}${seccao(t.formacao)}
<div class="duas">${t.listas.map(([h, l]) => `<section><h2><span>${h}</span></h2><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div></main></body></html>`;
}

const pasta = mkdtempSync(path.join(tmpdir(), 'cv-'));
const navegador = await chromium.launch();
try {
  for (const t of Object.values(T)) {
    const f = path.join(pasta, t.idioma + '.html');
    writeFileSync(f, pagina(t).replaceAll('‑', '-'));
    const g = await navegador.newPage({viewport: {width: 794, height: 1123}});
    await g.goto(pathToFileURL(f).href);
    await g.evaluate(() => document.fonts.ready);
    const sobra = await g.evaluate(() => Math.round(1123 - document.querySelector('main').lastElementChild.getBoundingClientRect().bottom));
    if (sobra < 24) throw new Error(`${t.ficheiro}: o texto não cabe numa página (sobram ${sobra} px)`);
    await g.pdf({path: path.join(raiz, t.ficheiro), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true});
    console.log(t.ficheiro, `(sobram ${sobra} px em baixo)`);
  }
} finally {
  await navegador.close();
  rmSync(pasta, {recursive: true, force: true});
}
