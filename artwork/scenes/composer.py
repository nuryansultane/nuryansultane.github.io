"""Puts a screen inside a photograph, with the perspective, the light, the glow and the grain of the place."""

from dataclasses import dataclass

import cv2
import numpy as np

from geometry import Corners, distance
from pictures import Picture


@dataclass(frozen=True)
class Glow:
    """The light that leaves the screen."""

    strength: float
    spread: float
    """How many times it fits in the width of the picture."""

    over_screen: float
    """How much of it is taken away over the screen itself."""


def rectangle(width: float, height: float) -> Corners:
    return np.float32([[0, 0], [width, 0], [width, height], [0, height]])


def into_perspective(screen: Picture, corners: Corners, size: tuple[int, int], detail: float) -> np.ndarray:
    """The screen seen from where the camera is. It gets smaller first, or its lines would break."""
    scale = min(1, distance(corners[0], corners[1]) * detail / screen.shape[1])
    if scale < 1:
        screen = cv2.resize(screen, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    height, width = screen.shape[:2]
    view = cv2.getPerspectiveTransform(rectangle(width, height), np.float32(corners))
    return cv2.warpPerspective(
        screen, view, size, flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    ).astype(np.float32)


def compose(
    photograph: np.ndarray, screen: np.ndarray, mask: np.ndarray, light: tuple[float, ...], glow: Glow
) -> np.ndarray:
    """All of the same size; the mask goes from 0, the photograph, to 1, the screen."""
    height, width = photograph.shape[:2]
    lit = (screen * 0.955 + 7) * np.float32(light)  # in the colour of the place, and never a pure black
    picture = photograph * (1 - mask) + lit * mask
    bright = cv2.resize(
        np.clip(lit * mask - 150, 0, 255), (width // 4, height // 4), interpolation=cv2.INTER_AREA
    )
    halo = cv2.resize(cv2.GaussianBlur(bright, (0, 0), width / glow.spread), (width, height))
    return picture + halo * glow.strength * (1 - mask * glow.over_screen)


def grain(generator: np.random.Generator, size: tuple[int, int], softness: float) -> np.ndarray:
    """The grain of a photograph, of a (height, width)."""
    return cv2.GaussianBlur(generator.normal(0, 1, size).astype(np.float32), (0, 0), softness)
