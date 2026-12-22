"""Cenas dos projetos: põe o sistema verdadeiro dentro do ecrã de cada fotografia.

As fotografias (cena-*.webp) foram geradas com o ecrã em branco; tudo o que se vê no ecrã é uma captura real.
  python3 compor.py capas            as capas dos cartões (media/cenas/)
  python3 compor.py cena <nome> <pasta>   um trecho do filme; com `fim <pasta>`, o cartão do fim (ver filme.sh)
A pasta das gravações (ui-*.mp4) indica-se em UI=...; ver LEIA-ME.md.
"""
import os, sys, subprocess, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); UI = os.environ.get('UI', AQUI)
M = os.path.join(RAIZ, 'media')
def F(n, t, v=None):
    f = ImageFont.truetype(os.path.join(os.environ.get('FONTES', AQUI), n), t)
    if v: f.set_variation_by_axes(v)
    return f

# quad: os cantos do ecrã na fotografia (2048 x 1152), a partir de cima à esquerda; ver cantos.py
# barra: altura da barra do navegador sobre 1080 (os portáteis 16:10 levam-na, para a página não se deformar)
# capa: (centro x, centro y, largura) do recorte do cartão; filme: (cx, cy, largura) no princípio e no fim
CENAS = {
 'nserp':    dict(n='01', nome='nsERP', tipo='Gestão empresarial', quad=[[452.6,449],[1379,396.5],[1407,907],[490.9,975.5]], barra=0, ui='ui-nserp.mp4', t0=.4, tcapa=.05, ganho=(.965,.985,1.0), grao=5.5, capa=(960,590,1720), filme=((1010,580,2010),(930,672,1290))),
 'seaview':  dict(n='02', nome='Seaview', tipo='Reservas directas', quad=[[459.4,216.3],[1660,202.2],[1690.6,954.5],[445.5,971.5]], barra=104, titulo='seaviewapart.com', ui='ui-seaview.mp4', t0=.7, tcapa=.6, ganho=(.95,.98,1.0), grao=4, capa=(1010,575,1840), filme=((1024,576,2040),(1066,590,1490))),
 'edufuturo':dict(n='03', nome='EduFuturo', tipo='Ensino online', quad=[[547.3,202.2],[1520.6,192.5],[1540.8,732.4],[554,764.7]], barra=0, ui=['c/edu-8.webp','c/edu-sala.webp'], t0=0, tcapa=.2, ganho=(1,.99,.97), grao=5, capa=(1010,560,1700), filme=((980,590,1990),(1036,500,1330))),
 'nsedu':    dict(n='04', nome='nsEDU', tipo='Gestão académica', quad=[[458.8,166.4],[1438.9,144.7],[1445.8,757],[449.6,757]], barra=100, titulo='nsEDU', ui=['g/nsedu-inicio.webp','g/nsedu-notas.webp'], t0=0, tcapa=3.4, ganho=(.98,.992,.985), grao=5, capa=(900,530,1700), filme=((1000,576,2000),(950,480,1330))),
 'luxacess': dict(n='05', nome='Luxacess Bedrooms', tipo='Loja online', quad=[[629.9,371],[1415.5,371],[1425.9,849.6],[624.9,857]], barra=90, titulo='Luxacess Bedrooms', ui='ui-luxacess.mp4', t0=.3, tcapa=.5, ganho=(.93,.97,1.0), grao=5, capa=(1024,600,1560), filme=((1024,590,1960),(1024,620,1110))),
}

def barra(alt, titulo, w=1920):
    """Barra de navegador neutra: três pontos e o nome; nada de marcas nem de endereços inventados."""
    im = Image.new('RGB', (w*2, alt*2), '#e9eaee'); d = ImageDraw.Draw(im)
    for i, c in enumerate(('#c3c6ce',)*3): d.ellipse((44+i*44, alt-13, 70+i*44, alt+13), fill=c)
    d.rounded_rectangle((w-560, alt-34, w+560, alt+34), 34, fill='#ffffff')
    f = F('ibm-plex-sans.ttf', 34, [100, 500]); b = d.textbbox((0,0), titulo, font=f); d.text((w-(b[2]-b[0])/2, alt-22), titulo, font=f, fill='#3c3f48')
    d.line((0, alt*2-2, w*2, alt*2-2), fill='#d5d7de', width=2)
    return cv2.cvtColor(np.array(im.resize((w, alt), Image.LANCZOS)), cv2.COLOR_RGB2BGR)

