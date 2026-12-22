// Faz as imagens de partilha (1200 x 630) de cada projeto, em media/og-*.jpg:
//   node fontes/partilha/gerar.js
// Correr outra vez quando mudar a captura principal de um projeto. Precisa do Playwright.
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path'),{pathToFileURL}=require('url');
const R=path.resolve(__dirname,'../..'),u=f=>pathToFileURL(path.join(R,f)).href,T=fs.mkdtempSync(path.join(os.tmpdir(),'og-'));
const P=[['nserp','01','nsERP','Gestão empresarial','Vendas, reservas, facturação, stock e loja online','media/g/nserp-site.webp'],
['seaview','02','Seaview','Reservas directas · publicado','Site de reservas e painel de gestão, publicado para um cliente','media/g/seaview-inicio.webp'],
['edufuturo','03','EduFuturo','Ensino online','Plataforma de cursos em quatro línguas, para pouca internet','media/c/edu-8.webp'],
['nsedu','04','nsEDU','Gestão académica','Matrículas, notas e pautas, propinas e portal do estudante','media/g/nsedu-inicio.webp'],
['luxacess','05','Luxacess Bedrooms','Loja online','Loja de quartos e mobiliário, do cesto à factura','media/g/luxacess-inicio.webp']];
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1200,height:630}});
for(const [f,n,t,k,d,i] of P){const h=`<!doctype html><meta charset=utf-8><style>@font-face{font-family:A;src:url(${u('assets/fontes/archivo.woff2')});font-weight:600 800;font-stretch:112% 125%}@font-face{font-family:P;src:url(${u('assets/fontes/ibm-plex-sans.woff2')});font-weight:400 600}@font-face{font-family:M;src:url(${u('assets/fontes/ibm-plex-mono-500.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(700px 480px at 1080px 90px,#25308a 0,transparent 70%),#08090b;color:#f2f3f7;font-family:P;position:relative}
.l{position:absolute;left:64px;top:60px;bottom:58px;width:470px;display:flex;flex-direction:column}
.n{font:500 19px M;color:#a9b6ff}h1{font:800 ${t.length>7?66:80}px/${t.includes(' ')?1.04:1} A;font-stretch:125%;letter-spacing:-.02em;margin:16px 0 20px;${t.includes(' ')?'':'white-space:nowrap'}}.d{font-size:29px;line-height:1.35;color:#c9ccd6}
.p{margin-top:auto;font-size:22px;color:#fff;font-weight:600}.p span{display:block;font-weight:400;color:#9a9da8;margin-top:4px;font-size:20px}
.s{position:absolute;left:586px;top:118px;width:${f==='edufuturo'?800:860}px;border-radius:16px 0 0 16px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.14);background:#111318}
.b{height:34px;display:flex;align-items:center;gap:7px;padding:0 15px}.b i{width:10px;height:10px;border-radius:50%;background:#3a3d47}.s img{display:block;width:100%}
</style><div class=l><span class=n>${n} · ${k}</span><h1>${t}</h1><p class=d>${d}</p><p class=p>Nuryan Sultane<span>Programador full-stack</span></p></div><div class=s><div class=b><i></i><i></i><i></i></div><img src="${u(i)}"></div>`;
const p=path.join(T,f+'.html');fs.writeFileSync(p,h);const g=await c.newPage();await g.goto(pathToFileURL(p).href);await g.evaluate(()=>document.fonts.ready);await g.screenshot({path:path.join(R,'media',`og-${f}.jpg`),type:'jpeg',quality:86});await g.close();}
await b.close();fs.rmSync(T,{recursive:true,force:true});})();
