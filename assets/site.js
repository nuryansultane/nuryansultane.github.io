(function(){
  const root=document.documentElement;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(pointer: fine)').matches;
  const rgb=h=>{h=h.replace('#','');const n=parseInt(h,16);return[((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255];};
  /* ---------- state: storage, theme, language ---------- */
  const store={get:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},set:(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}}};
  const themeHooks=[];
  const isLight=()=>{const t=root.dataset.theme;return t?t==='light':matchMedia('(prefers-color-scheme: light)').matches;};
  {const t=store.get('ns-theme');if(t)root.dataset.theme=t;}
  const runTheme=()=>themeHooks.forEach(f=>{try{f(isLight());}catch(e){}});
  try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',runTheme);}catch(e){}
  new MutationObserver(runTheme).observe(root,{attributes:true,attributeFilter:['data-theme']});
  /* the phone's browser bar follows the theme chosen on the button, not only the phone's own */
  const corBarra=()=>{if(root.dataset.theme)document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=isLight()?'#f1f2f6':'#08090b');};
  themeHooks.push(corBarra);corBarra();
  let lenis=null,gsapReady=false;
  const I={pt:{
    nsD:'Sistema de gestão para escolas e faculdades, da mesma família do nsERP. Está em desenvolvimento e vai aparecer aqui com capturas assim que a primeira versão estiver pronta.',nsM0:'Em desenvolvimento',nsM1:'Gestão escolar',nsL:'Acompanhar no GitHub',nsBadge:'Em construção',stNote:'Nos projetos: Laravel 12, React 19, TypeScript, Inertia e MariaDB.',
    skip:'Saltar para os projetos',f1:'sistemas completos, feitos de ponta a ponta',f2:'testes automáticos nos cinco projetos',f3:'ecrãs desenhados e programados',f4:'línguas no EduFuturo, com changana e sena',cvT:'Ver o currículo',cvS:'1 página · atualizado em dezembro de 2026',
    n5:'Serviços',c12:'Ir para Serviços',svcT:'Serviços',svcS:'Como posso ajudar',sv1h:'Sistemas de gestão',sv1p:'ERPs à medida: vendas, facturação, stock, reservas e relatórios.',sv2h:'Aplicações web',sv2p:'Plataformas completas com Laravel e React, prontas para muitos utilizadores.',sv3h:'Sites e lojas online',sv3p:'Sites rápidos e lojas ligadas ao stock, com pedidos e pagamentos.',sv4h:'APIs e integrações',sv4p:'Pagamentos por M‑Pesa, exportações e ligação a outros sistemas.',svGo:'Pedir orçamento',ty6:'API ou integração',
    ld:'Portfólio · 2026',n1:'Projetos',n3:'Percurso',n4:'Contacto',h1:'Programador full-stack em Moçambique. Construo',h2:'para empresas e escolas.',avail:'Disponível',mz:'Moçambique',
    b1:'Ver projetos',b2:'Currículo',procT:'Processo',procS:'Da ideia à publicação',pc1t:'Semana 1',pc1h:'Perceber o negócio',pc1p:'Começo pelas pessoas e pelo processo: o que se vende, como se factura, onde se perde tempo. Sai daqui uma lista clara do que o sistema tem de fazer.',pc2t:'Antes do 1.º ecrã',pc2h:'Desenhar os dados',pc2p:'Modelo a base de dados antes de desenhar ecrãs. Tabelas, relações e regras certas evitam erros caros mais tarde.',pc3t:'Laravel · React · TS',pc3h:'Construir e testar',pc3p:'Laravel no servidor, React e TypeScript na interface. Cada regra importante tem um teste automático.',pc4t:'E depois',pc4h:'Publicar e acompanhar',pc4p:'Publico, formo a equipa que vai usar o sistema e continuo por perto para ajustar o que for preciso.',pr1:'Vendas e reservas num só lugar',pr2:'Factura com IVA automático',pr3:'Pagamentos por M-Pesa',pr4:'Relatórios do mês',pr5:'Funciona no telemóvel',pt1:'formação da equipa',pt2:'suporte e ajustes',hf1:'<b>4</b> sistemas completos',hf2:'<b>1300+</b> testes automáticos',hf3:'<b>4.º ano</b> de Informática',abGo:'Ver o percurso',projT:'Projetos',projS:'Cinco sistemas, dois deles feitos para clientes.',drag:'Arraste a esfera',g1:'Linguagens',g2:'Frameworks e bibliotecas',g3:'Dados, ferramentas e integrações',
    pathT:'Percurso',pathS:'Experiência e formação',tl1w:'ATUAL',tl1h:'Programador full-stack, independente',tl1p:'Sistemas e aplicações à medida para empresas e escolas, do levantamento de requisitos à publicação.',
    tl2h:'nsERP e EduFuturo Digital',tl2p:'Concebi e desenvolvi os dois sistemas de ponta a ponta com Laravel, React e TypeScript. O nsERP é o meu projeto de monografia, testado na LemServices.',tl6h:'Luxacess Seaview Apartments',tl6p:'O site de reservas directas de um cliente, em português e inglês, e o painel que o gere. Publicado em seaviewapart.com.',tlG1:'Experiência',tlG2:'Formação',tl4h:'Assistente de gestor e decorador',tl4p:'Apoio à gestão do dia a dia e decoração de espaços e eventos. É a empresa onde o nsERP foi testado em contexto real.',tl5w:'10.ª–12.ª CLASSE',tl5h:'Escola Comunitária Margarida Naseau',tl5p:'Ensino secundário geral, da 10.ª à 12.ª classe.',tl3w:'EM CURSO · 4.º ANO',tl3h:'Licenciatura em Informática de Economia e Gestão',tl3p:'Programação, bases de dados e sistemas de informação, a par de economia, contabilidade e gestão.',
    cS:'Respondo em até 24 horas.',cta1:'Vamos',cta2:'falar',fT:'Conte-me sobre o seu projeto',ty1:'Sistema de gestão',ty2:'Site ou loja online',ty3:'Aplicação web',ty4:'Vaga de emprego',ty5:'Outro',
    fN:'O seu nome',fM:'O que precisa?',fH:'A mensagem abre no WhatsApp já escrita. Só precisa de carregar em enviar.',fB:'Enviar pelo WhatsApp',phone:'Telefone',open:'Abrir',copy:'Copiar',
    cmdHint:'Atalhos',top:'Voltar ao topo',cmdP:'Escreva um comando ou procure…',k1:'navegar',k2:'abrir',k3:'fechar',close:'Fechar',cmdA:'Abrir comandos',themeA:'Mudar tema',
    emailC:'E-mail copiado',phoneC:'Número copiado',copied:'Copiado',themeL:'Modo claro',themeD:'Modo escuro',langT:'Switch to English',empty:'Nenhum comando encontrado',
    c1:'Ir para Projetos',c2:'Ir para Stack',c3:'Ir para Percurso',c4:'Ir para Contacto',c5:'Ver vídeo do nsERP',c6:'Ver vídeo do EduFuturo',c13:'Ver vídeo do nsEDU',c14:'Ver vídeo do Seaview',c15:'Ver vídeo da Luxacess Bedrooms',c7:'Copiar e-mail',c8:'Abrir WhatsApp',c9:'Abrir GitHub',c11:'Abrir LinkedIn',c10:'Abrir currículo',
    words:['sistemas de gestão','aplicações web','plataformas de ensino','APIs e integrações','lojas online'],
    st:'Estudo Informática de Economia e <strong>Gestão</strong> e passo os dias a transformar processos de negócio em software. Vendas, facturas, stock, aulas online: sistemas que as pessoas usam <strong>todos os dias.</strong>',abSub:'Feitos da base de dados à interface, com atenção a quem os usa.',
    tyP:{ty1:'um sistema de gestão',ty2:'um site ou loja online',ty3:'uma aplicação web',ty4:'uma vaga de emprego para si',ty5:'um projeto',ty6:'uma API ou integração'},
    msg:(n,t,m)=>`Olá Nuryan!${n?` Sou ${n}.`:''} Gostava de falar sobre ${t}.${m?`\n\n${m}`:''}`
  },en:{
    nsD:'A management system for schools and universities, from the same family as nsERP. It is in development and will show up here with screenshots as soon as the first version is ready.',nsM0:'In development',nsM1:'School management',nsL:'Follow on GitHub',nsBadge:'Under construction',stNote:'In my projects: Laravel 12, React 19, TypeScript, Inertia and MariaDB.',
    skip:'Skip to projects',f1:'complete systems, built end to end',f2:'automated tests across the five projects',f3:'screens designed and coded',f4:'languages in EduFuturo, with Changana and Sena',cvT:'See my résumé',cvS:'1 page · updated December 2026',
    n5:'Services',c12:'Go to Services',svcT:'Services',svcS:'How I can help',sv1h:'Management systems',sv1p:'Custom ERPs: sales, invoicing, stock, bookings and reports.',sv2h:'Web applications',sv2p:'Complete platforms with Laravel and React, ready for many users.',sv3h:'Websites and online stores',sv3p:'Fast websites and stores linked to stock, with orders and payments.',sv4h:'APIs and integrations',sv4p:'M‑Pesa payments, exports and connections to other systems.',svGo:'Request a quote',ty6:'API or integration',
    ld:'Portfolio · 2026',n1:'Projects',n3:'Journey',n4:'Contact',h1:'Full-stack developer in Mozambique. I build',h2:'for companies and schools.',avail:'Available',mz:'Mozambique',
    b1:'See projects',b2:'Résumé',procT:'Process',procS:'From idea to launch',pc1t:'Week 1',pc1h:'Understand the business',pc1p:'I start with the people and the process: what is sold, how it is invoiced, where time gets lost. The result is a clear list of what the system must do.',pc2t:'Before the 1st screen',pc2h:'Design the data',pc2p:'I model the database before designing screens. The right tables, relations and rules avoid costly mistakes later.',pc3t:'Laravel · React · TS',pc3h:'Build and test',pc3p:'Laravel on the server, React and TypeScript on the interface. Every important rule has an automated test.',pc4t:'Then',pc4h:'Launch and support',pc4p:'I launch it, train the team who will use it and stay close to adjust whatever is needed.',pr1:'Sales and bookings in one place',pr2:'Invoices with automatic VAT',pr3:'M-Pesa payments',pr4:'Monthly reports',pr5:'Works on the phone',pt1:'team training',pt2:'support and tweaks',hf1:'<b>4</b> complete systems',hf2:'<b>1300+</b> automated tests',hf3:'<b>4th year</b> of Computer Science',abGo:'See my journey',projT:'Projects',projS:'Five systems, two of them built for clients.',drag:'Drag the sphere',g1:'Languages',g2:'Frameworks and libraries',g3:'Data, tools and integrations',
    pathT:'Journey',pathS:'Experience and education',tl1w:'NOW',tl1h:'Full-stack developer, freelance',tl1p:'Custom systems and applications for companies and schools, from requirements to launch.',
    tl2h:'nsERP and EduFuturo Digital',tl2p:'I designed and built both systems end to end with Laravel, React and TypeScript. nsERP is my thesis project, piloted at LemServices.',tl6h:'Luxacess Seaview Apartments',tl6p:'A client’s direct-booking website, in Portuguese and English, and the panel that runs it. Live at seaviewapart.com.',tlG1:'Experience',tlG2:'Education',tl4h:'Assistant to the manager and decorator',tl4p:'Supported day-to-day management and decorated venues and events. It is the company where nsERP was piloted in real conditions.',tl5w:'GRADES 10–12',tl5h:'Margarida Naseau Community School',tl5p:'General secondary education, grades 10 to 12.',tl3w:'IN PROGRESS · 4TH YEAR',tl3h:'Degree in Computer Science for Economics and Management',tl3p:'Programming, databases and information systems, alongside economics, accounting and management.',
    cS:'I reply within 24 hours.',cta1:"Let's",cta2:'talk',fT:'Tell me about your project',ty1:'Management system',ty2:'Website or online store',ty3:'Web application',ty4:'Job opportunity',ty5:'Other',
    fN:'Your name',fM:'What do you need?',fH:'The message opens in WhatsApp already written. Just press send.',fB:'Send via WhatsApp',phone:'Phone',open:'Open',copy:'Copy',
    cmdHint:'Shortcuts',top:'Back to top',cmdP:'Type a command or search…',k1:'navigate',k2:'select',k3:'close',close:'Close',cmdA:'Open commands',themeA:'Change theme',
    emailC:'Email copied',phoneC:'Number copied',copied:'Copied',themeL:'Light mode',themeD:'Dark mode',langT:'Mudar para português',empty:'No commands found',
    c1:'Go to Projects',c2:'Go to Stack',c3:'Go to Journey',c4:'Go to Contact',c5:'Watch nsERP video',c6:'Watch EduFuturo video',c13:'Watch nsEDU video',c14:'Watch Seaview video',c15:'Watch Luxacess Bedrooms video',c7:'Copy email',c8:'Open WhatsApp',c9:'Open GitHub',c11:'Open LinkedIn',c10:'Open résumé',
    words:['management systems','web applications','learning platforms','APIs and integrations','online stores'],
    st:'I study Computer Science for Economics and <strong>Management</strong> and spend my days turning business processes into software. Sales, invoices, stock, online classes: systems people use <strong>every day.</strong>',abSub:'Built from the database to the interface, with the people who use them in mind.',
    tyP:{ty1:'a management system',ty2:'a website or online store',ty3:'a web application',ty4:'a job opportunity for you',ty5:'a project',ty6:'an API or integration'},
    msg:(n,t,m)=>`Hi Nuryan!${n?` I'm ${n}.`:''} I'd like to talk about ${t}.${m?`\n\n${m}`:''}`
  }};
  const TOURS={"pt": {"t01d": "Sistema de gestão (ERP) para pequenas e médias empresas moçambicanas. Junta num só lugar o que antes estava em folhas de cálculo e cadernos: vendas, reservas, facturação, compras e stock.", "t01r": "<b>Projeto de monografia</b>, testado na <b>LemServices</b> (empresa-piloto). Fiz tudo: análise, base de dados, API, interface e testes.", "t01v": "Vídeo · 39 s", "t01v1": "Telemóvel · 20 s", "t01m0": "Laravel 12", "t01m1": "React 19 + TypeScript", "t01m2": "Inertia · shadcn/ui", "t01m3": "MariaDB", "t01m4": "M‑Pesa", "t01n0": "tabelas na base de dados", "t01n1": "ecrãs", "t01n2": "testes automáticos", "t01h0": "<b>Uma empresa por instalação:</b> nome, logótipo, cores e textos mudam-se na administração, sem tocar no código.", "t01h1": "<b>Facturação completa:</b> notas de crédito, pagamentos por M‑Pesa ligados à factura e auditoria de cada ação.", "t01h2": "<b>Qualidade e segurança:</b> testes automáticos, PHPStan, ESLint e verificação contínua no GitHub Actions, com cabeçalhos de segurança e limites contra ataques à senha.", "t01s0h": "Site da empresa", "t01s0p": "O site público da empresa, com o nome, o logótipo e as cores escolhidos na administração: sete modelos de página inicial, modo claro e escuro e versão em inglês.", "t01s1h": "Catálogo com preços", "t01s1p": "Os clientes escolhem as peças no catálogo do site, ligado ao inventário, e pedem orçamento.", "t01s2h": "Visão geral", "t01s2p": "O painel mostra num relance o que está por vender, entregar, facturar e receber.", "t01s3h": "Produtos e stock", "t01s3p": "Produtos com preços de venda e de aluguer, as fotos e as quantidades em armazém.", "t01s4h": "Reservas e orçamentos", "t01s4p": "O sistema calcula IVA, dias e totais à medida que as linhas são adicionadas.", "t01s5h": "Pagamentos por M‑Pesa", "t01s5p": "Cada pagamento fica ligado à factura, que fecha sozinha quando fica saldada. O comprovativo sai pronto a imprimir.", "t01s6h": "Resultados do ano", "t01s6p": "Ganhos, gastos e o que falta receber, mês a mês.", "t02d": "Plataforma de ensino online feita para Moçambique, com áreas para alunos, instrutores e administradores. Os alunos aprendem ao seu ritmo e os instrutores veem quem precisa de ajuda.", "t02r": "Projeto pessoal, feito de ponta a ponta por mim: produto, base de dados, API, interface e testes.", "t02v": "Vídeo · 78 s", "t02m0": "Laravel 12", "t02m1": "React 19 + TypeScript", "t02m2": "Inertia · Tailwind 4", "t02m3": "PWA", "t02m4": "IA · OpenAI", "t02n0": "línguas, incluindo changana e sena", "t02n1": "ecrãs", "t02n2": "testes automáticos", "t02h0": "<b>Pensado para pouca internet:</b> instala-se como aplicação (PWA), poupa dados e tem página própria sem ligação.", "t02h1": "<b>Comunidade:</b> chat com chamadas de vídeo (Jitsi), mentorias e um assistente de estudo com IA.", "t02h2": "<b>Para instrutores:</b> correções, avisos à turma e analítica com exportação para CSV.", "t02s0h": "Início do aluno", "t02s0p": "A aula em curso, a meta semanal, os pontos e os certificados num só ecrã.", "t02s1h": "Catálogo de cursos", "t02s1p": "Cursos por categoria, cada um com o progresso do aluno.", "t02s2h": "Sala de aula", "t02s2p": "Aulas em vídeo com capa, a lista do que vem a seguir, materiais em PDF e notas pessoais.", "t02s3h": "Painel do instrutor", "t02s3p": "Gestão de aulas, exercícios, alunos e avaliações.", "t02s4h": "Analítica da turma", "t02s4p": "Atividade de estudo, inscrições e conclusões dos últimos 12 meses, com exportação para CSV.", "t03d": "Sistema de gestão académica para faculdades e escolas moçambicanas. Acompanha o estudante do princípio ao fim: matrícula, inscrição, turmas, notas e pautas, propinas e o portal onde ele próprio consulta tudo.", "t03r": "<b>Em desenvolvimento</b>, da mesma família do nsERP. Fiz tudo: regras académicas, base de dados, API, interface e testes. <a href=\"https://github.com/nuryansultane/Sistema-de-faculdade-escola\" target=\"_blank\" rel=\"noopener\">Código no GitHub</a>.", "t03v": "Vídeo · 51 s", "t03v1": "Telemóvel · 18 s", "t03m0": "Laravel 12", "t03m1": "React 19 + TypeScript", "t03m2": "Inertia · shadcn/ui", "t03m3": "MariaDB", "t03m4": "Ensino superior e geral", "t03n0": "tabelas na base de dados", "t03n1": "ecrãs", "t03n2": "testes automáticos", "t03h0": "<b>Regras académicas no código:</b> precedências, créditos, frequência mínima, peso do exame e pautas que não mudam depois de publicadas.", "t03h1": "<b>Perfis e permissões:</b> secretaria, docentes, direcção e finanças veem só o que lhes cabe, com auditoria de cada alteração.", "t03h2": "<b>Qualidade:</b> testes automáticos, PHPStan, ESLint e verificação contínua no GitHub Actions.", "t03s0h": "Início", "t03s0p": "A secretaria abre o dia com o ano lectivo em curso e os números de cada área: estudantes, matrículas e o que falta tratar.", "t03s1h": "Ficha do estudante", "t03s1p": "Tudo sobre o estudante num só lugar: matrículas, dados pessoais, encarregados e conta corrente.", "t03s2h": "Inscrição no semestre", "t03s2p": "Ao escolher as disciplinas, o sistema verifica as precedências e o limite de créditos, incluindo as que estão em atraso.", "t03s3h": "Turmas e docentes", "t03s3p": "Cada disciplina da turma tem o seu docente, e os estudantes sem turma distribuem-se com um clique.", "t03s4h": "Notas e pautas", "t03s4p": "O docente lança as notas; a média e a situação (dispensado, admitido ou excluído) calculam-se enquanto escreve. A pauta é validada e publicada, e depois não muda.", "t03s5h": "Propinas e recibos", "t03s5p": "As propinas geram-se na inscrição. Cada pagamento (numerário, banco, M‑Pesa ou e‑Mola) salda primeiro a dívida mais antiga e sai com recibo.", "t03s6h": "Portal do estudante", "t03s6p": "O estudante entra com o número e a senha e vê as notas publicadas, o que tem por pagar e os seus recibos.", "t04d": "Site de reservas directas e painel de gestão para apartamentos com serviços de hotel em Moçambique. O hóspede escolhe as datas, vê o preço de cada noite e pede a reserva; a recepção confirma, recebe e faz o check-in no painel.", "t04r": "<b>Projeto para um cliente</b>, publicado em <a href=\"https://seaviewapart.com\" target=\"_blank\" rel=\"noopener\">seaviewapart.com</a>. Fiz tudo: análise, base de dados, motor de preços, interface, testes, segurança e publicação.", "t04m0": "Laravel 12", "t04m1": "React 19 + TypeScript", "t04m2": "Inertia · Tailwind 4", "t04m3": "MariaDB", "t04m4": "Português e inglês", "t04n0": "tabelas na base de dados", "t04n1": "ecrãs", "t04n2": "testes automáticos", "t04h0": "<b>Sem reservas duplicadas:</b> cada noite de cada apartamento só se ocupa uma vez, mesmo com duas pessoas a reservar ao mesmo tempo.", "t04h1": "<b>Segurança testada como um atacante:</b> 18 ataques repetidos em testes, um código por e-mail na entrada do painel e o painel num endereço próprio.", "t04h2": "<b>Pronto para o Google:</b> português e inglês com hreflang, dados estruturados, sitemap e os avisos do Search Console corrigidos.", "t04s0h": "Página inicial", "t04s0p": "A fotografia do mar, a pesquisa por destino, datas e hóspedes, e o botão de reservar sempre à mão.", "t04s1h": "Pesquisa por datas", "t04s1p": "Os apartamentos livres nas datas escolhidas, com o preço total da estadia calculado no servidor e filtros por cancelamento, pequeno-almoço e acessibilidade.", "t04s2h": "Apartamento", "t04go": "Abrir o site", "t04v": "Vídeo · 26 s", "t04v1": "Telemóvel · 13 s", "t04s2p": "As fotografias e os vídeos, o que vem incluído na estadia e um calendário com o preço de cada noite. Quem reserva confirma o e-mail com um código de 6 algarismos.", "t04s3h": "Painel da recepção", "t04s3p": "Chegadas e saídas do dia, ocupação, o que falta receber e atalhos para o que o hotel muda no site, pensado para quem não é de informática.", "t04s4h": "Calendário de ocupação", "t04s4p": "Cada unidade, noite a noite: reservas confirmadas, por pagar, alojadas e bloqueios. Duas pessoas nunca conseguem ocupar a mesma noite.", "t04s5h": "Ficha da reserva", "t04s5p": "Check-in, não compareceu, cancelamento e o voucher em PDF; os pagamentos e cada mudança ficam na auditoria.", "t04s6h": "Preços e épocas", "t04s6p": "O preço por noite de cada apartamento, de domingo a quinta e ao fim de semana, em cada época: o hotel muda-o no painel, sem tocar no código."}, "en": {"t01d": "A management system (ERP) for small and medium Mozambican businesses. It brings together what used to live in spreadsheets and notebooks: sales, bookings, invoicing, purchasing and stock.", "t01r": "<b>My thesis project</b>, piloted at <b>LemServices</b>. I did everything: analysis, database, API, interface and tests.", "t01v": "Video · 39 s", "t01v1": "Phone · 20 s", "t01m0": "Laravel 12", "t01m1": "React 19 + TypeScript", "t01m2": "Inertia · shadcn/ui", "t01m3": "MariaDB", "t01m4": "M‑Pesa", "t01n0": "database tables", "t01n1": "screens", "t01n2": "automated tests", "t01h0": "<b>One company per install:</b> name, logo, colours and copy are changed in the admin, without touching code.", "t01h1": "<b>Full invoicing:</b> credit notes, M‑Pesa payments linked to the invoice and an audit trail of every action.", "t01h2": "<b>Quality and security:</b> automated tests, PHPStan, ESLint and continuous checks on GitHub Actions, with security headers and limits against password attacks.", "t01s0h": "Company website", "t01s0p": "The company’s public website, with the name, logo and colours chosen in the admin area: seven home page designs, light and dark mode and an English version.", "t01s1h": "Catalogue with prices", "t01s1p": "Customers pick items from the website catalogue, linked to the inventory, and ask for a quote.", "t01s2h": "Overview", "t01s2p": "The dashboard shows at a glance what is waiting to be sold, delivered, invoiced and collected.", "t01s3h": "Products and stock", "t01s3p": "Products with sale and rental prices, photos and the quantities in the warehouse.", "t01s4h": "Bookings and quotes", "t01s4p": "The system calculates VAT, days and totals as lines are added.", "t01s5h": "M‑Pesa payments", "t01s5p": "Each payment is linked to its invoice, which closes itself once fully paid. The receipt comes out ready to print.", "t01s6h": "Yearly results", "t01s6p": "Income, expenses and what is still owed, month by month.", "t02d": "An online learning platform built for Mozambique, with areas for students, instructors and admins. Students learn at their own pace and instructors see who needs help.", "t02r": "Personal project, built end to end by me: product, database, API, interface and tests.", "t02v": "Video · 78 s", "t02m0": "Laravel 12", "t02m1": "React 19 + TypeScript", "t02m2": "Inertia · Tailwind 4", "t02m3": "PWA", "t02m4": "AI · OpenAI", "t02n0": "languages, including Changana and Sena", "t02n1": "screens", "t02n2": "automated tests", "t02h0": "<b>Built for weak connections:</b> installs as an app (PWA), saves data and has its own offline page.", "t02h1": "<b>Community:</b> chat with video calls (Jitsi), mentoring and an AI study assistant.", "t02h2": "<b>For instructors:</b> grading, class announcements and analytics with CSV export.", "t02s0h": "Student home", "t02s0p": "The current lesson, weekly goal, points and certificates on one screen.", "t02s1h": "Course catalogue", "t02s1p": "Courses by category, each with the student's progress.", "t02s2h": "Classroom", "t02s2p": "Video lessons with covers, an up-next list, PDF materials and personal notes.", "t02s3h": "Instructor dashboard", "t02s3p": "Manage lessons, exercises, students and assessments.", "t02s4h": "Class analytics", "t02s4p": "Study activity, enrolments and completions over the last 12 months, exportable to CSV.", "t03d": "An academic management system for Mozambican universities and schools. It follows each student from start to finish: enrolment, registration, classes, grades and grade sheets, fees and a portal where they check everything themselves.", "t03r": "<b>In development</b>, from the same family as nsERP. I built all of it: academic rules, database, API, interface and tests. <a href=\"https://github.com/nuryansultane/Sistema-de-faculdade-escola\" target=\"_blank\" rel=\"noopener\">Code on GitHub</a>.", "t03v": "Video · 51 s", "t03v1": "Phone · 18 s", "t03m0": "Laravel 12", "t03m1": "React 19 + TypeScript", "t03m2": "Inertia · shadcn/ui", "t03m3": "MariaDB", "t03m4": "Higher and secondary education", "t03n0": "database tables", "t03n1": "screens", "t03n2": "automated tests", "t03h0": "<b>Academic rules in code:</b> prerequisites, credits, minimum attendance, exam weight and grade sheets that cannot change once published.", "t03h1": "<b>Roles and permissions:</b> registry, lecturers, management and finance see only what concerns them, with an audit trail of every change.", "t03h2": "<b>Quality:</b> automated tests, PHPStan, ESLint and continuous checks on GitHub Actions.", "t03s0h": "Home", "t03s0p": "The registry starts the day with the current academic year and the numbers for each area: students, enrolments and what is still pending.", "t03s1h": "Student record", "t03s1p": "Everything about a student in one place: enrolments, personal details, guardians and account balance.", "t03s2h": "Semester registration", "t03s2p": "As courses are picked, the system checks prerequisites and the credit limit, including courses carried over.", "t03s3h": "Classes and lecturers", "t03s3p": "Each course in a class has its lecturer, and students without a class are distributed in one click.", "t03s4h": "Grades and grade sheets", "t03s4p": "Lecturers enter grades; the average and status (exempt, admitted or excluded) are worked out as they type. The grade sheet is validated and published, and then it is locked.", "t03s5h": "Fees and receipts", "t03s5p": "Fees are created at registration. Each payment (cash, bank, M‑Pesa or e‑Mola) settles the oldest debt first and comes with a receipt.", "t03s6h": "Student portal", "t03s6p": "Students sign in with their number and password and see published grades, what they owe and their receipts.", "t04d": "A direct-booking website and management panel for serviced apartments in Mozambique. Guests choose their dates, see the price of each night and request the booking; the front desk confirms it, takes payment and checks guests in from the panel.", "t04r": "<b>Client project</b>, live at <a href=\"https://seaviewapart.com\" target=\"_blank\" rel=\"noopener\">seaviewapart.com</a>. I did everything: analysis, database, pricing engine, interface, tests, security and deployment.", "t04m0": "Laravel 12", "t04m1": "React 19 + TypeScript", "t04m2": "Inertia · Tailwind 4", "t04m3": "MariaDB", "t04m4": "Portuguese and English", "t04n0": "database tables", "t04n1": "screens", "t04n2": "automated tests", "t04h0": "<b>No double bookings:</b> each night of each apartment can only be taken once, even when two people book at the same moment.", "t04h1": "<b>Security tested like an attacker:</b> 18 attacks replayed as tests, an email code to sign in to the panel, and the panel on its own address.", "t04h2": "<b>Ready for Google:</b> Portuguese and English with hreflang, structured data, a sitemap and the Search Console warnings fixed.", "t04s0h": "Home", "t04s0p": "The sea photo, the search by destination, dates and guests, and the booking button always at hand.", "t04s1h": "Search by dates", "t04s1p": "The apartments free on the chosen dates, with the total price of the stay worked out on the server and filters for free cancellation, breakfast and accessibility.", "t04s2h": "Apartment", "t04go": "Open the site", "t04v": "Video · 26 s", "t04v1": "Phone · 13 s", "t04s2p": "Photos and videos, what the stay includes and a calendar with the price of each night. Whoever books confirms their email with a 6-digit code.", "t04s3h": "Front desk panel", "t04s3p": "The day’s arrivals and departures, occupancy, what is still to be received and shortcuts to what the hotel changes on the site, made for non-technical staff.", "t04s4h": "Occupancy calendar", "t04s4p": "Each unit, night by night: confirmed, unpaid and checked-in bookings and blocks. Two people can never take the same night.", "t04s5h": "Booking sheet", "t04s5p": "Check-in, no-show, cancellation and the PDF voucher; payments and every change are kept in the audit log.", "t04s6h": "Rates and seasons", "t04s6p": "Each apartment’s nightly price, weeknights and weekends, in every season: the hotel changes it in the panel, without touching the code."}};
  ['pt','en'].forEach(l=>Object.assign(I[l],TOURS[l]));
  Object.assign(I.pt,{"skip2":"Saltar para o conteúdo","pjAll":"Todos os projetos","pjNext":"Próximo projeto","pj1t":"Gestão empresarial","pj1d":"Vendas, reservas, facturação, stock e loja online para PME moçambicanas.","pj2t":"Reservas directas · publicado","pj2d":"Site de reservas em português e inglês e o painel da recepção, publicado para um cliente.","pj3t":"Ensino online","pj3d":"Plataforma de cursos para Moçambique, em quatro línguas e pensada para pouca internet.","pj4t":"Gestão académica","pj4d":"Matrículas, notas e pautas, propinas e o portal do estudante, para faculdades e escolas.","pj5t":"Loja online","pj5d":"Loja de quartos e mobiliário em português e inglês, com cesto, conta de cliente e um painel que leva o pedido até à factura.","fale":"Falar comigo","h1Serv":"Serviços e processo","h1Perc":"Percurso e tecnologias","h1Cont":"Contacto","gPag":"Páginas","gProj":"Projetos","gCont":"Contacto","gPref":"Preferências","cHome":"Início","cAqui":"aqui","c1":"Projetos","c12":"Serviços","c2":"Stack","c3":"Percurso","c4":"Contacto"});
  Object.assign(I.en,{"skip2":"Skip to content","pjAll":"All projects","pjNext":"Next project","pj1t":"Business management","pj1d":"Sales, bookings, invoicing, stock and an online shop for Mozambican SMEs.","pj2t":"Direct bookings · live","pj2d":"A booking website in Portuguese and English and the front desk panel, live for a client.","pj3t":"Online learning","pj3d":"A course platform for Mozambique, in four languages and built for low bandwidth.","pj4t":"Academic management","pj4d":"Enrolment, grades, fees and the student portal, for universities and schools.","pj5t":"Online shop","pj5d":"A bedroom and furniture shop in Portuguese and English, with a cart, customer accounts and a panel that takes each order through to the invoice.","fale":"Talk to me","h1Serv":"Services and process","h1Perc":"Experience and stack","h1Cont":"Contact","gPag":"Pages","gProj":"Projects","gCont":"Contact","gPref":"Preferences","cHome":"Home","cAqui":"here","c1":"Projects","c12":"Services","c2":"Stack","c3":"Journey","c4":"Contact"});
  Object.assign(I.pt,{"t05d":"Loja online de quartos e mobiliário, com o painel que a gere. O cliente escolhe as peças, junta-as ao cesto e confirma o pedido com um código no e-mail; a equipa recebe-o no painel e trata do pagamento, da factura e da entrega.","t05r":"<b>Projeto para um cliente</b>, terminado e ainda por abrir ao público: as capturas mostram dados de demonstração. Fiz tudo; o painel é uma versão do meu <a href=\"projeto-nserp.html\">nsERP</a>.","t05m0":"Laravel 12","t05m1":"React 19 + TypeScript","t05m2":"Inertia · Tailwind 4","t05m3":"MariaDB","t05m4":"Português e inglês","t05n0":"tabelas na base de dados","t05n1":"ecrãs, com os do painel","t05n2":"testes automáticos","t05h0":"<b>A última peça vende-se uma só vez:</b> o site e o balcão usam o mesmo stock, e as peças de um pedido ficam guardadas até ao prazo de pagamento.","t05h1":"<b>Do pedido à factura:</b> confirmar o pagamento faz a venda, a factura e o recibo, e o cliente recebe o PDF por e-mail.","t05h2":"<b>Segurança pensada como um atacante:</b> 41 ameaças estudadas, com os ataques repetidos em testes automáticos.","t05s0h":"Página inicial","t05s0p":"A abertura em ecrã inteiro, as divisões da casa e as novidades. As fotografias e os textos mudam-se no painel.","t05s1h":"As peças","t05s1p":"Por categoria, com filtros por material e disponibilidade. Cada cartão diz o preço, quantas opções há e o que está a acabar.","t05s2h":"A peça","t05s2p":"As fotografias, as medidas e os cuidados. Cada tamanho tem o seu preço, com IVA, e o seu stock ou prazo de fabrico.","t05s3h":"Finalizar a compra","t05s3p":"Os dados, a entrega por zonas e o pagamento numa só página. Um código de 6 algarismos no e-mail confirma o pedido, sem senhas.","t05s4h":"Pedidos da loja","t05s4p":"A equipa vê cada pedido pelo estado: por pagar, pago, em preparação, a caminho ou entregue.","t05s5h":"Ficha do pedido","t05s5p":"Confirmar o pagamento faz a venda, a factura e o recibo. Sem pagamento dentro do prazo, o pedido cancela-se sozinho.","t05s6h":"Fotografias da loja","t05s6p":"O cliente troca as fotografias e os textos sozinho, também no telemóvel; cada imagem fica pronta em quatro tamanhos.","t05v":"Vídeo · 31 s","t05v1":"Telemóvel · 14 s"});
  Object.assign(I.en,{"t05d":"An online shop for bedrooms and furniture, with the panel that runs it. Customers pick their pieces, add them to the cart and confirm the order with a code sent by email; the team receives it in the panel and handles payment, invoice and delivery.","t05r":"<b>Client project</b>, finished and not yet open to the public: the screenshots show demo data. I built all of it; the panel is a version of my <a href=\"projeto-nserp.html\">nsERP</a>.","t05m0":"Laravel 12","t05m1":"React 19 + TypeScript","t05m2":"Inertia · Tailwind 4","t05m3":"MariaDB","t05m4":"Portuguese and English","t05n0":"database tables","t05n1":"screens, panel included","t05n2":"automated tests","t05h0":"<b>The last piece is sold only once:</b> the website and the shop floor share the same stock, and the pieces in an order are held until the payment deadline.","t05h1":"<b>From order to invoice:</b> confirming the payment creates the sale, the invoice and the receipt, and the customer gets the PDF by email.","t05h2":"<b>Security designed like an attacker:</b> 41 threats studied, with the attacks replayed as automated tests.","t05s0h":"Home","t05s0p":"A full-screen opening, the rooms of the house and what is new. Photos and copy are changed in the panel.","t05s1h":"The pieces","t05s1p":"By category, with filters for material and availability. Each card shows the price, how many options there are and what is running out.","t05s2h":"Product page","t05s2p":"Photos, measurements and care. Each size has its own price, VAT included, and its own stock or production time.","t05s3h":"Checkout","t05s3p":"Details, delivery by area and payment on a single page. A 6-digit code sent by email confirms the order, with no passwords.","t05s4h":"Shop orders","t05s4p":"The team sees every order by status: unpaid, paid, being prepared, on its way or delivered.","t05s5h":"Order sheet","t05s5p":"Confirming the payment creates the sale, the invoice and the receipt. If it is not paid in time, the order cancels itself.","t05s6h":"Shop photos","t05s6p":"The client changes photos and copy without help, from a phone too; every image is prepared in four sizes.","t05v":"Video · 31 s","t05v1":"Phone · 14 s"});
  /* the projects on a phone: the pictures of the home page and the block of each project page */
  Object.assign(I.pt,{"t02v1":"Telemóvel · 18 s","mvT":"No telemóvel","fmC2":"Ecrã verdadeiro num cenário feito com IA.",
    "mv1a":"nsERP no telemóvel: os resultados do ano","mv2a":"Seaview no telemóvel: a página inicial","mv3a":"EduFuturo no telemóvel: uma aula em vídeo","mv4a":"nsEDU no telemóvel: o portal do estudante","mv5a":"Luxacess Bedrooms no telemóvel: a página de uma cama",
    "mv1d":"O painel cabe no bolso: as tabelas passam a fichas, uma por documento, e o cliente vê o catálogo como numa app.","mv1c1":"Painel do dia","mv1c2":"Facturas a clientes","mv1c3":"Catálogo para os clientes",
    "mv2d":"O apartamento, as datas e o pedido ficam à distância do polegar, com a pesquisa e as reservas num menu em baixo.","mv2c1":"O apartamento","mv2c2":"Experiências","mv2c3":"Serviços",
    "mv3d":"Instala-se no telemóvel como uma app, com o menu em baixo e as aulas a um toque.","mv3c1":"Cursos","mv3c2":"Progresso","mv3c3":"Rankings",
    "mv4d":"O estudante vê as notas, as propinas e os pedidos de documentos no seu portal; a secretaria tem as mesmas fichas à mão.","mv4c1":"Notas do estudante","mv4c2":"Lista de estudantes","mv4c3":"Finanças",
    "mv5d":"Escolher a peça, juntar ao cesto e finalizar a compra, sem sair do ecrã do telemóvel.","mv5c1":"Os quartos","mv5c2":"A peça no cesto","mv5c3":"Finalizar a compra"});
  Object.assign(I.en,{"t02v1":"Phone · 18 s","mvT":"On the phone","fmC2":"A real screen in an AI-made setting.",
    "mv1a":"nsERP on a phone: the results of the year","mv2a":"Seaview on a phone: the home page","mv3a":"EduFuturo on a phone: a video lesson","mv4a":"nsEDU on a phone: the student portal","mv5a":"Luxacess Bedrooms on a phone: the page of a bed",
    "mv1d":"The panel fits in a pocket: tables turn into cards, one per document, and customers see the catalogue as they would in an app.","mv1c1":"The day at a glance","mv1c2":"Customer invoices","mv1c3":"Catalogue for customers",
    "mv2d":"The apartment, the dates and the request are all within reach of the thumb, with search and bookings in a menu at the bottom.","mv2c1":"The apartment","mv2c2":"Experiences","mv2c3":"Services",
    "mv3d":"It installs on a phone like an app, with the menu at the bottom and lessons one tap away.","mv3c1":"Courses","mv3c2":"Progress","mv3c3":"Rankings",
    "mv4d":"Students see their grades, fees and document requests in their own portal; the registry has the same records at hand.","mv4c1":"A student's grades","mv4c2":"Student list","mv4c3":"Finance",
    "mv5d":"Choose the piece, add it to the cart and check out, all from the phone's screen.","mv5c1":"Bedrooms","mv5c2":"In the cart","mv5c3":"Checkout"});
  Object.assign(I.pt,{"fmC":"Os ecrãs são os sistemas verdadeiros. Os cenários são ilustrações feitas com IA.","fmPl":"Ver o filme","fmPa":"Parar o filme","fmA":"Filme sem som, 24 segundos: os cinco sistemas, cada um num computador no lugar onde se usa. nsERP num armazém de aluguer para eventos, Seaview numa varanda sobre o mar, EduFuturo na secretária de um estudante à noite, nsEDU numa secretaria académica e Luxacess Bedrooms num quarto."});
  Object.assign(I.en,{"fmC":"The screens are the real systems. The settings are AI-made illustrations.","fmPl":"Play the film","fmPa":"Pause the film","fmA":"Silent film, 24 seconds: the five systems, each on a computer in the place where it is used. nsERP in an event-hire warehouse, Seaview on a balcony over the sea, EduFuturo on a student’s desk at night, nsEDU in a registry office and Luxacess Bedrooms in a bedroom."});
  Object.assign(I.pt,{"pjsA":"Escolher projeto","pmA":"Ver os cinco projetos","pjPrev":"Projeto anterior","pjOut":"Outros projetos","sgN":"Continuar","sgS":"Sistemas de gestão, aplicações web, lojas online e integrações.","sgC":"Experiência, formação e as tecnologias com que trabalho.","ftR":"Programador full-stack em Moçambique.","ftL":"Ligações","tl7h":"Luxacess Bedrooms","tl7p":"A loja online de quartos e mobiliário de um cliente, com o mesmo stock do balcão. Terminada e ainda por abrir ao público."});
  Object.assign(I.en,{"pjsA":"Choose a project","pmA":"See the five projects","pjPrev":"Previous project","pjOut":"Other projects","sgN":"Continue","sgS":"Management systems, web applications, online stores and integrations.","sgC":"Experience, education and the technologies I work with.","ftR":"Full-stack developer in Mozambique.","ftL":"Links","tl7h":"Luxacess Bedrooms","tl7p":"A client’s online bedroom and furniture shop, with the same stock as the shop floor. Finished and not yet open to the public."});
  /* a link with ?lang=en (or pt) opens the site in that language, and the choice stays */
  const pedida=(/[?&]lang=(pt|en)\b/.exec(location.search)||[])[1];if(pedida)store.set('ns-lang',pedida);
  let lang=pedida||store.get('ns-lang')||'pt';if(!I[lang])lang='pt';
  const L=()=>I[lang];

  /* split words into letters */
  document.querySelectorAll('.split').forEach(el=>{const t=el.textContent;el.textContent='';for(const c of t){const s=document.createElement('span');s.className='ch';s.textContent=c;el.appendChild(s);}});

  /* time */
  const tick=()=>{try{const tn=document.getElementById('tnow');if(!tn)return;tn.textContent=L().mz+' '+new Intl.DateTimeFormat('pt-PT',{timeZone:'Africa/Maputo',hour:'2-digit',minute:'2-digit'}).format(new Date());}catch(e){}};
  tick();setInterval(tick,20000);

  /* scramble words in the hero line */
  const scr=document.getElementById('scr')||document.createElement('span'),WORDS=()=>L().words,GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*/<>';
  let scrGen=0;
  const scramble=(el,to)=>{const gen=++scrGen;const from=el.textContent,len=Math.max(from.length,to.length);let f=0;const total=22;
    (function run(){if(gen!==scrGen)return;let out='';for(let k=0;k<len;k++){const p=k/len;if(f/total>p+.15)out+=to[k]||'';else if(f/total>p-.25)out+=to[k]===' '?' ':GL[Math.random()*GL.length|0];else out+=from[k]||'';}el.textContent=out;if(++f<=total+8)requestAnimationFrame(run);else el.textContent=to;})();};
  let wi=0;if(!reduce){setInterval(()=>{wi=(wi+1)%WORDS().length;scramble(scr,WORDS()[wi]);},2600);}

  /* copy */
  const toastEl=document.getElementById('toast');let toastT=0;
  const toast=t=>{toastEl.textContent=t;toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('on'),1900);};
  const copyText=(txt,msg,el)=>{const ok=()=>{toast(msg);if(el){const a=el.querySelector('.a [data-t]');if(a){el.classList.add('ok');a.textContent=L().copied;clearTimeout(el._ok);el._ok=setTimeout(()=>{a.textContent=L().copy;el.classList.remove('ok');},1600);}}};
    const sel=()=>{if(!el)return toast(txt);const r=document.createRange();r.selectNodeContents(el.querySelector('.v'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast(txt);};
    try{navigator.clipboard.writeText(txt).then(ok,sel);}catch(e){sel();}};
  document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.copy,b.dataset.copy.includes('@')?L().emailC:L().phoneC,b)));

  /* video viewer */
  const dlg=document.getElementById('viewer'),vv=document.getElementById('vv');
  const closeV=()=>{vv.pause();vv.removeAttribute('src');vv.load();if(dlg.close)dlg.close();else dlg.removeAttribute('open');};
  document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();vv.poster=b.dataset.poster||'';vv.src=b.dataset.video;document.getElementById('vcap').textContent=b.dataset.title;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');vv.play().catch(()=>{});}));
  document.getElementById('vclose').addEventListener('click',closeV);
  dlg.addEventListener('click',e=>{if(e.target===dlg)closeV();});
  dlg.addEventListener('cancel',e=>{e.preventDefault();closeV();});

  /* the film on the home page: silent, only while it is on screen, and never by itself with reduced motion or data saving */
  {const fm=document.getElementById('filme');if(fm){
    const v=fm.querySelector('video'),b=fm.querySelector('button'),liga=navigator.connection||{};
    let quer=!(reduce||liga.saveData||/2g/.test(liga.effectiveType||'')),vis=false;
    const mostra=()=>{const p=v.paused;fm.classList.toggle('on',!p);b.dataset.ta=p?'fmPl':'fmPa';b.setAttribute('aria-label',L()[b.dataset.ta]);};
    const sync=()=>{if(quer&&vis&&!document.hidden){if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>{quer=false;mostra();});}else v.pause();};
    ['play','pause'].forEach(e=>v.addEventListener(e,mostra));mostra();
    b.addEventListener('click',()=>{quer=v.paused;vis=true;sync();});
    document.addEventListener('visibilitychange',sync);
    if(window.IntersectionObserver)new IntersectionObserver(([e])=>{vis=e.isIntersecting;sync();},{threshold:.3}).observe(fm);
  }}

  /* product tours: steps open one at a time; the active one fills a timer bar, then the next opens */
  document.querySelectorAll('.tour').forEach(tour=>{
    const pick=u=>innerWidth<700?u.replace(/\.webp$/,'-m.webp'):u;
    const steps=[...tour.querySelectorAll('.step')],scr=tour.querySelector('.screen'),segs=[...tour.querySelectorAll('.segs b')],cap=tour.querySelector('.dev-foot span'),grid=tour.querySelector('.t-grid');
    let cur=0;
    const ui=i=>{steps.forEach((s,j)=>{s.classList.toggle('on',j===i);s.setAttribute('aria-current',j===i?'step':'false');});segs.forEach((s,j)=>s.classList.toggle('on',j<=i));
      cap.textContent=String(i+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0')+' · '+steps[i].querySelector('h2').textContent;tour.dispatchEvent(new CustomEvent('passo',{detail:i}));};
    ui(0);tour._ui=()=>ui(cur);tour._go=i=>go(i);
    const restart=i=>{const b=steps[i].querySelector('.prog i');b.style.animation='none';void b.offsetWidth;b.style.animation='';};
    const go=i=>{
      if(i===cur){restart(i);return;}
      const dir=i>cur?1:-1;cur=i;ui(i);
      const img=new Image();img.src=pick(steps[i].dataset.img);img.alt=steps[i].querySelector('h2').textContent;
      scr.appendChild(img);
      if(window.gsap&&!reduce){gsap.fromTo(img,{clipPath:dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',scale:1.08},{clipPath:'inset(0 0 0 0%)',scale:1,duration:.9,ease:'expo.inOut',onComplete:()=>{while(scr.children.length>1)scr.removeChild(scr.firstChild);}});}
      else{while(scr.children.length>1)scr.removeChild(scr.firstChild);}
    };
    steps.forEach((s,i)=>{
      s.addEventListener('click',()=>go(i));
      s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i);}});
      s.querySelector('.prog i').addEventListener('animationend',()=>{if(cur===i)go((i+1)%steps.length);});
    });
    let inView=false,hover=false,focus=false,warm=false;
    const sync=()=>tour.classList.toggle('paused',!inView||hover||focus);
    new IntersectionObserver(([e])=>{inView=e.isIntersecting;sync();if(inView&&!warm){warm=true;steps.forEach(s=>{const im=new Image();im.src=pick(s.dataset.img);});}},{threshold:.35}).observe(grid);
    grid.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync();}});
    grid.addEventListener('pointerleave',()=>{hover=false;sync();});
    grid.addEventListener('focusin',()=>{focus=true;sync();});
    grid.addEventListener('focusout',()=>{focus=false;sync();});
    sync();
  });

  /* project screens: the first time each one shows, the screenshot is written in code (each project's own) and then
     rendered by a scan line, like the portrait at the top. Stops if a step is chosen meanwhile; never with reduced motion. */
  (()=>{
    if(reduce||!window.requestAnimationFrame||!window.IntersectionObserver)return;
    const CODE={
      'caso-nserp':['nserp',"const factura = await Facturacao.emitir({ cliente, linhas, iva: 0.16 }); Stock.saida(peca, 2); Mpesa.receber(factura.total); reserva.confirmar(); "],
      'caso-seaview':['seaview',"const reserva = await Booking.request({ checkin: '2026-12-18', checkout: '2026-12-21', adults: 2 }); UnitNights.hold(apartment, 15); GuestEmail.sendCode(guest); "],
      'caso-edu':['edufuturo',"const aula = curso.proximaAula(aluno); progresso.guardar(aula, 0.8); certificado.emitir(aluno, curso); turma.avisar('Nova aula'); "],
      'caso-nsedu':['nsedu',"const inscricao = semestre.inscrever(estudante, disciplinas); precedencias.verificar(inscricao); pauta.publicar(turma); propinas.cobrar(estudante); "],
      'caso-luxacess':['luxacess',"const pedido = await Checkout.enviar({ cesto, codigo, entrega: 'Maputo' }); StockLoja.guardar(pedido); PedidosLoja.confirmarPagamento(pedido); Factura.enviarPdf(cliente); "]
    };
    const GL='01<>/{}[]=;:+*#$&%abcdef';
    const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
    const reveal=(tour,scr,img)=>{
      const [name,SRC]=CODE[tour.id]||['app','app.render(); '];
      const nodes=[];
      const clean=()=>{nodes.forEach(n=>n.remove());scr.classList.remove('p-tracing','p-scanning');img.classList.remove('p-hold');};
      const W=scr.clientWidth,H=scr.clientHeight;
      if(!W||!H||!img.naturalWidth){clean();return;}
      const dpr=Math.min(devicePixelRatio||1,2),cw=Math.max(5,W/118),ch=cw*1.6,cols=Math.floor(W/cw),rows=Math.floor(H/ch);
      /* the image as the screen shows it (object-fit: cover from the top left) */
      const s=Math.max(W/img.naturalWidth,H/img.naturalHeight),sw=W/s,sh=H/s;
      let px;try{const o=document.createElement('canvas');o.width=cols;o.height=rows;const ox=o.getContext('2d',{willReadFrequently:true});ox.drawImage(img,0,0,sw,sh,0,0,cols,rows);px=ox.getImageData(0,0,cols,rows).data;}catch(e){clean();return;}
      const CW=Math.round(W*dpr),CH=Math.round(H*dpr);
      const mk=()=>{const k=document.createElement('canvas');k.width=CW;k.height=CH;return k;};
      const pc=mk(),pcx=pc.getContext('2d');if('filter' in pcx)pcx.filter='brightness(1.45) contrast(1.08) saturate(1.4)';pcx.drawImage(img,0,0,sw,sh,0,0,CW,CH);
      const mc=mk(),m=mc.getContext('2d');m.scale(dpr,dpr);
      const cv=mk(),scan=document.createElement('span'),chip=document.createElement('span');
      cv.className='p-code';scan.className='p-scan';chip.className='p-build';
      [cv,scan,chip].forEach(n=>{n.setAttribute('aria-hidden','true');scr.appendChild(n);nodes.push(n);});
      const c=cv.getContext('2d');
      const font='500 '+(ch*.84).toFixed(1)+'px "IBM Plex Mono",ui-monospace,Menlo,monospace';
      [m,c].forEach(x=>{x.textBaseline='middle';x.textAlign='center';x.font=font;});m.fillStyle='#fff';
      /* each cell a character of the project's code, written from the top left; the light areas a little fainter */
      const cells=[];let n=0;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=(y*cols+x)*4,lum=(px[i]*.2126+px[i+1]*.7152+px[i+2]*.0722)/255;
        cells.push({x:(x+.5)*cw,y:(y+.5)*ch,ch:SRC[n++%SRC.length],a:.5+.5*(1-lum),t:(x/cols)*.55+(y/rows)*.85+Math.random()*.22,s:0,g:''});}
      cells.forEach(q=>{q.e=q.t+.16+Math.random()*.2;});
      scr.style.setProperty('--sy','0%');scr.classList.add('p-tracing');img.classList.remove('p-hold');
      const active=new Set(),T_SCAN=1.55,D_SCAN=1.05,T_END=T_SCAN+D_SCAN+.3;
      const LINE=name+'.render()',OK=root.lang==='en'?' // done':' // pronto';
      let t=0,last=null,tick=0,typed=-1;
      const frame=now=>{
        if(!img.isConnected||scr.querySelectorAll('img').length>1){clean();return;}
        const dt=last==null?0:Math.min(.05,(now-last)/1000);last=now;t+=dt;tick++;
        if(t<T_SCAN+D_SCAN){
          for(const q of cells){if(q.s===2||t<q.t)continue;
            if(t>=q.e){if(q.ch!==' '){m.globalAlpha=q.a;m.fillText(q.ch,q.x,q.y);}q.s=2;active.delete(q);continue;}
            if(q.s===0||tick%3===0){q.g=GL[(Math.random()*GL.length)|0];q.s=1;active.add(q);}}
          c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,CW,CH);
          c.drawImage(mc,0,0);c.globalCompositeOperation='source-in';c.drawImage(pc,0,0);c.globalCompositeOperation='source-over';
          c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='rgba(169,182,255,.9)';for(const q of active)c.fillText(q.g,q.x,q.y);
        }
        if(t>=T_SCAN){const f=Math.min(1,(t-T_SCAN)/D_SCAN);scr.classList.toggle('p-scanning',f<1);scr.style.setProperty('--sy',(ease(f)*106).toFixed(2)+'%');}
        const ty=Math.floor((t-T_SCAN+.1)/.05);
        if(ty>=0&&ty!==typed&&ty<=LINE.length+OK.length){typed=ty;chip.classList.add('on');chip.innerHTML='<span>'+LINE.slice(0,ty)+'</span>'+(ty>LINE.length?'<b>'+OK.slice(0,ty-LINE.length)+'</b>':'')+'<i></i>';}
        if(t<T_END){requestAnimationFrame(frame);return;}
        scr.classList.remove('p-tracing','p-scanning');cv.remove();scan.remove();
        setTimeout(()=>chip.classList.remove('on'),2200);setTimeout(()=>chip.remove(),2800);
      };
      requestAnimationFrame(frame);
    };
    document.querySelectorAll('.tour').forEach(tour=>{
      const scr=tour.querySelector('.screen'),img=scr&&scr.querySelector('img');if(!img)return;
      img.classList.add('p-hold');
      const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();
        const ready=Promise.all([img.decode?img.decode().catch(()=>{}):null,document.fonts&&document.fonts.load?document.fonts.load('500 12px "IBM Plex Mono"').catch(()=>{}):null]);
        Promise.race([ready,new Promise(r=>setTimeout(r,1800))]).then(()=>{if(img.complete&&img.naturalWidth)reveal(tour,scr,img);else img.classList.remove('p-hold');});
      },{threshold:.4});
      io.observe(scr);
    });
  })();

  /* scrolls to a part of the page and leaves it clear of the header (each one's scroll-margin-top, in the CSS). The place is
     worked out from the real scroll: Lenis keeps its own, which can be one step behind and would stop short */
  const vai=t=>{if(!t)return;if(lenis)lenis.scrollTo(t.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(t).scrollMarginTop)||0));else t.scrollIntoView({behavior:reduce?'auto':'smooth'});};

  /* the bar with the five names. On a project page the name you are on comes into view. On the home page it follows the
     projects (down the page on the computer, sideways on the phone) and jumps to each one; and the phone's row goes back
     to the project someone returns from, with the browser's back button or with "Todos os projetos" */
  (()=>{
    const bar=document.querySelector('.pjs');if(!bar)return;
    const lista=bar.querySelector('.pjs-l'),nomes=[...lista.querySelectorAll('a')],narrow=matchMedia('(max-width: 999px)');
    const centra=(a,logo)=>{if(lista.scrollWidth>lista.clientWidth+2)lista.scrollTo({left:a.offsetLeft-(lista.clientWidth-a.offsetWidth)/2,behavior:logo||reduce?'auto':'smooth'});};
    const row=document.querySelector('.pj-grid');
    if(!row){const a=lista.querySelector('[aria-current]');if(a)centra(a,true);return;}
    /* the address (#p-nsedu) is on the card's picture, not on the link: a direct link would leave a focus frame around the card */
    const sitios=nomes.map(a=>document.querySelector(a.getAttribute('href'))),cards=sitios.map(s=>s.closest('.pj')),sitio=i=>cards[i].offsetLeft-cards[0].offsetLeft;
    let cur=-1;
    const marca=k=>{if(k===cur)return;cur=k;nomes.forEach((a,i)=>{if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});if(k>=0)centra(nomes[k]);};
    const segue=()=>{let k=-1;
      if(narrow.matches){const x=row.scrollLeft;if(x>=row.scrollWidth-row.clientWidth-4)k=cards.length-1;else{let m=1e9;cards.forEach((c,i)=>{const d=Math.abs(sitio(i)-x);if(d<m){m=d;k=i;}});}}
      else{const y=innerHeight*.45;cards.forEach((c,i)=>{if(c.getBoundingClientRect().top<=y)k=i;});bar.classList.toggle('presa',bar.getBoundingClientRect().top<=62&&scrollY>0);}
      marca(k);};
    nomes.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();e.stopImmediatePropagation();
      if(narrow.matches)row.scrollTo({left:sitio(i),behavior:reduce?'auto':'smooth'});else vai(sitios[i]);
      if(!e.detail)cards[i].focus({preventScroll:true});}));
    const ses=v=>{try{if(v==null)return +sessionStorage.getItem('ns-pj')||0;sessionStorage.setItem('ns-pj',Math.round(v));}catch(e){}return 0;};
    addEventListener('pagehide',()=>ses(row.scrollLeft));
    const nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],i=sitios.findIndex(c=>'#'+c.id===location.hash);
    if(narrow.matches){if(nav&&nav.type==='back_forward')row.scrollLeft=ses();else if(i>=0)row.scrollLeft=sitio(i);}
    row.addEventListener('scroll',segue,{passive:true});addEventListener('scroll',segue,{passive:true});addEventListener('resize',segue);segue();
  })();

  /* "Projetos" in the header: the arrow, or the mouse resting on the word, opens the five projects under the header.
     Esc, a click outside, scrolling away or moving on with the keyboard closes it */
  (()=>{
    const b=document.getElementById('pmBtn'),hd=document.querySelector('.nav');if(!b||!hd)return;
    const w=b.parentNode,PJ=[['nserp','nsERP'],['seaview','Seaview'],['edufuturo','EduFuturo'],['nsedu','nsEDU'],['luxacess','Luxacess Bedrooms']],pag=location.pathname.split('/').pop();
    let p=null,t=0,aberto=false,quando=0,y0=0;
    const faz=()=>{if(p)return;p=document.createElement('div');p.className='pm';p.id='pm';p.hidden=true;p.setAttribute('role','group');p.dataset.ta='gProj';p.setAttribute('aria-label',L().gProj);
      p.innerHTML='<div class="wrap">'+PJ.map(([k,n],i)=>'<a href="projeto-'+k+'.html"'+(pag==='projeto-'+k+'.html'?' aria-current="page"':'')+'><span class="pm-i"><img src="media/cenas/'+k+'-m.webp" width="800" height="500" alt=""></span><b>'+n+'</b><small data-t="pj'+(i+1)+'t">'+L()['pj'+(i+1)+'t']+'</small></a>').join('')+'</div>';
      hd.appendChild(p);b.setAttribute('aria-controls','pm');
      p.addEventListener('pointerenter',()=>clearTimeout(t));p.addEventListener('pointerleave',sai);};
    const abre=foco=>{clearTimeout(t);faz();if(!aberto){aberto=true;quando=Date.now();y0=scrollY;p.hidden=false;hd.classList.add('aberta');b.setAttribute('aria-expanded','true');}if(foco)p.querySelector('a').focus({preventScroll:true});};
    const fecha=volta=>{clearTimeout(t);if(!aberto)return;aberto=false;const dentro=p.contains(document.activeElement);p.hidden=true;hd.classList.remove('aberta');b.setAttribute('aria-expanded','false');if(volta&&dentro)b.focus({preventScroll:true});};
    function sai(e){if(e.pointerType!=='mouse')return;clearTimeout(t);t=setTimeout(fecha,260);}
    hd.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')faz();},{once:true});
    w.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(t);t=setTimeout(abre,120);});
    w.addEventListener('pointerleave',sai);
    /* the mouse has just opened it: the click that follows does not close it */
    b.addEventListener('click',e=>{if(aberto&&Date.now()-quando>400)fecha();else abre(!e.detail);});
    w.querySelector('a').addEventListener('click',()=>fecha());
    addEventListener('keydown',e=>{if(e.key==='Escape'&&aberto)fecha(true);});
    hd.addEventListener('focusout',e=>{const r=e.relatedTarget;if(aberto&&r&&!p.contains(r)&&!w.contains(r))fecha();});
    document.addEventListener('pointerdown',e=>{if(aberto&&!p.contains(e.target)&&!w.contains(e.target))fecha();});
    addEventListener('scroll',()=>{if(aberto&&Math.abs(scrollY-y0)>60)fecha(true);},{passive:true});
    addEventListener('pageshow',e=>{if(e.persisted)fecha();});
  })();

  /* a page is fetched while the pointer rests on its link, so it opens at once (Chrome and Edge; the others ignore it) */
  if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){const r=document.createElement('script');r.type='speculationrules';
    r.textContent=JSON.stringify({prefetch:[{where:{and:[{href_matches:'/*.html'},{not:{selector_matches:'[target=_blank]'}}]},eagerness:'moderate'}]});document.body.appendChild(r);}

  /* phones and tablets: the rows that scroll sideways (the CSS) get their dots, and each project's row of steps
     follows the screen (the autoplay moves the row) and drives it (the card a swipe settles on becomes the step) */
  (()=>{
    const narrow=matchMedia('(max-width: 999px)');
    const at=(items,i)=>items[i].offsetLeft-items[0].offsetLeft;
    const near=(row,items)=>{const x=row.scrollLeft;if(x>=row.scrollWidth-row.clientWidth-4)return items.length-1;let k=0,best=1e9;items.forEach((it,i)=>{const d=Math.abs(at(items,i)-x);if(d<best){best=d;k=i;}});return k;};
    const dots=(row,items,extra)=>{
      if(!row||items.length<2)return;
      const d=document.createElement('div');d.className='lado-dots'+(extra?' '+extra:'');d.setAttribute('aria-hidden','true');
      items.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.addEventListener('click',()=>row.scrollTo({left:at(items,i),behavior:reduce?'auto':'smooth'}));d.appendChild(b);});
      row.after(d);
      const upd=()=>{const k=near(row,items);[...d.children].forEach((b,i)=>b.classList.toggle('on',i===k));};
      row.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
    };
    const svc=document.querySelector('.svc-grid');if(svc)dots(svc,[...svc.children],'svc-dots');
    const tl=document.getElementById('tl');if(tl)dots(tl,[...tl.querySelectorAll(':scope > li')]);
    /* the row of phone screens has nothing to press inside, so where it scrolls the keyboard must reach the row itself */
    const mv=document.querySelector('.mv-row');if(mv){dots(mv,[...mv.children]);const foco=()=>{if(narrow.matches)mv.tabIndex=0;else mv.removeAttribute('tabindex');};narrow.addEventListener('change',foco);foco();}
    document.querySelectorAll('.tour').forEach(tour=>{
      const row=tour.querySelector('.steps'),items=[...row.querySelectorAll('.step')];if(!tour._go||items.length<2)return;
      let fromRow=false,wait;
      tour.addEventListener('passo',e=>{if(!narrow.matches||fromRow)return;row.scrollTo({left:at(items,e.detail),behavior:reduce?'auto':'smooth'});});
      row.addEventListener('scroll',()=>{if(!narrow.matches)return;clearTimeout(wait);wait=setTimeout(()=>{const k=near(row,items);if(!items[k].classList.contains('on')){fromRow=true;tour._go(k);fromRow=false;}},140);},{passive:true});
    });
  })();

  /* hero shader */
  const cv=document.getElementById('gl'),gl=cv?cv.getContext('webgl',{antialias:false}):null;
  let heroVis=true;
  if(gl){
    const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs=`precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 c0,c1,c2;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 mm=(m*r-.5*r)/r.y;float d=length(p-mm);
  vec2 q=vec2(fbm(p*1.4+vec2(0.,t*.07)),fbm(p*1.4+vec2(5.2,-t*.06)));
  vec2 w=vec2(fbm(p*1.8+q*2.2+vec2(t*.05,0.)+.7*exp(-d*2.2)),fbm(p*1.8+q*2.2+vec2(8.3,2.8)));
  float f=fbm(p*1.6+w*1.6);
  vec3 col=c0;col=mix(col,c2,smoothstep(.3,.9,f)*.9);col=mix(col,c1,smoothstep(.6,1.05,f+.3*exp(-d*2.4))*.7);
  col+=c1*.14*exp(-d*3.2);
  float lines=smoothstep(.0,.02,abs(fract(f*10.)-.5)-.47);col=mix(col,vec3(1.),lines*.04);
  col=mix(c0,col,smoothstep(0.,.45,uv.y));
  gl_FragColor=vec4(col,1.);}`;
    const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s;};
    const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
    if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
      gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      const U=k=>gl.getUniformLocation(pr,k);const uR=U('r'),uT=U('t'),uM=U('m');
      const c0L=U('c0'),c1L=U('c1'),c2L=U('c2');const pal=l=>{gl.useProgram(pr);gl.uniform3fv(c0L,rgb(l?'#f1f2f6':'#08090b'));gl.uniform3fv(c1L,rgb(l?'#3a52f0':'#4f6bff'));gl.uniform3fv(c2L,rgb(l?'#c9d0fb':'#151a45'));};pal(isLight());themeHooks.push(pal);
      const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);};
      size();addEventListener('resize',size);
      let m=[.7,.6],mt=[.7,.6];const hero=document.getElementById('hero');
      hero.addEventListener('pointermove',e=>{const rc=cv.getBoundingClientRect();mt=[(e.clientX-rc.left)/rc.width,1-(e.clientY-rc.top)/rc.height];});
      new IntersectionObserver(([e])=>heroVis=e.isIntersecting).observe(hero);
      const t0=performance.now();
      const draw=()=>{m[0]+=(mt[0]-m[0])*.05;m[1]+=(mt[1]-m[1])*.05;gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,(performance.now()-t0)/1000);gl.uniform2f(uM,m[0],m[1]);gl.drawArrays(gl.TRIANGLES,0,3);};
      if(reduce)draw();else(function loop(){if(heroVis)draw();requestAnimationFrame(loop);})();
    }
  }

  /* letters react to the cursor (variable font width/weight) */
  const living=(scope)=>{if(!scope)return;let chars=[...scope.querySelectorAll('.ch')],st=chars.map(()=>({w:125,g:800}));let px=-9999,py=-9999,act=false;scope._refresh=()=>{chars=[...scope.querySelectorAll('.ch')];st=chars.map(()=>({w:125,g:800}));};
    scope.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;act=true;});scope.addEventListener('pointerleave',()=>{px=py=-9999;});
    (function loop(){if(act){let still=true;chars.forEach((c,i)=>{const r=c.getBoundingClientRect(),dx=px-(r.left+r.width/2),dy=py-(r.top+r.height/2),k=Math.exp(-(dx*dx+dy*dy)/(2*170*170)),s=st[i];
      const tw=125-55*k,tg=800-500*k;s.w+=(tw-s.w)*.14;s.g+=(tg-s.g)*.14;if(Math.abs(tw-s.w)>.2)still=false;c.style.fontVariationSettings=`"wdth" ${s.w.toFixed(1)},"wght" ${s.g.toFixed(0)}`;});if(still&&px<-9000)act=false;}
      requestAnimationFrame(loop);})();};
  if(fine&&!reduce){living(document.getElementById('hero'));living(document.getElementById('contacto'));}

  /* cursor + magnetic */
  if(fine&&!reduce){
    const cur=document.getElementById('cur'),lab=document.getElementById('curl');let x=-100,y=-100,cx=x,cy=y;
    addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;});
    (function loop(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop);})();
    document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('hover'));el.addEventListener('mouseleave',()=>cur.classList.remove('hover'));});
    document.querySelectorAll('[data-cursor]').forEach(el=>{el.addEventListener('mouseenter',()=>{lab.textContent=el.dataset.cursor;cur.classList.add('label');});el.addEventListener('mouseleave',()=>cur.classList.remove('label'));});
    document.querySelectorAll('.mag').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`;});
      el.addEventListener('mouseleave',()=>{el.animate([{transform:el.style.transform||'none'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'});el.style.transform='';});});
  }


  /* 3D sphere */
  (function(){const sp=document.getElementById('sphere');if(!sp)return;const its=[...sp.querySelectorAll('.orb')],N=its.length;
    const pts=its.map((_,i)=>{const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=Math.PI*(3-Math.sqrt(5))*i;return[Math.cos(th)*r,y,Math.sin(th)*r];});
    let ax=-.3,ay=0,vx=0,vy=.005,drag=false,lx=0,ly=0,vis=true;
    const render=()=>{const R=sp.clientWidth*.36,cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);
      pts.forEach((p,i)=>{let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1];const y2=y*cx-z*sx,z2=y*sx+z*cx,k=(z2+1)/2;
        its[i].style.transform=`translate3d(${(x*R).toFixed(1)}px,${(y2*R).toFixed(1)}px,0) scale(${(.55+.6*k).toFixed(3)})`;its[i].style.opacity=(.2+.8*k).toFixed(2);its[i].style.zIndex=Math.round(k*100);});};
    sp.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;sp.setPointerCapture(e.pointerId);});
    sp.addEventListener('pointermove',e=>{if(!drag)return;vy=(e.clientX-lx)*.005;vx=-(e.clientY-ly)*.005;ay+=vy;ax+=vx;lx=e.clientX;ly=e.clientY;});
    const up=()=>drag=false;sp.addEventListener('pointerup',up);sp.addEventListener('pointercancel',up);
    new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(sp);addEventListener('resize',render);render();
    if(!reduce)(function loop(){if(vis&&!drag){vy+=(.005-vy)*.02;vx*=.95;ay+=vy;ax+=vx;ax=Math.max(-1.2,Math.min(1.2,ax));render();}else if(drag)render();requestAnimationFrame(loop);})();
  })();

  /* the strip of technologies moves with the page and rests when the page rests: nothing runs by itself beside the text */
  const rail=document.querySelector('.rail');
  if(rail&&!reduce){let x=0,vel=0,last=scrollY,ativo=false;
    const loop=()=>{const d=scrollY-last;last=scrollY;vel+=(d-vel)*.12;x-=vel*.45;const half=rail.scrollWidth/2;if(x<-half)x+=half;if(x>0)x-=half;rail.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;
      if(Math.abs(vel)>.02||d)requestAnimationFrame(loop);else ativo=false;};
    addEventListener('scroll',()=>{if(!ativo){ativo=true;requestAnimationFrame(loop);}},{passive:true});}

  /* progress bar */
  const navEl=document.querySelector('.nav'),navLinks=[...document.querySelectorAll('.nav nav a')],navInd=document.getElementById('navInd');
  let navCur=null;
  function navMark(){const pag=document.body.dataset.pag||'';const a=navLinks.find(l=>l.dataset.sec?(l.dataset.pag===pag&&navCur===l.dataset.sec):(l.dataset.pag===pag||navCur===l.dataset.pag));navLinks.forEach(l=>l.classList.toggle('on',l===a));
    /* "Contacto" is a button of its own: no line under it */
    if(a&&a.offsetWidth&&a.dataset.pag!=='contacto'){navInd.style.left=a.offsetLeft+'px';navInd.style.width=a.offsetWidth+'px';navInd.style.opacity=1;}else navInd.style.opacity=0;}
  {const ids=['projetos','servicos','stack','percurso','contacto'],seen={};
    const io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.target.id]=e.isIntersecting);navCur=ids.slice().reverse().find(i=>seen[i])||null;navMark();},{rootMargin:'-35% 0px -60% 0px'});
    ids.forEach(i=>{const el=document.getElementById(i);if(el)io.observe(el);});addEventListener('resize',navMark);}
  const onNavScroll=()=>navEl.classList.toggle('scrolled',scrollY>24);addEventListener('scroll',onNavScroll,{passive:true});onNavScroll();
  const pbar=document.getElementById('pbar');
  addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;pbar.style.transform=`scaleX(${h>0?scrollY/h:0})`;},{passive:true});


  /* ---------- statement (re-built per language) ---------- */
  const stP=document.getElementById('words');let stTween=null;
  const wrapW=node=>{[...node.childNodes].forEach(nd=>{if(nd.nodeType===3){const f=document.createDocumentFragment();nd.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.appendChild(document.createTextNode(t));else{const sp=document.createElement('span');sp.className='w';sp.textContent=t;f.appendChild(sp);}});nd.replaceWith(f);}else if(nd.nodeType===1)wrapW(nd);});};
  function setStatement(){if(!stP)return;stP.innerHTML=L().st;wrapW(stP);
    if(gsapReady&&!reduce){if(stTween){stTween.scrollTrigger&&stTween.scrollTrigger.kill();stTween.kill();}
      stTween=gsap.fromTo(stP.querySelectorAll('.w'),{opacity:.64},{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:stP,start:'top 80%',end:'bottom 45%',scrub:true}});}}

  /* ---------- contact headline per language ---------- */
  const splitInto=(el,txt)=>{el.textContent='';for(const c of txt){const sp=document.createElement('span');sp.className='ch';sp.textContent=c;el.appendChild(sp);}};
  function setCTA(){const a=document.getElementById('cta1'),b=document.getElementById('cta2');if(!a||!b)return;splitInto(a,L().cta1);splitInto(b,L().cta2);const sc=document.getElementById('contacto');sc&&sc._refresh&&sc._refresh();}

  /* ---------- WhatsApp composer ---------- */
  const tys=[...document.querySelectorAll('.ty')],fName=document.getElementById('fName'),fMsg=document.getElementById('fMsg'),fSend=document.getElementById('fSend');let tyK='ty1';
  function updateMsg(){if(!fName||!fMsg||!fSend)return;const txt=L().msg(fName.value.trim(),L().tyP[tyK],fMsg.value.trim());fSend.href='https://wa.me/258875043136?text='+encodeURIComponent(txt);}
  tys.forEach(b=>b.addEventListener('click',()=>{tys.forEach(x=>x.classList.toggle('on',x===b));tyK=b.dataset.k;updateMsg();}));
  [fName,fMsg].forEach(el=>el&&el.addEventListener('input',updateMsg));
  const composer=document.getElementById('composer');if(composer){composer.addEventListener('submit',e=>e.preventDefault());const ty=new URLSearchParams(location.search).get('ty'),b=ty&&tys.find(x=>x.dataset.k===ty);if(b)b.click();}

  /* ---------- floating back-to-top with reading ring ---------- */
  const fab=document.getElementById('fab'),ring=document.getElementById('fabRing');
  /* the floating buttons ("Falar comigo" on the phone, back to top) stay away while someone reads down the page and come back
     on the way up, when they are looking for something; and they leave with the form and the footer, which they would cover */
  const fale=document.getElementById('fale');
  let noFim=false,sobe=false,yAnt=scrollY;
  const onS=()=>{const h=document.documentElement.scrollHeight-innerHeight,pr=h>0?scrollY/h:0,d=scrollY-yAnt;
    if(Math.abs(d)>6){sobe=d<0;yAnt=scrollY;}
    const ver=sobe&&scrollY>innerHeight*.6&&!noFim;fab.classList.toggle('on',ver);if(fale)fale.classList.toggle('on',ver);
    ring.style.strokeDashoffset=(150.8*(1-pr)).toFixed(1);};
  addEventListener('scroll',onS,{passive:true});onS();
  {const fim=document.getElementById('contacto')||document.querySelector('footer');if(fim)new IntersectionObserver(([e])=>{noFim=e.isIntersecting;onS();},{rootMargin:'0px 0px -15% 0px'}).observe(fim);}

  /* ---------- theme + language toggles ---------- */
  const themeBtn=document.getElementById('themeBtn'),langBtn=document.getElementById('langBtn');
  const toggleTheme=()=>{const nx=isLight()?'dark':'light';root.dataset.theme=nx;store.set('ns-theme',nx);toast(nx==='light'?L().themeL:L().themeD);};
  themeBtn.addEventListener('click',toggleTheme);
  function applyLang(){
    root.lang=lang==='pt'?'pt':'en';
    document.querySelectorAll('[data-t]').forEach(el=>{const v=L()[el.dataset.t];if(v!=null)el.textContent=v;});
    document.querySelectorAll('[data-th]').forEach(el=>{const v=L()[el.dataset.th];if(v!=null)el.innerHTML=v;});
    document.querySelectorAll('[data-tp]').forEach(el=>{const v=L()[el.dataset.tp];if(v!=null)el.placeholder=v;});
    document.querySelectorAll('[data-ta]').forEach(el=>{const v=L()[el.dataset.ta];if(v!=null)el.setAttribute('aria-label',v);});
    langBtn.textContent=lang==='pt'?'EN':'PT';langBtn.setAttribute('aria-label',langBtn.textContent+': '+L().langT);
    /* the résumé opens in the language of the page */
    document.querySelectorAll('a[href^="Nuryan-Sultane-CV"]').forEach(a=>a.setAttribute('href',lang==='pt'?'Nuryan-Sultane-CV.pdf':'Nuryan-Sultane-CV-EN.pdf'));
    setStatement();setCTA();wi=0;scrGen++;scr.textContent=WORDS()[0];tick();updateMsg();
    document.querySelectorAll('.tour').forEach(t=>t._ui&&t._ui());navMark();
    root.classList.remove('espera');
  }
  const toggleLang=()=>{lang=lang==='pt'?'en':'pt';store.set('ns-lang',lang);applyLang();toast(lang==='pt'?'Português':'English');};
  langBtn.addEventListener('click',toggleLang);
  document.querySelector('.hmail')?.addEventListener('click',()=>copyText('sultanenuryan8@gmail.com',L().emailC));
  (function(){const ph=document.getElementById('hphoto');if(!ph||reduce||!fine)return;let tx=0,ty=0,cx=0,cy=0;
    document.getElementById('hero').addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;});
    (function loop(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;ph.style.translate=`${(cx*-14).toFixed(1)}px ${(cy*-8).toFixed(1)}px`;requestAnimationFrame(loop);})();})();

  /* ---------- command palette (Ctrl/⌘ + K) ---------- */
  const cmd=document.getElementById('cmd'),cIn=document.getElementById('cmdIn'),cList=document.getElementById('cmdList'),cmdBtn=document.getElementById('cmdBtn');
  const mac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
  if(fine)cmdBtn.textContent=mac?'⌘K':'Ctrl K';else{cmdBtn.classList.add('menu');cmdBtn.innerHTML='<span class="mm-rot">Menu</span><svg class="mm-ham" viewBox="0 0 16 16" aria-hidden="true"><path class="l1" d="M2 5.5h12"/><path class="l2" d="M2 10.5h12"/></svg>';}document.getElementById('cmdKey').textContent=mac?'⌘K':'Ctrl K';
  const goTo=sel=>vai(document.querySelector(sel));
  const clickEl=sel=>{const el=document.querySelector(sel);if(el)el.click();};
  const goPage=(pag,sel)=>{if(sel&&document.querySelector(sel)){goTo(sel);return;}location.href=pag+(sel||'');};
  const playOn=(pag,sel)=>{const el=document.querySelector(sel);if(el)el.click();else location.href=pag;};
  const openLink=(sel,url)=>{const el=document.querySelector(sel);if(el)el.click();else window.open(url,'_blank','noopener');};
  const ICO=id=>'<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-'+id+'"/></svg>';
  /* the menu, in groups: the pages, each project (and its video), the contacts, the preferences; the page you are on is marked */
  const aquiF=location.pathname.split('/').pop()||'index.html';
  const irPara=f=>{if(f===aquiF)goTo('#inicio');else location.href=f;};
  const cmds=()=>{const a=L().gPag,b=L().gProj,c=L().gCont,d=L().gPref;return[
    {g:a,i:'home',l:L().cHome,f:'index.html',r:()=>irPara('index.html')},
    {g:a,i:'grid',l:L().c1,r:()=>goPage('index.html','#projetos')},
    {g:a,i:'case',l:L().c12,f:'servicos.html',r:()=>goPage('servicos.html','#servicos')},
    {g:a,i:'layers',l:L().c2,r:()=>goPage('percurso.html','#stack')},
    {g:a,i:'route',l:L().c3,f:'percurso.html',r:()=>goPage('percurso.html','#percurso')},
    {g:a,i:'mail',l:L().c4,f:'contacto.html',r:()=>goPage('contacto.html','#contacto')},
    {g:b,n:'01',l:'nsERP',f:'projeto-nserp.html',r:()=>irPara('projeto-nserp.html')},
    {g:b,n:'02',l:'Seaview',f:'projeto-seaview.html',r:()=>irPara('projeto-seaview.html')},
    {g:b,n:'03',l:'EduFuturo',f:'projeto-edufuturo.html',r:()=>irPara('projeto-edufuturo.html')},
    {g:b,n:'04',l:'nsEDU',f:'projeto-nsedu.html',r:()=>irPara('projeto-nsedu.html')},
    {g:b,n:'05',l:'Luxacess Bedrooms',f:'projeto-luxacess.html',r:()=>irPara('projeto-luxacess.html')},
    {g:b,i:'play',l:L().c5,r:()=>playOn('projeto-nserp.html','#caso-nserp .vbtn')},
    {g:b,i:'play',l:L().c14,r:()=>playOn('projeto-seaview.html','#caso-seaview .vbtn')},
    {g:b,i:'play',l:L().c6,r:()=>playOn('projeto-edufuturo.html','#caso-edu .vbtn')},
    {g:b,i:'play',l:L().c13,r:()=>playOn('projeto-nsedu.html','#caso-nsedu .vbtn')},
    {g:b,i:'play',l:L().c15,r:()=>playOn('projeto-luxacess.html','#caso-luxacess .vbtn')},
    {g:c,i:'copy',l:L().c7,r:()=>copyText('sultanenuryan8@gmail.com',L().emailC)},
    {g:c,i:'wa',l:L().c8,r:()=>openLink('.c-row[href*="wa.me"]','https://wa.me/258875043136')},
    {g:c,i:'in',l:L().c11,r:()=>openLink('footer a[href*="linkedin"]','https://www.linkedin.com/in/nuryan-sultane-01371044a')},
    {g:c,i:'gh',l:L().c9,r:()=>openLink('footer a[href*="github"]','https://github.com/nuryansultane')},
    {g:c,i:'file',l:L().c10,r:()=>clickEl('footer a[data-t-cv]')},
    {g:d,i:isLight()?'moon':'sun',l:isLight()?L().themeD:L().themeL,r:toggleTheme},
    {g:d,i:'globe',l:L().langT,r:toggleLang}];};
  let cSel=0,cItems=[];
  const norm=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  function renderCmd(rolar){const q=norm(cIn.value||'');cItems=cmds().filter(c=>!q||norm(c.l).includes(q)||norm(c.g).includes(q));cSel=Math.min(cSel,Math.max(0,cItems.length-1));
    cList.innerHTML=cItems.length?cItems.map((c,k)=>(k===0||cItems[k-1].g!==c.g?'<li class="cmd-g" role="presentation">'+c.g+'</li>':'')+'<li role="option" data-k="'+k+'" class="'+(k===cSel?'on':'')+'" aria-selected="'+(k===cSel)+'"'+(c.f===aquiF?' aria-current="page"':'')+'><span class="ic'+(c.n?' n':'')+'">'+(c.n||ICO(c.i))+'</span><span class="cl">'+c.l+'</span>'+(c.f===aquiF?'<span class="cmd-aqui">'+L().cAqui+'</span>':'')+(k===cSel&&fine?'<kbd class="cmd-ent">'+ICO('enter')+'</kbd>':'')+'</li>').join(''):'<li class="cmd-empty">'+L().empty+'</li>';
    /* with the arrow keys, the chosen line (and its group's title) stays in view */
    const on=rolar&&cList.querySelector('li.on');if(on){const p=on.previousElementSibling,g=p&&p.classList.contains('cmd-g')?p.offsetHeight:0,t=on.offsetTop-g,b=on.offsetTop+on.offsetHeight;if(t<cList.scrollTop)cList.scrollTop=t-8;else if(b>cList.scrollTop+cList.clientHeight)cList.scrollTop=b-cList.clientHeight+8;}}
  const openCmd=()=>{cIn.value='';cSel=0;renderCmd();if(cmd.showModal){if(!cmd.open)cmd.showModal();}else cmd.setAttribute('open','');if(fine)setTimeout(()=>cIn.focus(),30);};
  const closeCmd=()=>{if(cmd.close)cmd.close();else cmd.removeAttribute('open');};
  const runCmd=k=>{const c=cItems[k];if(!c)return;closeCmd();setTimeout(c.r,60);};
  cmdBtn.addEventListener('click',()=>{if(!fine&&document.getElementById('mm'))alternarMenu();else openCmd();});document.getElementById('cmdFoot').addEventListener('click',openCmd);
  cIn.addEventListener('input',()=>{cSel=0;renderCmd();});
  cIn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();cSel=(cSel+1)%Math.max(1,cItems.length);renderCmd(1);}else if(e.key==='ArrowUp'){e.preventDefault();cSel=(cSel-1+cItems.length)%Math.max(1,cItems.length);renderCmd(1);}else if(e.key==='Enter'){e.preventDefault();runCmd(cSel);}});
  cList.addEventListener('click',e=>{const li=e.target.closest('li[data-k]');if(li)runCmd(+li.dataset.k);});
  cList.addEventListener('mousemove',e=>{const li=e.target.closest('li[data-k]');if(li&&+li.dataset.k!==cSel){cSel=+li.dataset.k;renderCmd();}});
  cmd.addEventListener('click',e=>{if(e.target===cmd)closeCmd();});
  addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cmd.open?closeCmd():openCmd();}});

  document.querySelectorAll('.sv').forEach(b=>{
    b.addEventListener('click',()=>{if(!document.getElementById('composer')){location.href='contacto.html?ty='+encodeURIComponent(b.dataset.ty)+'#composer';return;}const t=tys.find(x=>x.dataset.k===b.dataset.ty);if(t)t.click();goTo('#composer');if(fine)setTimeout(()=>fName.focus({preventScroll:true}),1100);});
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');});
  });

  /* the phone menu: a small panel under the Menu button with the six pages; the button turns into "Fechar" with a cross.
     A tap outside, Esc or a link closes it; the header (language, theme) stays usable above the veil */
  const mm=document.getElementById('mm'),mmFundo=document.getElementById('mmFundo');let mmAberto=false;
  const mmRotulo=()=>{const r=cmdBtn.querySelector('.mm-rot');if(!r)return;if(mmAberto){r.dataset.t='close';r.textContent=L().close;}else{delete r.dataset.t;r.textContent='Menu';}};
  const mmSitio=()=>{const n=document.querySelector('.nav');if(n)mm.style.top=Math.round(n.getBoundingClientRect().bottom+8)+'px';};
  function abrirMenu(){
    if(!mm||mmAberto)return;mmAberto=true;mmSitio();
    mm.hidden=false;mmFundo.hidden=false;cmdBtn.setAttribute('aria-expanded','true');mmRotulo();
    if(!reduce){
      gsap.fromTo(mmFundo,{opacity:0},{opacity:1,duration:.3,ease:'power2.out'});
      /* no clearProps here: clearing the transform at the end makes Chrome rebuild the panel and drop the focus inside it */
      gsap.fromTo(mm,{opacity:0,y:-8,scale:.96},{opacity:1,y:0,scale:1,duration:.4,ease:'expo.out'});
      gsap.fromTo(mm.querySelectorAll('a'),{opacity:0,y:-6},{opacity:1,y:0,duration:.45,ease:'expo.out',stagger:.03,delay:.05});
    }
    const a=mm.querySelector('[aria-current]')||mm.querySelector('a');if(a)a.focus({preventScroll:true});
  }
  function fecharMenu(logo){
    if(!mm||!mmAberto)return;mmAberto=false;cmdBtn.setAttribute('aria-expanded','false');mmRotulo();
    const tudo=[mm,mmFundo,...mm.querySelectorAll('a')];
    const fim=()=>{mm.hidden=true;mmFundo.hidden=true;gsap.set(tudo,{clearProps:'opacity,transform'});};
    gsap.killTweensOf(tudo);
    if(logo||reduce)fim();else gsap.to([mm,mmFundo],{opacity:0,duration:.18,ease:'power2.out',onComplete:fim});
    if(mm.contains(document.activeElement))cmdBtn.focus({preventScroll:true});
  }
  const alternarMenu=()=>{if(mmAberto)fecharMenu();else abrirMenu();};
  if(mm){
    /* on a touch screen the Menu button names itself, and the footer's keyboard hint (Ctrl K) goes: there is no keyboard */
    if(!fine){cmdBtn.removeAttribute('data-ta');cmdBtn.removeAttribute('aria-label');cmdBtn.setAttribute('aria-controls','mm');cmdBtn.setAttribute('aria-expanded','false');const cf=document.getElementById('cmdFoot');if(cf)cf.remove();}
    mmFundo.addEventListener('click',()=>fecharMenu());
    addEventListener('keydown',e=>{if(e.key==='Escape'&&mmAberto){e.preventDefault();fecharMenu();cmdBtn.focus({preventScroll:true});}});
    /* with the keyboard, leaving the panel for the page closes it (the header keeps it open) */
    mm.addEventListener('focusout',e=>{const p=e.relatedTarget;if(mmAberto&&p&&!mm.contains(p)&&!p.closest('.nav'))fecharMenu(true);});
    addEventListener('resize',()=>{if(mmAberto)mmSitio();});
    /* a link to this same page closes the menu at once (then the page scrolls there); another page simply opens */
    mm.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href);}catch(x){return;}
      const p=s=>s.replace(/index\.html$/,'');if(p(u.pathname)===p(location.pathname)){fecharMenu(true);if(!u.hash){e.preventDefault();goTo('#inicio');}}},true);
    mm.querySelectorAll('[data-f]').forEach(a=>{if(a.dataset.f===aquiF)a.setAttribute('aria-current','page');});
    /* on a project page, "Projetos" is where you are */
    if(/^projeto-/.test(aquiF))mm.querySelector('a[href="index.html#projetos"]')?.setAttribute('aria-current','true');
    addEventListener('pageshow',e=>{if(e.persisted)fecharMenu(true);});
  }

  /* the footer marks the page you are on; pressing it goes back to the top instead of loading the page again */
  document.querySelectorAll('footer nav a').forEach(a=>{if(a.getAttribute('href')!==aquiF)return;a.setAttribute('aria-current','page');a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();goTo('#inicio');});});

  applyLang();
  /* on the phone the process and the timeline slide sideways: the keyboard can reach them too */
  document.querySelectorAll('.proc-track,#tl').forEach(e=>{if(getComputedStyle(e).overflowX==='auto'&&e.scrollWidth>e.clientWidth+4)e.tabIndex=0;});

  if(reduce||!window.gsap){root.classList.remove('loading','trace');document.querySelectorAll('.pc').forEach(p=>p.classList.add('is-on'));return;}
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){lenis=new Lenis({duration:1.15,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    const here=p=>p.replace(/index\.html$/,'');document.querySelectorAll('a[href*="#"]').forEach(a=>{let u;try{u=new URL(a.href);}catch(e){return;}if(!u.hash||here(u.pathname)!==here(location.pathname))return;a.addEventListener('click',e=>{const t=document.querySelector(u.hash);if(t){e.preventDefault();vai(t);}});});}

  /* hero photo: the portrait is written in code, then rendered into the photo */
  const trace=(()=>{const ph=document.getElementById('hphoto'),img=ph&&ph.querySelector('img');
    if(!ph||!img||!window.requestAnimationFrame){root.classList.remove('trace');return null;}
    const show=()=>{ph.classList.remove('tracing','scanning');root.classList.remove('trace');};
    const SRC="const nuryan = { role: 'full-stack', from: 'Moçambique', stack: ['Laravel', 'React', 'TypeScript', 'Node.js', 'MariaDB', 'Tailwind'] }; nuryan.build('nsERP'); nuryan.build('EduFuturo'); nuryan.build('nsEDU'); export default nuryan; ";
    const GL='01<>/{}[]=;:+*#$&%abcdef';
    const run=()=>{
      const W=ph.clientWidth,H=ph.clientHeight;if(!W||!H){show();return;}
      const dpr=Math.min(window.devicePixelRatio||1,2),cw=Math.max(4.2,W/128),ch=cw*1.55,cols=Math.floor(W/cw),rows=Math.floor(H/ch);
      let px;try{const o=document.createElement('canvas');o.width=cols;o.height=rows;const ox=o.getContext('2d',{willReadFrequently:true});ox.drawImage(img,0,0,cols,rows);px=ox.getImageData(0,0,cols,rows).data;}catch(e){show();return;}
      const dark=getComputedStyle(root).getPropertyValue('--bg').trim().toLowerCase()==='#08090b';
      const hot=dark?'169,182,255':'58,82,240',CW=Math.round(W*dpr),CH=Math.round(H*dpr);
      const mk=()=>{const k=document.createElement('canvas');k.width=CW;k.height=CH;return k;};
      /* the photo, lifted in dark mode so the black suit still reads */
      const pc=mk(),pcx=pc.getContext('2d');if('filter' in pcx)pcx.filter=dark?'brightness(1.9) contrast(1.12) saturate(1.1)':'contrast(1.18)';pcx.drawImage(img,0,0,CW,CH);
      /* the stencil: settled characters in solid white */
      const mc=mk(),m=mc.getContext('2d');m.scale(dpr,dpr);
      const cv=document.createElement('canvas'),scan=document.createElement('span'),chip=document.createElement('span');
      cv.className='h-code';scan.className='h-scan';chip.className='h-build';[cv,scan,chip].forEach(n=>{n.setAttribute('aria-hidden','true');ph.appendChild(n);});
      cv.width=CW;cv.height=CH;const c=cv.getContext('2d');
      const font='600 '+(ch*.86).toFixed(1)+'px "IBM Plex Mono",ui-monospace,Menlo,monospace';
      [m,c].forEach(x=>{x.textBaseline='middle';x.textAlign='center';x.font=font;});m.fillStyle='#fff';
      const FX=.42*cols,FY=.2*rows,cells=[];let n=0,maxd=0;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=(y*cols+x)*4;if(px[i+3]<128)continue;
        const d=Math.hypot((x-FX)/cols,(y-FY)/rows*1.3);maxd=Math.max(maxd,d);
        cells.push({x:(x+.5)*cw,y:(y+.5)*ch,ch:SRC[n++%SRC.length],d,t:0,s:0});}
      if(!cells.length){show();return;}
      cells.forEach(q=>{q.t=Math.pow(q.d/maxd,.9)*2.0+Math.random()*.35;q.e=q.t+.28+Math.random()*.3;q.g='';});
      ph.style.setProperty('--sy','0%');ph.classList.add('tracing');root.classList.remove('trace');
      const active=new Set();
      const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
      const T_SCAN=2.6,D_SCAN=1.7,T_END=T_SCAN+D_SCAN+.5;
      let t=0,last=null,tick=0,typed=-1;
      const LINE='nuryan.build()',OK=root.lang==='en'?' // done':' // pronto';
      const frame=now=>{const dt=last==null?0:Math.min(.05,(now-last)/1000);last=now;t+=dt;tick++;
        if(t<T_SCAN+D_SCAN){
          for(const q of cells){if(q.s===2||t<q.t)continue;
            if(t>=q.e){if(q.ch!==' ')m.fillText(q.ch,q.x,q.y);q.s=2;active.delete(q);continue;}
            if(q.s===0||tick%3===0){q.g=GL[(Math.random()*GL.length)|0];q.s=1;active.add(q);}}
          c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,CW,CH);
          c.drawImage(mc,0,0);c.globalCompositeOperation='source-in';c.drawImage(pc,0,0);c.globalCompositeOperation='source-over';
          c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='rgba('+hot+',.9)';for(const q of active)c.fillText(q.g,q.x,q.y);}
        if(t>=T_SCAN){const f=Math.min(1,(t-T_SCAN)/D_SCAN);ph.classList.add('scanning');ph.style.setProperty('--sy',(ease(f)*108).toFixed(2)+'%');
          if(f>=1){ph.classList.remove('scanning');}}
        const ty=Math.floor((t-T_SCAN-.3)/.06);
        if(ty>=0&&ty!==typed&&ty<=LINE.length+OK.length){typed=ty;chip.classList.add('on');
          chip.innerHTML='<span>'+LINE.slice(0,ty)+'</span>'+(ty>LINE.length?'<b>'+OK.slice(0,ty-LINE.length)+'</b>':'')+'<i></i>';}
        if(t<T_END)requestAnimationFrame(frame);
        else{ph.classList.remove('tracing','scanning');ph.style.setProperty('--sy','108%');
          setTimeout(()=>{chip.classList.remove('on');},2600);
          setTimeout(()=>chip.remove(),3400);
          /* scrolling away writes the photo back into code, from the bottom up */
          const o={v:0};
          gsap.to(o,{v:1,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 15%',scrub:.5},onUpdate:()=>{const v=o.v;
            if(v<.002){ph.classList.remove('tracing','scanning');ph.style.setProperty('--sy','108%');return;}
            ph.classList.add('tracing');ph.classList.toggle('scanning',v<.985);ph.style.setProperty('--sy',(108-ease(v)*96).toFixed(2)+'%');}});}
      };
      requestAnimationFrame(frame);
    };
    let started=false;
    const play=()=>{if(started)return;started=true;
      const ready=Promise.all([img.decode?img.decode().catch(()=>{}):Promise.resolve(),document.fonts&&document.fonts.load?document.fonts.load('500 12px "IBM Plex Mono"').catch(()=>{}):Promise.resolve()]);
      Promise.race([ready,new Promise(r=>setTimeout(r,1500))]).then(()=>{if(img.complete&&img.naturalWidth)run();else{show();gsap.from(ph,{opacity:0,duration:1});}});};
    return{play};
  })();

  /* intro after loader */
  /* the header comes in only on the first page of a visit; from one page to the next it stays where it is */
  const cab=()=>root.classList.contains('loading')?gsap.from('.nav > .wrap > *',{y:-20,opacity:0,duration:1,stagger:.06,ease:'expo.out'}):[];
  const intro=()=>!document.getElementById('hero')?gsap.timeline({defaults:{ease:'expo.out'}}).add(cab()).from('.pg-in',{y:30,opacity:0,duration:1.1,stagger:.08},root.classList.contains('loading')?.3:0):gsap.timeline({defaults:{ease:'expo.out'}})
    .from('#name .ch',{yPercent:120,rotate:8,duration:1.4,stagger:.04})
    .from('.h-in',{y:30,opacity:0,duration:1.1,stagger:.08},'-=1.1')
    .add(cab(),'-=1.1')
    .add(trace?()=>trace.play():gsap.from('#hphoto',{xPercent:12,opacity:0,duration:1.8}),.1)
    .from('.h-luz',{opacity:0,duration:2},0)
    .from('.rails',{y:24,duration:1.2},'-=1.2')
    .call(()=>document.getElementById('name')?.classList.add('done'),null,2);
  if(root.classList.contains('loading')){
    const o={v:0},n=document.getElementById('ldn'),b=document.getElementById('ldb');
    gsap.timeline()
      .to(o,{v:100,duration:.9,ease:'power2.inOut',onUpdate:()=>{n.textContent=String(Math.round(o.v)).padStart(3,'0');b.style.transform=`scaleX(${o.v/100})`;}})
      .to('#ldc',{yPercent:-101,duration:.5,ease:'expo.inOut'})
      .to('#loader',{clipPath:'inset(0 0 100% 0)',duration:.7,ease:'expo.inOut',onStart:intro,onComplete:()=>{root.classList.remove('loading');}},'-=.2');
  } else intro();

  /* hero parts drift on scroll */
  if(document.getElementById('hero')){gsap.to('#name .mask:first-child .ln',{xPercent:-10,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#name .mask:nth-child(2) .ln',{xPercent:8,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  /* on the phone the portrait stands on a line above the buttons, so it stays with them */
  if(innerWidth>640)gsap.to('#hphoto',{yPercent:8,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#hero .wrap',{opacity:.2,y:-60,ease:'none',scrollTrigger:{trigger:'#hero',start:'center top',end:'bottom top',scrub:true}});}

  /* processo: pinned horizontal scroll on wide screens, stacked cards on phones */
  (function(){const sec=document.getElementById('processo');if(!sec)return;
    const track=sec.querySelector('.proc-track'),panels=[...sec.querySelectorAll('.pc')],fill=sec.querySelector('.proc-bar i'),cnt=sec.querySelector('.pc-count');
    const on=p=>p.classList.add('is-on'),pad=n=>String(n).padStart(2,'0');
    const mm=gsap.matchMedia();
    mm.add('(min-width: 1000px)',()=>{
      const dist=()=>Math.max(0,track.scrollWidth-document.documentElement.clientWidth);
      const tw=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:sec,pin:true,start:'top top',end:()=>'+='+dist(),scrub:.6,invalidateOnRefresh:true,anticipatePin:1,refreshPriority:1,
        onEnter:()=>on(panels[0]),onEnterBack:()=>on(panels[0]),
        onUpdate:st=>{fill.style.transform='scaleX('+st.progress.toFixed(4)+')';cnt.textContent=pad(Math.min(panels.length,1+Math.floor(st.progress*panels.length*.999)))+' / '+pad(panels.length);}}});
      panels.forEach((p,i)=>{if(i)ScrollTrigger.create({trigger:p,containerAnimation:tw,start:'left 72%',onEnter:()=>on(p)});
        gsap.fromTo(p.querySelector('.pc-n'),{xPercent:35},{xPercent:-8,ease:'none',scrollTrigger:{trigger:p,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});});
      ScrollTrigger.create({trigger:sec,start:'top 70%',onEnter:()=>on(panels[0])});
    });
    mm.add('(max-width: 999px)',()=>{let seen=false;const upd=()=>{const max=track.scrollWidth-track.clientWidth,p=max>0?track.scrollLeft/max:0;fill.style.transform='scaleX('+p.toFixed(4)+')';cnt.textContent=pad(Math.min(panels.length,1+Math.round(p*(panels.length-1))))+' / '+pad(panels.length);};const io=new IntersectionObserver(es=>es.forEach(e=>{if(seen&&e.isIntersecting)on(e.target);}),{root:track,threshold:.6});panels.forEach(p=>io.observe(p));const stt=ScrollTrigger.create({trigger:track,start:'top 78%',onEnter:()=>{seen=true;const t=track.getBoundingClientRect();panels.forEach(p=>{if(p.getBoundingClientRect().left<t.right-80)on(p);});}});track.addEventListener('scroll',upd,{passive:true});upd();return()=>{io.disconnect();stt.kill();track.removeEventListener('scroll',upd);};});
  })();

  /* statement words light up */
  gsapReady=true;setStatement();

  /* about photo */
  if(document.getElementById('sobre')){gsap.from('#abphoto',{clipPath:'inset(100% 0% 0% 0% round 14px)',duration:1.4,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:'#abphoto',start:'top 82%'}});
  gsap.fromTo('#abphoto img',{yPercent:5},{yPercent:0,ease:'none',scrollTrigger:{trigger:'#abphoto',start:'top bottom',end:'bottom 60%',scrub:true}});}

  /* kinetic section titles */
  document.querySelectorAll('.kin').forEach(h=>{
    gsap.fromTo(h,{xPercent:-6,opacity:.7},{xPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:h,start:'top 95%',end:'top 55%',scrub:true}});
  });
  document.querySelectorAll('.t-title h3,.t-title h1').forEach(h=>{const t=h.textContent;h.innerHTML='';
    t.split(' ').forEach((w,i)=>{if(i)h.append(' ');const p=document.createElement('span');p.className='wd';for(const c of w){const s=document.createElement('span');s.className='ch';s.textContent=c;p.appendChild(s);}h.appendChild(p);});
    gsap.from(h.querySelectorAll('.ch'),{yPercent:110,opacity:0,rotate:10,duration:1.2,ease:'expo.out',stagger:.04,scrollTrigger:{trigger:h,start:'top 88%'}});});

  /* devices fly in in 3D */
  document.querySelectorAll('.dev').forEach(d=>gsap.fromTo(d,{rotateX:18,rotateY:-14,rotateZ:2,scale:.9,y:60},{rotateX:0,rotateY:0,rotateZ:0,scale:1,y:0,ease:'none',scrollTrigger:{trigger:d.parentNode,start:'top 100%',end:'top 55%',scrub:true}}));
  document.querySelectorAll('.t-meta span').forEach((s,i)=>gsap.from(s,{y:16,opacity:0,duration:.8,delay:(i%4)*.06,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 92%'}}));

  if(document.querySelector('.soon'))gsap.from('.soon',{y:60,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.soon',start:'top 88%'}});
  /* stack */
  if(document.getElementById('sphere'))gsap.from('#sphere',{scale:.4,rotate:-40,opacity:0,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'#sphere',start:'top 85%'}});
  ScrollTrigger.batch('.sv',{start:'top 92%',once:true,onEnter:b=>gsap.fromTo(b,{y:36,opacity:0},{y:0,opacity:1,duration:.9,ease:'expo.out',stagger:.08,overwrite:true,clearProps:'transform,opacity'})});
  ScrollTrigger.batch('.tg',{start:'top 92%',once:true,onEnter:b=>gsap.fromTo(b,{y:24,opacity:0,scale:.9},{y:0,opacity:1,scale:1,duration:.8,ease:'back.out(1.7)',stagger:.05,overwrite:true,clearProps:'transform,opacity'})});

  /* timeline draws */
  if(document.getElementById('tl'))gsap.fromTo('#tlline',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 75%',end:'bottom 60%',scrub:true}});
  document.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,o={v:0};gsap.to(o,{v:n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%'},onUpdate:()=>el.textContent=Math.round(o.v)});});
  ScrollTrigger.batch('.fact,.cv-card',{start:'top 94%',once:true,onEnter:b=>gsap.fromTo(b,{y:28,opacity:0},{y:0,opacity:1,duration:.9,ease:'expo.out',stagger:.07,overwrite:true,clearProps:'transform,opacity'})});
  gsap.utils.toArray('.tl li').forEach(li=>gsap.from(li,{x:-30,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:li,start:'top 85%'}}));

  /* contact */
  if(document.getElementById('cta'))gsap.from('#cta .ch',{yPercent:120,rotate:6,duration:1.3,ease:'expo.out',stagger:.04,scrollTrigger:{trigger:'#cta',start:'top 85%'}});
  ScrollTrigger.batch('.c-row',{start:'top 95%',once:true,onEnter:b=>gsap.fromTo(b,{y:30,opacity:0},{y:0,opacity:1,duration:.9,ease:'expo.out',stagger:.08,overwrite:true,clearProps:'transform,opacity'})});
  addEventListener('load',()=>ScrollTrigger.refresh());
})();