class Ecra:
    """Dá o fotograma do sistema para um instante, já com a barra do navegador."""
    def __init__(s, c, dur):
        s.c, s.dur = c, dur; s.b = barra(c['barra'], c['titulo']) if c['barra'] else None
        if isinstance(c['ui'], str):
            p = os.path.join(UI, c['ui']); v = cv2.VideoCapture(p); s.q = []
            while True:
                ok, f = v.read()
                if not ok: break
                s.q.append(cv2.imencode('.jpg', f, [cv2.IMWRITE_JPEG_QUALITY, 96])[1])
        else:
            s.q = None; s.im = []
            for p in c['ui']:
                i = Image.open(os.path.join(M, p)).convert('RGB'); s.im.append(cv2.cvtColor(np.array(i), cv2.COLOR_RGB2BGR))
    def __call__(s, t):
        if s.q: f = cv2.imdecode(s.q[min(len(s.q)-1, int((t+s.c['t0'])*30))], 1)
        else:
            k = 0 if t < s.dur*.48 else 1; i = s.im[k]; h, w = i.shape[:2]
            if h/w > .6:      # captura 16:10: desce devagar, como quem percorre a página
                a = w*9/16; u = np.clip((t-(s.dur*.48 if k else 0)-.5)/1.3, 0, 1); u = u*u*(3-2*u); y = (h-a)*u
                f = cv2.warpAffine(i, np.float32([[1920/w,0,0],[0,1920/w,-y*1920/w]]), (1920,1080), flags=cv2.INTER_CUBIC)
            else:             # 1400 x 679: com a barra fica quase 16:9
                f = cv2.resize(i, (1920, int(round(h*1920/w))), interpolation=cv2.INTER_CUBIC)
        return np.vstack([s.b, f]) if s.b is not None else f

