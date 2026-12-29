"""The systems on a computer: the covers, and the openings of the home page."""

import subprocess
import tempfile
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

from composer import Glow, compose, grain, into_perspective
from geometry import Corners, distance
from pictures import HERE, MEDIA, read, save, to_image
from scenes import COMPUTERS, Camera
from screens import FRAMES_PER_SECOND, HEIGHT, WIDTH, Screen

DURATION = 4.0
STILL, STEPPING_BACK = 0.3, 1.75
"""How long the screen fills the picture, and how long the camera takes to step back, in seconds."""

GLOW = Glow(strength=0.10, spread=200, over_screen=0.6)
GRAINS = 6
GRAIN_ROOM = 80
"""The grain is larger than the picture, to be cut from a different place in each frame."""


class Scene:
    def __init__(self, project: str, duration: float = DURATION) -> None:
        self.scene = COMPUTERS[project]
        self.photograph = read(HERE / "computers" / f"{project}.webp")
        self.screen = Screen(self.scene, duration)
        self.corners = np.float32(self.scene.corners)
        from_centre = self.corners - self.corners.mean(0)
        # three pixels out, to cover the white halo
        self.outer_corners = np.float32(self.corners.mean(0) + from_centre * (1 + 3.2 / np.abs(from_centre)))
        generator = np.random.default_rng(7)
        size = (HEIGHT + GRAIN_ROOM, WIDTH + GRAIN_ROOM)
        self.grains = [grain(generator, size, 0.75) for _ in range(GRAINS)]

    def seen_from(self, camera: Camera, width: int, height: int) -> Corners:
        """The corners of the screen in the picture, with the camera standing there."""
        zoom = width / camera.width
        return self.corners * zoom + np.float32([width / 2 - camera.x * zoom, height / 2 - camera.y * zoom])

    def filling(self, width: int, height: int) -> Corners:
        """The corners of the screen when it fills the picture, seen from the front; what does not fit is left out."""
        high = width * (HEIGHT + self.scene.bar) / WIDTH
        top = (height - high) * (1 if self.scene.bar else 0.5)
        return np.float32([[0, top], [width, top], [width, top + high], [0, top + high]])

    def _mask(self, corners: Corners, width: int, height: int) -> np.ndarray:
        """From 0, the photograph, to 1, the screen, with a soft edge."""
        mask = np.zeros((height * 2, width * 2), np.uint8)
        points = np.round(np.clip(corners, -4 * width, 5 * width) * 2 * 16).astype(np.int32)
        cv2.fillConvexPoly(mask, points, 255, cv2.LINE_AA, 4)
        mask = cv2.resize(mask, (width, height), interpolation=cv2.INTER_AREA)
        return cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 0.8)[..., None]

    def _with_grain(self, picture: np.ndarray, mask: np.ndarray, index: int) -> np.ndarray:
        """More of it in the dark and less on the screen."""
        height, width = picture.shape[:2]
        down, right = (index * 37) % 60, (index * 53) % 60
        noise = self.grains[index % GRAINS][down : down + height, right : right + width, None]
        brightness = picture.mean(2, keepdims=True) / 255
        return picture + noise * self.scene.grain * (0.55 + 0.45 * (1 - brightness)) * (1 - 0.75 * mask)

    def picture(self, time: float, corners: Corners, size: tuple[int, int], index: int = 0) -> np.ndarray:
        """What is seen at a moment, when the corners of the screen are there."""
        width, height = size
        view = cv2.getPerspectiveTransform(self.corners, np.float32(corners))
        zoom = distance(corners[0], corners[1]) / distance(self.corners[0], self.corners[1])
        photograph = cv2.warpPerspective(
            self.photograph,
            view,
            size,
            flags=cv2.INTER_CUBIC if zoom > 0.8 else cv2.INTER_AREA,
            borderMode=cv2.BORDER_REFLECT,
        ).astype(np.float32)
        outer = cv2.perspectiveTransform(self.outer_corners[None], view)[0]
        seen = into_perspective(self.screen.at(time), outer, size, detail=1.25)
        mask = self._mask(outer, width, height)
        picture = compose(photograph, seen, mask, self.scene.light, GLOW)
        return np.clip(self._with_grain(picture, mask, index), 0, 255)


