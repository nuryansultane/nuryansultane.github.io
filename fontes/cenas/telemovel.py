"""Os projetos no telemóvel: põe a captura verdadeira dentro do ecrã de cada fotografia.

As fotografias (tel-*.webp, 1536 x 2048) foram geradas com o ecrã em branco. A forma do ecrã (cantos redondos e
recorte da câmara) lê-se do próprio branco; tudo o que se vê lá dentro é uma captura real.
  python3 telemovel.py medidas            a altura (em px de CSS) que cada ecrã mostra, para fazer as capturas
  python3 telemovel.py capas              media/telemovel/<projeto>.webp e -m.webp
As capturas são as tel-ui-<projeto>.webp (390 px de largura a 3x, sem a barra de estado, que se desenha aqui); ver LEIA-ME.md.
"""
import os, sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
ESTADO = 44                                   # altura da barra de estado do telemóvel, em px de CSS
# ganho: cor da luz da cena (B, G, R); grao: o da fotografia; corte: (x0, y0, x1, y1) da fotografia, proporção 3:4
CENAS = {
 'nserp':     dict(ganho=(.965,.985,1.0),grao=5.5, corte=(0,0,1536,2048)),
 'seaview':   dict(ganho=(.975,.99,1.0), grao=5,   corte=(166,206,1370,1811)),
 'edufuturo': dict(ganho=(.98,.985,1.0), grao=5.5, corte=(0,0,1536,2048)),
 'nsedu':     dict(ganho=(.97,.99,.985),grao=5,   corte=(0,0,1536,2048)),
 'luxacess':  dict(ganho=(.955,.98,1.0), grao=5.5, corte=(76,176,1426,1976)),
}

def ecra(im):
    """Máscara do ecrã (0 a 1, com cantos e recorte) e os quatro cantos do rectângulo que o contém."""
    g = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (0,0), 1.2); H, W = g.shape
    m = cv2.threshold(g, 205, 255, cv2.THRESH_BINARY)[1]; n, r, st, ce = cv2.connectedComponentsWithStats(m)
    m = np.uint8(r == r[H//2, W//2])*255; m = np.uint8(cv2.GaussianBlur(m, (0,0), 5) > 127)*255        # contorno liso: o branco vem um pouco ondulado
    ch = cv2.convexHull(max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea))
    cheio = np.zeros_like(m); cv2.fillPoly(cheio, [ch], 255)       # sem o recorte, para medir os lados
    c = max(cv2.findContours(cheio, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:,0,:].astype(float)
    s, d = c.sum(1), c[:,0]-c[:,1]; q = np.array([c[s.argmin()], c[d.argmax()], c[s.argmax()], c[d.argmin()]]); L = []
    for i in range(4):
        a, b = q[i], q[(i+1)%4]; k = np.linalg.norm(b-a); u = (b-a)/k; e = c-a; t = e@u/k; f = np.abs(e@np.array([-u[1], u[0]]))
        L.append(cv2.fitLine(c[(t > .2)&(t < .8)&(f < 60)].astype(np.float32), cv2.DIST_HUBER, 0, .01, .01).ravel())
    out = []
    for i in range(4):
        a1, b1, x1, y1 = L[i-1]; a2, b2, x2, y2 = L[i]; t = np.linalg.solve([[a1,-a2],[b1,-b2]], [x2-x1, y2-y1]); out.append([x1+a1*t[0], y1+b1*t[0]])
    m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7,7)))        # 3 px para fora: tapa o halo branco
    return cv2.GaussianBlur(m.astype(np.float32)/255, (0,0), 1.1)[...,None], np.float32(out)

def altura(q):
    l = lambda a, b: np.linalg.norm(q[a]-q[b]); return 390*(l(1,2)+l(3,0))/(l(0,1)+l(2,3))

