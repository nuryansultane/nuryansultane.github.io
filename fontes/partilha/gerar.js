// Faz as imagens de partilha (1200 x 630) da página inicial e de cada projeto, em media/og-*.jpg:
//   node fontes/partilha/gerar.js
// Só uma: node fontes/partilha/gerar.js nuryan
// Correr outra vez quando mudar a foto do topo ou a captura principal de um projeto. Precisa do Playwright.
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path'),{pathToFileURL}=require('url');
const R=path.resolve(__dirname,'../..'),u=f=>pathToFileURL(path.join(R,f)).href,T=fs.mkdtempSync(path.join(os.tmpdir(),'og-'));
const P=[['nserp','01','nsERP','Gestão empresarial','Vendas, reservas, facturação, stock e loja online','media/g/nserp-site.webp'],
['seaview','02','Seaview','Reservas directas · publicado','Site de reservas e painel de gestão, publicado para um cliente','media/g/seaview-inicio.webp'],
['edufuturo','03','EduFuturo','Ensino online','Plataforma de cursos em quatro línguas, para pouca internet','media/c/edu-8.webp'],
['nsedu','04','nsEDU','Gestão académica','Matrículas, notas e pautas, propinas e portal do estudante','media/g/nsedu-inicio.webp'],
['luxacess','05','Luxacess Bedrooms','Loja online','Loja de quartos e mobiliário, do cesto à factura','media/g/luxacess-inicio.webp']];
const letras=`@font-face{font-family:A;src:url(${u('assets/fontes/archivo.woff2')});font-weight:600 800;font-stretch:112% 125%}@font-face{font-family:P;src:url(${u('assets/fontes/ibm-plex-sans.woff2')});font-weight:400 600}`;
// a página inicial: o nome inteiro à esquerda e a foto do topo à direita, com as cores claras do site
const inicio=`<!doctype html><meta charset=utf-8><style>${letras}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(560px 520px at 930px 250px,#fff 0,#f6f7fa 45%,#f1f2f6 100%);color:#0e0f12;font-family:P;position:relative}
img{position:absolute;right:-26px;top:28px;width:520px}.l{position:absolute;left:64px;top:64px;bottom:58px;width:700px;display:flex;flex-direction:column}
.d{font-size:30px;line-height:1.35;max-width:500px}h1{font:800 104px/.98 A;font-stretch:125%;letter-spacing:-.02em;margin:auto 0}.p{font-size:24px;color:#4b4e57}.p b{color:#3a52f0;font-weight:600}
</style><img src="${u('media/me-suit.webp')}"><div class=l><p class=d>Programador full-stack em Moçambique</p><h1>NURYAN<br>SULTANE</h1><p class=p><b>nuryansultane.github.io</b></p></div>`;
const so=process.argv[2];
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1200,height:630}});
const tira=async(f,h)=>{const p=path.join(T,f+'.html');fs.writeFileSync(p,h);const g=await c.newPage();await g.goto(pathToFileURL(p).href);await g.evaluate(()=>document.fonts.ready);await g.screenshot({path:path.join(R,'media',`og-${f}.jpg`),type:'jpeg',quality:f==='nuryan'?90:86});await g.close();};
if(!so||so==='nuryan')await tira('nuryan',inicio);
for(const [f,n,t,k,d,i] of P){if(so&&so!==f)continue;const h=`<!doctype html><meta charset=utf-8><style>${letras}@font-face{font-family:M;src:url(${u('assets/fontes/ibm-plex-mono-500.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(700px 480px at 1080px 90px,#25308a 0,transparent 70%),#08090b;color:#f2f3f7;font-family:P;position:relative}
.l{position:absolute;left:64px;top:60px;bottom:58px;width:470px;display:flex;flex-direction:column}
.n{font:500 19px M;color:#a9b6ff}h1{font:800 ${t.length>7?66:80}px/${t.includes(' ')?1.04:1} A;font-stretch:125%;letter-spacing:-.02em;margin:16px 0 20px;${t.includes(' ')?'':'white-space:nowrap'}}.d{font-size:29px;line-height:1.35;color:#c9ccd6}
.p{margin-top:auto;font-size:22px;color:#fff;font-weight:600}.p span{display:block;font-weight:400;color:#9a9da8;margin-top:4px;font-size:20px}
.s{position:absolute;left:586px;top:118px;width:${f==='edufuturo'?800:860}px;border-radius:16px 0 0 16px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.14);background:#111318}
.b{height:34px;display:flex;align-items:center;gap:7px;padding:0 15px}.b i{width:10px;height:10px;border-radius:50%;background:#3a3d47}.s img{display:block;width:100%}
</style><div class=l><span class=n>${n} · ${k}</span><h1>${t}</h1><p class=d>${d}</p><p class=p>Nuryan Sultane<span>Programador full-stack</span></p></div><div class=s><div class=b><i></i><i></i><i></i></div><img src="${u(i)}"></div>`;
await tira(f,h);}
await b.close();fs.rmSync(T,{recursive:true,force:true});})();