def cover(project: str) -> None:
    """media/<project>/computer.webp, and the small one for phones."""
    scene = Scene(project, duration=4.4)
    size = (1600, 1000)
    corners = scene.seen_from(scene.scene.cover, *size)
    image = to_image(scene.picture(scene.scene.cover_at, corners, size))
    save(image, MEDIA / project / "computer.webp", size, quality=82)
    save(image, MEDIA / project / "computer-m.webp", (800, 500), quality=80)


def _smooth(progress: float) -> float:
    x = min(1, max(0, progress))
    return x * x * x * (x * (6 * x - 15) + 10)


class Opening:
    """It starts with the system filling the picture, and the camera steps back to the place where it is used."""

    def __init__(self, project: str) -> None:
        self.scene = Scene(project)
        self.first = self.scene.filling(WIDTH, HEIGHT)

    def corners(self, time: float) -> Corners:
        x, y, width = self.scene.scene.film_ends
        zoom = 1 + 0.045 * max(0, DURATION - time) / DURATION  # it is still moving a little at the end
        last = self.scene.seen_from(Camera(x, y, width / zoom), WIDTH, HEIGHT)
        ratio = distance(last[0], last[1]) / distance(self.first[0], self.first[1])
        progress = (ratio ** _smooth((time - STILL) / STEPPING_BACK) - 1) / (ratio - 1)
        return self.first + (last - self.first) * progress

    def frame(self, index: int) -> bytes:
        """With the blur of a shutter open for half of the time: the faster it moves, the more moments it adds up."""
        frame_time = 1 / FRAMES_PER_SECOND
        time = index / FRAMES_PER_SECOND
        movement = np.abs(self.corners(time + 0.5 * frame_time) - self.corners(time)).max()
        moments = 1 if movement < 2.5 else 3 if movement < 9 else 5
        total = sum(
            self.scene.picture(
                time,
                self.corners(time + (moment / moments) * 0.5 / FRAMES_PER_SECOND),
                (WIDTH, HEIGHT),
                index,
            )
            for moment in range(moments)
        )
        return np.clip(total / moments, 0, 255).astype(np.uint8).tobytes()


# The frames leave Python as bt601 and the film says bt709: without this the colours would not match the picture at the end.
COLOURS = "in_color_matrix=bt601:out_color_matrix=bt709"
FILM = (
    "-an -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -g 60 -color_primaries bt709 "
    "-color_trc bt709 -colorspace bt709 -movflags +faststart"
).split()


def _ffmpeg(*options: str, **more) -> None:
    subprocess.run(["ffmpeg", "-y", "-v", "error", *options], check=True, **more)


def _film(project: str, path: Path) -> None:
    """All the frames, almost without loss: the files of the site are made from this one."""
    opening = Opening(project)
    options = f"-f rawvideo -pix_fmt bgr24 -s {WIDTH}x{HEIGHT} -r {FRAMES_PER_SECOND} -i - -c:v libx264 -preset veryfast"
    command = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        *options.split(),
        "-crf",
        "12",
        "-pix_fmt",
        "yuv420p",
        str(path),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for index in range(int(DURATION * FRAMES_PER_SECOND)):
            encoder.stdin.write(opening.frame(index))
        encoder.stdin.close()
    if encoder.returncode:
        raise subprocess.CalledProcessError(encoder.returncode, command)


def opening(project: str) -> None:
    """media/<project>/opening.mp4, the small one for phones, and the picture where they end."""
    folder = MEDIA / project
    with tempfile.TemporaryDirectory() as temporary:
        film, last = Path(temporary) / "film.mp4", Path(temporary) / "last.png"
        _film(project, film)
        for name, scale in (("opening", "1920:-2"), ("opening-m", "960:-2:flags=lanczos")):
            _ffmpeg("-i", str(film), "-vf", f"scale={scale}:{COLOURS}", *FILM, str(folder / f"{name}.mp4"))
        _ffmpeg("-sseof", "-0.1", "-i", str(film), "-frames:v", "1", str(last))
        image = Image.open(last).convert("RGB")
        save(image, folder / "opening-end.webp", (WIDTH, HEIGHT), quality=80)
        save(image, folder / "opening-end-m.webp", (1280, 720), quality=78)