class Cena:
    def __init__(s, k, dur=4.4):
        s.c = CENAS[k]; s.bg = cv2.cvtColor(np.array(Image.open(os.path.join(AQUI, f'cena-{k}.webp')).convert('RGB')), cv2.COLOR_RGB2BGR)
        s.e = Ecra(s.c, dur); s.q = np.float32(s.c['quad']); s.r = np.random.default_rng(7)
        m = s.q.mean(0); d = s.q-m; s.fora = np.float32(m+d*(1+3.2/np.abs(d)))      # 3 px para fora: tapa o halo branco
        s.g = [cv2.GaussianBlur(s.r.normal(0, 1, (1160, 2000)).astype(np.float32), (0,0), .75) for _ in range(6)]
    def fixa(s, cam, W, H):
        """Cantos do ecrã no fotograma, com a câmara parada em (centro x, centro y, largura)."""
        cx, cy, w = cam; z = W/w; return s.q*z+np.float32([W/2-cx*z, H/2-cy*z])
    def cheio(s, W, H):
        """Cantos com o sistema a encher o fotograma, de frente (o que sobra em altura fica fora)."""
        a = W*(1080+s.c['barra'])/1920; y = (H-a)*(1 if s.c['barra'] else .5); return np.float32([[0,y],[W,y],[W,y+a],[0,y+a]])
    def quadro(s, t, cantos, W, H, i=0):
        A = cv2.getPerspectiveTransform(s.q, np.float32(cantos)); z = np.linalg.norm(cantos[1]-cantos[0])/np.linalg.norm(s.q[1]-s.q[0])
        bg = cv2.warpPerspective(s.bg, A, (W,H), flags=cv2.INTER_CUBIC if z > .8 else cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
        q = cv2.perspectiveTransform(s.fora[None], A)[0]
        ui = s.e(t); h0, w0 = ui.shape[:2]; k = min(1, np.linalg.norm(q[1]-q[0])*1.25/w0)   # reduzir antes de deformar: sem serrilhado
        if k < 1: ui = cv2.resize(ui, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
        h, wi = ui.shape[:2]; P = cv2.getPerspectiveTransform(np.float32([[0,0],[wi,0],[wi,h],[0,h]]), q)
        u = cv2.warpPerspective(ui, P, (W,H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        ma = np.zeros((H*2, W*2), np.uint8); cv2.fillConvexPoly(ma, np.round(np.clip(q, -4*W, 5*W)*2*16).astype(np.int32), 255, cv2.LINE_AA, 4)
        ma = cv2.GaussianBlur(cv2.resize(ma, (W,H), interpolation=cv2.INTER_AREA).astype(np.float32)/255, (0,0), .8)[...,None]
        u = (u*.955+7)*np.float32(s.c['ganho'])                                          # luz do ecrã na cor da cena, sem pretos absolutos
        o = bg*(1-ma)+u*ma
        br = cv2.GaussianBlur(cv2.resize(np.clip(u*ma-150, 0, 255), (W//4, H//4), interpolation=cv2.INTER_AREA), (0,0), W/200)
        o += cv2.resize(br, (W,H))*.10*(1-ma*.6)                                         # um pouco de brilho a sair do ecrã
        gr = s.g[i % 6]; dy, dx = (i*37) % 60, (i*53) % 60; gr = gr[dy:dy+H, dx:dx+W]; l = o.mean(2, keepdims=True)/255
        o += gr[...,None]*s.c['grao']*(.55+.45*(1-l))*(1-.75*ma)
        return np.clip(o, 0, 255)

# --- o filme: cada cena começa com o sistema a encher o ecrã e a câmara recua até ao sítio onde ele se usa
FPS, DUR, PARADO, RECUO = 30, 4.3, .85, 1.75
def suave(x): x = min(1, max(0, x)); return x*x*x*(x*(6*x-15)+10)
def letras(n, nome, W, H):
    im = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(im); k = W/1920
    d.text((84*k, H-236*k), n, font=F('ibm-plex-mono-500.ttf', int(42*k)), fill=(255,255,255,215))
    d.text((78*k, H-184*k), nome, font=F('archivo.ttf', int(98*k), [800, 118]), fill=(255,255,255,255)); a = np.array(im).astype(np.float32)
    return a[...,2::-1], a[...,3:]/255
def cena(k, pasta, W=1920, H=1080):
    s = Cena(k, DUR); c = s.c; C0 = s.cheio(W, H); L, La = letras(c['n'], c['nome'], W, H); N = int(DUR*FPS); lg = lambda q: np.linalg.norm(q[1]-q[0])
    yy = np.linspace(0, 1, H)[:,None]; xx = np.linspace(0, 1, W)[None]; sombra = (np.clip((yy-.52)/.48, 0, 1)**1.5*np.clip(1.25-xx*1.15, 0, 1)).astype(np.float32)[...,None]
    def cantos(t):
        cx, cy, w = c['filme'][0]; v = 1+.045*max(0, DUR-t)/DUR                             # no fim a câmara ainda recua um pouco
        C1 = s.fixa((cx, cy, w/v), W, H); u = suave((t-PARADO)/RECUO); r = lg(C1)/lg(C0); m = (r**u-1)/(r-1); return C0+(C1-C0)*m
    p = subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',os.path.join(pasta, f'f-{k}.mp4')], stdin=subprocess.PIPE)
    for i in range(N):
        t = i/FPS; mexe = np.abs(cantos(t+.5/FPS)-cantos(t)).max(); n = 1 if mexe < 2.5 else 3 if mexe < 9 else 5
        o = sum(s.quadro(t, cantos(t+(j/n)*.5/FPS), W, H, i) for j in range(n))/n             # obturador de 180 graus
        a = suave((t-PARADO-RECUO*.62)/.6)
        if a > 0:
            o = o*(1-sombra*.62*a); dy = int(round((1-a)*22*W/1920)); al = np.roll(La, dy, 0)*a; o = o*(1-al)+np.roll(L, dy, 0)*al
        p.stdin.write(np.clip(o, 0, 255).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait(); print(k, N, 'fotogramas')

def fim(pasta, W=1920, H=1080, dur=2.2):
    """Cartão do fim: o nome e o endereço, com as cores do site."""
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im); f = F('archivo.ttf', 168, [800, 118]); y = 372
    for l in ('Nuryan', 'Sultane'): d.text((92, y), l, font=f, fill='#f3f4f7'); y += 158
    d.text((100, 770), 'nuryansultane.github.io', font=F('ibm-plex-mono-500.ttf', 34), fill='#8ea2ff'); a = np.array(im)[..., ::-1].astype(np.float32); base = np.float32([11, 9, 8])
    p = subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',os.path.join(pasta, 'f-fim.mp4')], stdin=subprocess.PIPE)
    for i in range(int(dur*FPS)):
        t = i/FPS; k = suave(t/.5)*(1-suave((t-dur+.35)/.3)); p.stdin.write(np.clip(base+a*k, 0, 255).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait()

def capas():
    os.makedirs(os.path.join(M, 'cenas'), exist_ok=True)
    for k, c in CENAS.items():
        s = Cena(k); o = s.quadro(c['tcapa'], s.fixa(c['capa'], 1600, 1000), 1600, 1000); im = Image.fromarray(cv2.cvtColor(o.astype(np.uint8), cv2.COLOR_BGR2RGB))
        im.save(os.path.join(M, 'cenas', k+'.webp'), quality=82, method=6); im.resize((800,500), Image.LANCZOS).save(os.path.join(M, 'cenas', k+'-m.webp'), quality=80, method=6)
        print(k, os.path.getsize(os.path.join(M, 'cenas', k+'.webp'))//1024, 'kB')

if __name__ == '__main__':
    if sys.argv[1] == 'capas': capas()
    elif sys.argv[1] == 'fim': fim(sys.argv[2])
    else: cena(sys.argv[2], sys.argv[3])
