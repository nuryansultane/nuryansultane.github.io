"""The systems on a phone: the real capture inside the screen of each photograph."""

import cv2
import numpy as np
from PIL import Image, ImageDraw

from composer import Glow, compose, grain, into_perspective
from geometry import Corners, corners_of, distance, outline_of
from pictures import HERE, MEDIA, Picture, letters, read, save, to_image, to_picture
from scenes import PHONES

WIDTH = 390
"""Of the captures, in CSS pixels; they are taken at 3x."""

SHARPNESS = 3
STATUS_BAR = 44
GLOW = Glow(strength=0.08, spread=160, over_screen=1)


def blank_screen(photograph: Picture) -> tuple[np.ndarray, Corners]:
    """The shape of the screen, from 0 to 1 and with its round corners and notch, and the rectangle around it."""
    grey = cv2.GaussianBlur(cv2.cvtColor(photograph, cv2.COLOR_BGR2GRAY), (0, 0), 1.2)
    height, width = grey.shape
    white = cv2.threshold(grey, 205, 255, cv2.THRESH_BINARY)[1]
    parts = cv2.connectedComponentsWithStats(white)[1]
    shape = np.uint8(parts == parts[height // 2, width // 2]) * 255
    shape = np.uint8(cv2.GaussianBlur(shape, (0, 0), 5) > 127) * 255  # the edge of the white is a little wavy

    whole = np.zeros_like(shape)  # without the notch, to measure the sides
    contour = cv2.findContours(shape, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]
    cv2.fillPoly(whole, [cv2.convexHull(max(contour, key=cv2.contourArea))], 255)
    corners = np.float32(corners_of(outline_of(whole), margin=0.2, reach=60))

    # three pixels out, to cover the white halo
    shape = cv2.dilate(shape, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    return cv2.GaussianBlur(shape.astype(np.float32) / 255, (0, 0), 1.1)[..., None], corners


def height_shown(corners: Corners) -> float:
    """How much of a page 390 pixels wide fits in the screen, in CSS pixels."""
    top_left, top_right, bottom_right, bottom_left = corners
    sides = distance(top_right, bottom_right) + distance(bottom_left, top_left)
    return WIDTH * sides / (distance(top_left, top_right) + distance(bottom_right, bottom_left))


def status_bar(colour: tuple[int, int, int]) -> Image.Image:
    """The time, the network and the battery of no phone in particular, over the colour at the top of the page."""
    k = SHARPNESS
    bar = Image.new("RGB", (WIDTH * k, STATUS_BAR * k), colour)
    draw = ImageDraw.Draw(bar)
    ink = "#111111" if sum(colour) > 380 else "#ffffff"
    draw.text((30 * k, 14 * k), "9:41", font=letters(16 * k, 600), fill=ink)
    for i in range(4):
        draw.rounded_rectangle(((306 + i * 5) * k, (27 - 3 * i) * k, (309 + i * 5) * k, 30 * k), k, fill=ink)
    draw.rounded_rectangle((334 * k, 19 * k, 357 * k, 30 * k), 3 * k, outline=ink, width=k)
    draw.rounded_rectangle((336 * k, 21 * k, 350 * k, 28 * k), int(1.5 * k), fill=ink)
    draw.rounded_rectangle((358 * k, 23 * k, 359 * k, 26 * k), 1, fill=ink)
    return bar


def screen_of(project: str, height: int) -> Picture:
    """The capture under the status bar, with the height that the photograph shows."""
    capture = Image.open(HERE / "phone-screens" / f"{project}.webp").convert("RGB")
    width = WIDTH * SHARPNESS
    capture = capture.resize((width, round(capture.height * width / capture.width)), Image.Resampling.LANCZOS)
    bar = status_bar(capture.getpixel((6, 6)))
    whole = Image.new("RGB", (width, bar.height + capture.height))
    whole.paste(bar, (0, 0))
    whole.paste(capture, (0, bar.height))
    if abs(whole.height - height) > 9:
        print(
            f"{project}: a captura tem {whole.height / 3:.0f} px de altura e o ecrã mostra {height / 3:.0f}"
        )
    screen = to_picture(whole)[:height]
    return cv2.copyMakeBorder(screen, 0, height - screen.shape[0], 0, 0, cv2.BORDER_REPLICATE)


def measure(project: str) -> None:
    """Says how high a capture has to be to fill the screen."""
    corners = blank_screen(read(HERE / "phones" / f"{project}.webp"))[1]
    height = round(height_shown(corners)) - STATUS_BAR
    print(f"{project}: captura de {WIDTH} x {height}", corners.round(0).tolist())


def cover(project: str) -> None:
    """media/<project>/phone.webp, and the small one for phones."""
    scene = PHONES[project]
    photograph = read(HERE / "phones" / f"{project}.webp")
    height, width = photograph.shape[:2]
    mask, corners = blank_screen(photograph)
    screen = screen_of(project, round(height_shown(corners) * SHARPNESS))
    seen = into_perspective(screen, corners, (width, height), detail=1.3)
    picture = compose(photograph.astype(np.float32), seen, mask, scene.light, GLOW)
    # the grain of the photograph is on the screen too, only lighter
    noise = grain(np.random.default_rng(7), (height, width), 0.8)[..., None]
    picture += noise * scene.grain * 0.35 * mask

    left, top, right, bottom = scene.crop
    image = to_image(picture[top:bottom, left:right])
    save(image, MEDIA / project / "phone.webp", (1200, 1600), quality=82)
    save(image, MEDIA / project / "phone-m.webp", (600, 800), quality=80)
