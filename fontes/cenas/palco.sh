#!/bin/bash
# Os cinco ecrãs dos projetos na página inicial: cada cena sem letras (compor.py palco), o vídeo (1920 e, para o telemóvel e a lista, 960 px) e a imagem do fim.
#   UI=<pasta das gravações> FONTES=<pasta das letras em ttf> ./palco.sh <pasta de trabalho>
set -e; cd "$(dirname "$0")"; T=$1; mkdir -p "$T"; export UI=${UI:-$PWD} OMP_NUM_THREADS=1
C=${C:-"nserp seaview edufuturo nsedu luxacess"}; M=../../media/cenas
COR=in_color_matrix=bt601:out_color_matrix=bt709   # os fotogramas saem do Python em bt601; o vídeo diz bt709: sem isto as cores fogem da imagem
if [ -z "$SO_JUNTAR" ]; then for k in $C; do python3 compor.py palco $k "$T" & done; wait; fi
for k in $C; do (
  ffmpeg -y -v error -i "$T/p-$k.mp4" -an -vf scale=1920:-2:$COR -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart $M/$k-abre.mp4
  ffmpeg -y -v error -i "$T/p-$k.mp4" -an -vf scale=960:-2:flags=lanczos:$COR -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart $M/$k-abre-m.mp4
  ffmpeg -y -v error -sseof -0.1 -i "$T/p-$k.mp4" -frames:v 1 "$T/p-$k.png"
  python3 -c "from PIL import Image;import sys;i=Image.open(sys.argv[1]).convert('RGB');i.save(sys.argv[2]+'-fim.webp',quality=80,method=6);i.resize((1280,720),Image.LANCZOS).save(sys.argv[2]+'-fim-m.webp',quality=78,method=6)" "$T/p-$k.png" $M/$k
) & done; wait
