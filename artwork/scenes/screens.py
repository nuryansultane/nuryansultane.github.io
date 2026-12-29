"""What the screen of a computer shows at each moment, always 1920 pixels wide."""

from itertools import pairwise
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

from pictures import HERE, ROOT, Picture, letters, read, to_picture
from scenes import Computer

WIDTH, HEIGHT = 1920, 1080
FRAMES_PER_SECOND = 30


class Recording:
    """The system recorded in a browser. The frames stay compressed: five seconds of them do not fit in memory."""

    def __init__(self, path: Path, starts_at: float) -> None:
        self.starts_at = starts_at
        self.frames = []
        film = cv2.VideoCapture(str(path))
        while True:
            there_is_more, frame = film.read()
            if not there_is_more:
                break
            self.frames.append(cv2.imencode(".jpg", frame, [cv2.IMWRITE_JPEG_QUALITY, 96])[1])
        if not self.frames:
            raise FileNotFoundError(path)

    def at(self, time: float) -> Picture:
        index = int((time + self.starts_at) * FRAMES_PER_SECOND)
        return cv2.imdecode(self.frames[min(len(self.frames) - 1, index)], cv2.IMREAD_COLOR)


class Captures:
    """One or two captures: the second takes over near the middle, and a tall one goes down slowly, as if being read."""

    CHANGE = 0.48
    WAIT, READING = 0.5, 1.3

    def __init__(self, paths: tuple[str, ...], duration: float) -> None:
        self.pictures = [read(ROOT / path) for path in paths]
        self.starts = [duration * self.CHANGE * index for index in range(len(paths))]

    def at(self, time: float) -> Picture:
        index = sum(time >= after for _, after in pairwise(self.starts))
        capture = self.pictures[index]
        height, width = capture.shape[:2]
        scale = WIDTH / width
        if height / width <= 0.6:  # with the browser bar it is almost 16:9
            return cv2.resize(capture, (WIDTH, round(height * scale)), interpolation=cv2.INTER_CUBIC)
        progress = np.clip((time - self.starts[index] - self.WAIT) / self.READING, 0, 1)
        down = (height - width * HEIGHT / WIDTH) * progress**2 * (3 - 2 * progress)
        move = np.float32([[scale, 0, 0], [0, scale, -down * scale]])
        return cv2.warpAffine(capture, move, (WIDTH, HEIGHT), flags=cv2.INTER_CUBIC)


def browser_bar(height: int, title: str) -> Picture:
    """A browser of nobody: three dots and a name, with no brand and no made-up address."""
    bar = Image.new("RGB", (WIDTH * 2, height * 2), "#e9eaee")  # twice the size, to be drawn smooth
    draw = ImageDraw.Draw(bar)
    for i in range(3):
        draw.ellipse((44 + i * 44, height - 13, 70 + i * 44, height + 13), fill="#c3c6ce")
    draw.rounded_rectangle((WIDTH - 560, height - 34, WIDTH + 560, height + 34), 34, fill="#ffffff")
    font = letters(34, 400)
    left, _, right, _ = draw.textbbox((0, 0), title, font=font)
    draw.text((WIDTH - (right - left) / 2, height - 22), title, font=font, fill="#3c3f48")
    draw.line((0, height * 2 - 2, WIDTH * 2, height * 2 - 2), fill="#d5d7de", width=2)
    return to_picture(bar.resize((WIDTH, height), Image.Resampling.LANCZOS))


class Screen:
    """What is on the screen of a scene, under the browser bar when it has one."""

    def __init__(self, scene: Computer, duration: float) -> None:
        self.bar = browser_bar(scene.bar, scene.title) if scene.bar else None
        self.content = (
            Recording(HERE / "screens" / scene.shows, scene.starts_at)
            if isinstance(scene.shows, str)
            else Captures(scene.shows, duration)
        )

    def at(self, time: float) -> Picture:
        content = self.content.at(time)
        return content if self.bar is None else np.vstack([self.bar, content])
