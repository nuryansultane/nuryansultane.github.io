#!/bin/bash
# O filme da página inicial: as cinco cenas (compor.py), o cartão do fim e a capa.
#   UI=<pasta das gravações> FONTES=<pasta das letras em ttf> ./filme.sh <pasta de trabalho>
set -e; cd "$(dirname "$0")"; T=$1; mkdir -p "$T"; export UI=${UI:-$PWD} OMP_NUM_THREADS=1
C="nserp seaview edufuturo nsedu luxacess"
if [ -z "$SO_JUNTAR" ]; then for k in $C; do python3 compor.py cena $k "$T" & done; wait; fi
python3 compor.py fim "$T"
for k in $C fim; do echo "file '$T/f-$k.mp4'"; done > "$T/lista.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$T/lista.txt" -an -c:v libx264 -preset slow -crf 27 -profile:v high -pix_fmt yuv420p -g 90 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart ../../media/cenas/filme.mp4
ffmpeg -y -v error -sseof -0.2 -i "$T/f-seaview.mp4" -frames:v 1 "$T/capa.png"
python3 -c "from PIL import Image;import sys;Image.open(sys.argv[1]).convert('RGB').resize((1600,900),Image.LANCZOS).save('../../media/cenas/filme.webp',quality=80,method=6)" "$T/capa.png"
