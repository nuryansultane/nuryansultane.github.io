# As cenas dos projetos: as aberturas da página inicial e as capas

Cada projeto aparece num computador e num telemóvel, no lugar onde se usa. **O que está no ecrã é o sistema verdadeiro** (gravações e
capturas, com dados de demonstração); **os cenários são ilustrativos**: imagens
com o ecrã em branco e sem pessoas, marcas ou texto. A página diz isso por baixo dos projetos.

| Ficheiro | O que é |
|---|---|
| `cena-*.webp` | os cinco cenários, com o ecrã em branco |
| `ui-*.mp4` | o nsERP, o Seaview e a Luxacess Bedrooms gravados no navegador (o EduFuturo e o nsEDU usam capturas de `media/`) |
| `cantos.py` | encontra os quatro cantos do ecrã de um cenário |
| `compor.py` | põe o sistema no ecrã (perspectiva, luz e grão da fotografia) e move a câmara |
| `tel-<projeto>.webp` | os cinco cenários com um telemóvel, com o ecrã em branco |
| `tel-ui-*.webp` | as capturas dos cinco sistemas em tamanho de telemóvel |
| `telemovel.py` | lê a forma do ecrã no próprio branco (cantos redondos e recorte da câmara) e põe lá a captura |
| `palco.sh` | faz as cinco aberturas: `media/cenas/<projeto>-abre.mp4` (e `-abre-m.mp4`, 960 px) e a imagem do fim, `<projeto>-fim.webp` |

## Refazer

Precisa de Python com `opencv-python-headless`, `numpy`, `pillow` e `fonttools[woff]`, e do `ffmpeg`. As letras do site
estão em woff2 e o Pillow lê ttf:

```bash
mkdir -p /tmp/letras && python3 - <<'PY'
from fontTools.ttLib import TTFont
for n in ('archivo', 'ibm-plex-sans', 'ibm-plex-mono-500'):
    f = TTFont(f'assets/fontes/{n}.woff2'); f.flavor = None; f.save(f'/tmp/letras/{n}.ttf')
PY
FONTES=/tmp/letras python3 fontes/cenas/compor.py capas      # as capas (Serviços e páginas dos projetos)
FONTES=/tmp/letras python3 fontes/cenas/telemovel.py capas    # os projetos no telemóvel (media/telemovel/)
FONTES=/tmp/letras fontes/cenas/palco.sh /tmp/palco          # as aberturas (uns 3 minutos)
```

Na página inicial cada abertura passa uma vez, sem som, quando o projeto aparece: o sistema a encher o ecrã e a câmara a
recuar até ao sítio onde se usa. O último fotograma é a imagem que já lá está, por isso quem tem menos movimento, poupança
de dados ou uma ligação lenta vê essa imagem e nada salta.

Trocar o que se vê num ecrã: substituir o `ui-*.mp4` (1920 x 1080, 30 imagens por segundo, 5 segundos ou mais) ou a
captura, em `CENAS` no `compor.py`. Um cenário novo: guardar a imagem como `cena-<nome>.webp`, correr o `cantos.py` e
copiar os cantos para `CENAS`.

Trocar um ecrã de telemóvel: `python3 fontes/cenas/telemovel.py medidas` diz a altura que cada fotografia mostra; tirar a
captura com 390 px de largura e essa altura, a 3x, e guardá-la como `tel-ui-<projeto>.webp`. Os três ecrãs de cada página
de projeto (`media/telemovel/<projeto>-1.webp` a `-3.webp`) são capturas simples de 390 x 800.
