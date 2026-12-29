"""The files: pictures in and out, and the letters of the site."""

from functools import cache
from io import BytesIO
from pathlib import Path

import cv2
import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
MEDIA = ROOT / "media"

Picture = np.ndarray
"""Height x width x (blue, green, red), as OpenCV wants it."""


def to_picture(image: Image.Image) -> Picture:
    return cv2.cvtColor(np.array(image.convert("RGB")), cv2.COLOR_RGB2BGR)


def to_image(picture: Picture) -> Image.Image:
    return Image.fromarray(cv2.cvtColor(np.clip(picture, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB))


def read(path: Path) -> Picture:
    return to_picture(Image.open(path))


def save(image: Image.Image, path: Path, size: tuple[int, int], quality: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if image.size != size:
        image = image.resize(size, Image.Resampling.LANCZOS)
    image.save(path, quality=quality, method=6)


@cache
def _font_file(name: str) -> bytes:
    """The site serves the letters as woff2, and Pillow only reads ttf."""
    font = TTFont(ROOT / "assets" / "fonts" / f"{name}.woff2")
    font.flavor = None
    file = BytesIO()
    font.save(file)
    return file.getvalue()


def letters(size: int, weight: int, name: str = "ibm-plex-sans") -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(BytesIO(_font_file(name)), size)
    font.set_variation_by_axes([weight])
    return font
