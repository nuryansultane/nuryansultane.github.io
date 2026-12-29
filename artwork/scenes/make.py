"""Makes the pictures and the films of the projects (LEIA-ME.md, in this folder, says when and with what):

  python3 artwork/scenes/make.py covers              media/<project>/computer.webp
  python3 artwork/scenes/make.py phones              media/<project>/phone.webp
  python3 artwork/scenes/make.py openings            media/<project>/opening.mp4 and the picture where it ends
  python3 artwork/scenes/make.py measure             how high the capture of each phone has to be
  python3 artwork/scenes/make.py corners <picture>   the corners of a blank screen, for scenes.py

All of them, but the last one, also take the names of the projects they are wanted for.
"""

import sys
from collections.abc import Iterable
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2

import computers
import geometry
import phones
from pictures import read
from scenes import COMPUTERS, PHONES


def corners(picture: str) -> None:
    """Says where they are, and draws them next to the picture, to check by eye."""
    photograph = read(Path(picture))
    found = geometry.blank_screen(photograph)
    cv2.polylines(photograph, [found.astype(int)], True, (0, 0, 255), 2)
    drawn = Path(picture).with_name(f"{Path(picture).stem}-corners.png")
    cv2.imwrite(str(drawn), cv2.resize(photograph, None, fx=0.4, fy=0.4))
    print(picture, found.round(1).tolist(), drawn)


WITH_OPENING = [project for project, scene in COMPUTERS.items() if scene.film_ends]

COMMANDS = {
    "covers": (computers.cover, COMPUTERS),
    "phones": (phones.cover, PHONES),
    "openings": (computers.opening, WITH_OPENING),
    "measure": (phones.measure, PHONES),
    "corners": (corners, ()),
}


def main(command: str = "", *names: str) -> None:
    if command not in COMMANDS:
        sys.exit(__doc__)
    work, projects = COMMANDS[command]
    wanted: Iterable[str] = names or projects
    unknown = [name for name in names if projects and name not in projects]
    if unknown:
        sys.exit(f"Não há cena de {', '.join(unknown)}: há {', '.join(projects)}.")
    with ProcessPoolExecutor() as pool:
        list(pool.map(work, wanted))


if __name__ == "__main__":
    main(*sys.argv[1:])
