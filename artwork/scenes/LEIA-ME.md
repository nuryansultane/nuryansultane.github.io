# As cenas dos projetos: as capas, os telemóveis e as aberturas da página inicial

Cada projeto aparece num computador e num telemóvel, no lugar onde se usa. **O que está no ecrã é o sistema verdadeiro**
(gravações e capturas, com dados de demonstração); **os cenários são ilustrativos**: imagens com o ecrã em branco, sem
pessoas, marcas ou texto. O site diz isso por baixo dos projetos.

## O que está aqui

| Pasta                          | O que tem                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------- |
| `computers/<projeto>.webp`     | o cenário com um computador, com o ecrã em branco (2048 x 1152)                               |
| `phones/<projeto>.webp`        | o cenário com um telemóvel, com o ecrã em branco (1536 x 2048)                                |
| `screens/<projeto>`            | o que se vê no computador, quando não é uma captura de `media/` (gravação ou captura)         |
| `phone-screens/<projeto>.webp` | a captura que se vê no telemóvel: 390 px de largura, a 3x, sem a barra de estado               |

| Módulo         | O que faz                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `make.py`      | os comandos                                                                                           |
| `scenes.py`    | os dados de cada fotografia: os cantos do ecrã, a luz, o enquadramento e o que o ecrã mostra          |
| `computers.py` | as capas e as aberturas (a câmara recua do ecrã até ao sítio onde o sistema se usa)                   |
| `phones.py`    | os telemóveis: lê a forma do ecrã no próprio branco, com os cantos redondos e o recorte da câmara     |
| `screens.py`   | o que o ecrã do computador mostra em cada momento, com uma barra de navegador sem marca               |
| `composer.py`  | põe um ecrã numa fotografia: perspectiva, luz do sítio, brilho e grão                                 |
| `geometry.py`  | encontra os cantos de um ecrã em branco                                                               |
| `pictures.py`  | os ficheiros: imagens e as letras do site                                                             |

## Fazer outra vez

Precisa de Python 3.11 ou mais recente, com `opencv-python-headless`, `numpy`, `pillow` e `fonttools[woff]`, e do `ffmpeg`.

```bash
python3 artwork/scenes/make.py covers      # media/<projeto>/computer.webp
python3 artwork/scenes/make.py phones      # media/<projeto>/phone.webp
python3 artwork/scenes/make.py openings    # media/<projeto>/opening.mp4 e a imagem do fim (uns minutos)
```

Só alguns projetos: `make.py covers nserp seaview`. Aberturas só têm os projetos que a página inicial mostra num computador, os
que dizem em `scenes.py` onde a câmara acaba (`film_ends`).

Na página inicial cada abertura passa uma vez, sem som, quando o projeto aparece: o sistema a encher o ecrã e a câmara a
recuar até ao sítio onde se usa. O último fotograma é a imagem que já lá está, por isso quem tem menos movimento, poupança
de dados ou uma ligação lenta vê essa imagem e nada salta.

## Mudar

- **O que se vê num computador:** trocar a gravação em `screens/` (1920 x 1080, 30 imagens por segundo, 5 segundos ou mais) ou
  o caminho da captura, em `scenes.py`.
- **O que se vê num telemóvel:** `make.py measure` diz a altura que cada fotografia mostra; tirar a captura com 390 px de
  largura e essa altura, a 3x, e guardá-la em `phone-screens/`. Os três ecrãs de cada página de projeto
  (`media/<projeto>/phone-1.webp` a `phone-3.webp`) são capturas simples de 390 x 800.
- **Um cenário novo:** guardar a imagem em `computers/`, correr `make.py corners artwork/scenes/computers/<projeto>.webp`,
  confirmar o contorno no desenho que ele deixa ao lado e copiar os cantos para `scenes.py`.