def estado(cor, k=3):
    """Barra de estado neutra (hora, rede e bateria), na cor do topo da página."""
    im = Image.new('RGB', (390*k, ESTADO*k), cor); d = ImageDraw.Draw(im); t = '#111111' if sum(cor) > 380 else '#ffffff'
    f = ImageFont.truetype(os.path.join(os.environ.get('FONTES', AQUI), 'ibm-plex-sans.ttf'), 16*k); f.set_variation_by_axes([600])
    d.text((30*k, 14*k), '9:41', font=f, fill=t)
    for i in range(4): d.rounded_rectangle(((306+i*5)*k, (27-3*i-3)*k+3*k, (309+i*5)*k, 30*k), k, fill=t)
    d.rounded_rectangle((334*k, 19*k, 357*k, 30*k), 3*k, outline=t, width=k); d.rounded_rectangle((336*k, 21*k, 350*k, 28*k), int(1.5*k), fill=t); d.rounded_rectangle((358*k, 23*k, 359*k, 26*k), 1, fill=t)
    return im

def capa(n):
    c = CENAS[n]; bg = cv2.cvtColor(np.array(Image.open(os.path.join(AQUI, f'tel-{n}.webp')).convert('RGB')), cv2.COLOR_RGB2BGR); H, W = bg.shape[:2]
    m, q = ecra(bg); p = Image.open(os.path.join(AQUI, f'tel-ui-{n}.webp')).convert('RGB'); p = p.resize((1170, round(p.height*1170/p.width)), Image.LANCZOS)
    b = estado(p.getpixel((6, 6))); ui = Image.new('RGB', (1170, b.height+p.height)); ui.paste(b, (0,0)); ui.paste(p, (0, b.height))
    ui = cv2.cvtColor(np.array(ui), cv2.COLOR_RGB2BGR); h = round(altura(q)*3)
    if abs(ui.shape[0]-h) > 9: print(f'{n}: a captura tem {ui.shape[0]/3:.0f} px de altura e o ecrã mostra {h/3:.0f}')
    ui = cv2.copyMakeBorder(ui[:h], 0, max(0, h-ui.shape[0]), 0, 0, cv2.BORDER_REPLICATE)
    k = min(1, np.linalg.norm(q[1]-q[0])*1.3/1170); ui = cv2.resize(ui, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
    a, l = ui.shape[:2]; u = cv2.warpPerspective(ui, cv2.getPerspectiveTransform(np.float32([[0,0],[l,0],[l,a],[0,a]]), q), (W,H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    u = (np.clip(u, 0, 255)*.955+7)*np.float32(c['ganho']); o = bg.astype(np.float32)*(1-m)+u*m
    br = cv2.GaussianBlur(cv2.resize(np.clip(u*m-150, 0, 255), (W//4, H//4), interpolation=cv2.INTER_AREA), (0,0), W/160); o += cv2.resize(br, (W,H))*.08*(1-m)
    r = cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (H,W)).astype(np.float32), (0,0), .8)[...,None]; o += r*c['grao']*.35*m      # o grão da fotografia também no ecrã, mais leve
    x0, y0, x1, y1 = c['corte']; im = Image.fromarray(cv2.cvtColor(np.clip(o, 0, 255).astype(np.uint8)[y0:y1, x0:x1], cv2.COLOR_BGR2RGB))
    d = os.path.join(RAIZ, 'media', 'telemovel'); os.makedirs(d, exist_ok=True)
    im.resize((1200, 1600), Image.LANCZOS).save(os.path.join(d, f'{n}.webp'), quality=82, method=6); im.resize((600, 800), Image.LANCZOS).save(os.path.join(d, f'{n}-m.webp'), quality=80, method=6)

if __name__ == '__main__':
    quais = sys.argv[2:] or list(CENAS)
    for n in quais:
        if sys.argv[1] == 'medidas':
            im = cv2.cvtColor(np.array(Image.open(os.path.join(AQUI, f'tel-{n}.webp')).convert('RGB')), cv2.COLOR_RGB2BGR); q = ecra(im)[1]
            print(n, 'captura de 390 x', round(altura(q))-ESTADO, q.round(0).tolist())
        else: capa(n)
