# Nuryan Sultane · Portfólio

Portfólio pessoal de **Nuryan Sultane**, programador full-stack em Moçambique, em português e inglês.

**Site:** https://nuryansultane.github.io/

## Projetos

- **nsERP**: sistema de gestão com vendas, reservas, facturação, compras, stock, pagamentos M-Pesa e loja online. Está em uso
  em três empresas, cada uma com a sua instalação e a sua marca:
  - **LemServices**: aluguer de mobiliário e tendas para eventos, com o site, as reservas por data e as facturas. Foi a primeira.
  - **Seaview**: reservas directas de apartamentos com serviços de hotel e o painel da recepção, em [seaviewapart.com](https://seaviewapart.com).
  - **Luxacess Bedrooms**: loja online de quartos e mobiliário, em português e inglês, ainda por abrir ao público.
- **EduFuturo Digital**: plataforma de ensino online com cursos em vídeo, exercícios, certificados, assistente de estudo e analítica para instrutores.
- **nsEDU**: gestão académica para faculdades e escolas, com matrículas, notas e pautas, propinas e portal do estudante (em desenvolvimento).

## O que o site faz

- Modo claro e escuro, português e inglês (`?lang=en` abre em inglês), e a escolha fica guardada no navegador.
- Na página inicial, o ecrã de um computador abre cheio e a câmara recua até ao sítio onde o sistema se usa: quatro segundos,
  sem som, uma vez. Com menos movimento, poupança de dados ou uma ligação lenta fica só a imagem.
- Uma visita guiada por projeto, com os ecrãs verdadeiros, um vídeo curto e o sistema no telemóvel.
- Paleta de comandos (Ctrl/⌘ + K), esfera de tecnologias que se arrasta e um formulário que prepara a mensagem no WhatsApp.
- Funciona sem JavaScript, só com o teclado e com leitores de ecrã.

## Pôr a funcionar

Precisa do [Node.js](https://nodejs.org/) 20 ou mais recente.

```bash
npm ci            # as ferramentas, nas versões exactas do package-lock.json
npm start         # o site em http://127.0.0.1:8080, tal como o GitHub Pages o serve
npm run build     # escreve as páginas, o estilo e os scripts a partir de src/
```

**As páginas (`*.html`), o `sitemap.xml` e o que está em `assets/site.*` e `assets/vendor/` são escritos por `npm run build`.**
Muda-se em `src/`, constrói-se e envia-se tudo; o GitHub Pages publica o ramo `main` sem mais nada.

## Como está organizado

```text
src/
  content/      os textos nas duas línguas, os projetos, os contactos, as tecnologias e os ícones
  shared/       funções puras, usadas ao construir e no navegador
  templates/    as partes de uma página: cabeçalho, rodapé, cartões, visita guiada
  pages/        cada página, feita com essas partes
  print/        o que não é página: os currículos em PDF e as imagens das ligações partilhadas
  styles/       o estilo, uma parte por ficheiro; todas as cores estão em tokens.css
  scripts/      core/ (tema, língua, deslize), components/ (o que se usa) e motion/ (o que se mexe)
tools/          construir, servir no computador, e fazer os currículos e as imagens de partilha
tests/          unit/ (sem navegador) e browser/ (o site a sério, no Chromium)
artwork/        a partir de que se fazem as cenas dos projetos e o currículo
media/          as imagens e os vídeos, uma pasta por projeto
```

Cada camada só conhece as de baixo: os textos não sabem que há páginas, as partes não sabem em que página estão, e os
scripts do navegador só partilham com o resto as funções puras e meia dúzia de mensagens. O teste
`tests/unit/architecture.test.mjs` falha se alguém passar por cima.

### Mudar alguma coisa

| O quê                  | Onde                                                                                                                                                              |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Um texto               | `src/content/`, sempre nas duas línguas (`{ pt, en }`)                                                                                                            |
| Um contacto            | `src/content/contacts.mjs`: muda no site, no currículo e no que os motores de busca lêem                                                                          |
| Um projeto novo        | um ficheiro em `src/content/projects/`, uma linha no `index.mjs`, o seu lugar em `src/content/home.mjs` e a pasta `media/<projeto>/`; os testes dizem o que falta |
| O currículo            | `src/content/resume.mjs` e `npm run resume`                                                                                                                       |
| As imagens de partilha | `npm run share-images`, quando muda o primeiro ecrã, o nome ou o lugar de um projeto                                                                              |
| As cenas dos projetos  | [`artwork/scenes/LEIA-ME.md`](artwork/scenes/LEIA-ME.md)                                                                                                          |
| A data do mapa do site | `updated`, em `src/content/site.mjs`                                                                                                                              |

## Segurança

- **Política de segurança do conteúdo** em cada página: só corre o código do próprio site, e o pouco que está dentro da
  página está autorizado pelo seu hash. Nenhum texto se pode tornar código ou HTML (Trusted Types).
- **Nada vem de fora:** letras, bibliotecas, imagens e vídeos são do site. Não há cookies, estatísticas nem pedidos a outros
  servidores; o formulário só abre o WhatsApp com a mensagem escrita.
- **Os textos são protegidos ao construir:** o que entra numa página passa sempre pelo `html` de `src/templates/html.mjs`.
- **Bibliotecas verificadas:** versões exactas, com o hash de cada pacote no `package-lock.json`, e nenhum pacote corre
  código ao instalar (`.npmrc`).
- **Só o site é público:** o `_config.yml` deixa de fora o código, as ferramentas e os testes.

O GitHub Pages não deixa um site enviar cabeçalhos, por isso o que só funciona num cabeçalho (como `frame-ancestors`, que
diz quem pode pôr a página dentro de outra) não está ao alcance.

## Testes

```bash
npm run lint           # ESLint e Prettier
npm test               # camadas, textos, páginas, ligações, segurança e se o que foi construído está em dia
npm run test:browser   # o site no Chromium: menus, visitas, vídeos, formulário, teclado, 14 larguras, acessibilidade e ataques
```

Os testes do navegador, o currículo e as imagens de partilha usam o [Playwright](https://playwright.dev/), que não está entre
as dependências porque traz o seu próprio navegador:

```bash
npm install --no-save --ignore-scripts playwright && npx playwright install chromium
```

Sem ele, os testes do navegador são saltados e o resto funciona na mesma.

## Contacto

- E-mail: sultanenuryan8@gmail.com
- WhatsApp: +258 87 504 3136
- GitHub: [nuryansultane](https://github.com/nuryansultane)
- LinkedIn: [Nuryan Sultane](https://www.linkedin.com/in/nuryan-sultane-01371044a)

## Licença

© 2026 Nuryan Sultane. Todos os direitos reservados. O texto completo e os componentes de terceiros estão em [LICENSE](LICENSE).
