# Nuryan Sultane · Portfólio

Portfólio pessoal de **Nuryan Sultane**, programador full-stack em Moçambique.

**Site:** https://nuryansultane.github.io/

## Projetos em destaque

- **nsERP**: sistema de gestão empresarial com vendas, reservas, orçamentos, facturação, stock, pagamentos M-Pesa e loja online.
- **Seaview**: site de reservas directas e painel de gestão para apartamentos com serviços de hotel, publicado para um cliente em [seaviewapart.com](https://seaviewapart.com).
- **EduFuturo Digital**: plataforma de ensino online com cursos em vídeo, exercícios, certificados, assistente de estudo e analítica para instrutores.
- **nsEDU**: gestão académica para faculdades e escolas, com matrículas, notas e pautas, propinas e portal do estudante (em desenvolvimento).
- **Luxacess Bedrooms**: loja online de quartos e mobiliário, em português e inglês, com o painel de gestão do nsERP; feita para um cliente e ainda por abrir ao público.

## Funcionalidades do site

- Modo claro e escuro
- Português e inglês (`?lang=en` abre o site directamente em inglês)
- Esfera 3D de tecnologias em Canvas, sem bibliotecas 3D
- Cada projeto abre no próprio ecrã e a câmara recua até ao sítio onde se usa: quatro segundos, sem som, uma vez; com menos movimento, poupança de dados ou ligação lenta fica só a imagem
- Cada projeto no computador e no telemóvel: duas fotografias por projeto na página inicial, e um bloco «No telemóvel» e um vídeo curto em cada página de projeto
- Animações ligadas à rolagem (GSAP + ScrollTrigger) e rolagem suave (Lenis)
- Paleta de comandos (Ctrl/⌘ + K)
- Serviços ligados ao formulário de contacto
- Formulário que prepara a mensagem no WhatsApp
- Currículo em PDF, em português e em inglês, conforme a língua da página
- Letras e bibliotecas alojadas no próprio site (`assets/fontes`, `assets/vendor`): nenhum pedido a terceiros

## Tecnologias

HTML, CSS, JavaScript, GSAP e Lenis.

Site estático: não precisa de build nem de servidor. Basta abrir o `index.html`.

## Manutenção

- **Currículo**: os textos estão em `fontes/cv/gerar.mjs`; `node fontes/cv/gerar.mjs` faz os dois PDF.
- **Imagens de partilha** (WhatsApp, LinkedIn): `node fontes/partilha/gerar.js`.
- **Cenas dos projetos**: `fontes/cenas/LEIA-ME.md`. Os ecrãs são capturas dos sistemas verdadeiros; os cenários são ilustrativos.

Os dois primeiros precisam do [Playwright](https://playwright.dev/).

## Contacto

- E-mail: sultanenuryan8@gmail.com
- WhatsApp: +258 87 504 3136
- GitHub: [nuryansultane](https://github.com/nuryansultane)
- LinkedIn: [Nuryan Sultane](https://www.linkedin.com/in/nuryan-sultane-01371044a)
