"""Finds the four corners of a screen in a photograph, from the outline of its white."""

import cv2
import numpy as np

Corners = np.ndarray
"""Four points (x, y), clockwise from the top left."""


def distance(a: np.ndarray, b: np.ndarray) -> float:
    return np.linalg.norm(b - a)


def outline_of(mask: np.ndarray) -> np.ndarray:
    """The points around the largest shape of a mask."""
    shapes = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]
    return max(shapes, key=cv2.contourArea)[:, 0, :].astype(float)


def _nearest_corners(points: np.ndarray) -> Corners:
    """The points of the outline that go furthest into each corner."""
    along, across = points.sum(1), points[:, 0] - points[:, 1]
    return np.array(
        [points[along.argmin()], points[across.argmax()], points[along.argmax()], points[across.argmin()]]
    )


def _side_between(points: np.ndarray, start: np.ndarray, end: np.ndarray, margin: float, reach: float):
    """The straight line of one side, from the middle of it: the rounded corners and the notch do not count."""
    length = distance(start, end)
    direction = (end - start) / length
    from_start = points - start
    progress = from_start @ direction / length
    away = np.abs(from_start @ np.array([-direction[1], direction[0]]))
    middle = points[(progress > margin) & (progress < 1 - margin) & (away < reach)].astype(np.float32)
    return cv2.fitLine(middle, cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()


def _crossing(first, second) -> list[float]:
    """Where two lines meet; each one is a direction and a point."""
    a1, b1, x1, y1 = first
    a2, b2, x2, y2 = second
    steps = np.linalg.solve([[a1, -a2], [b1, -b2]], [x2 - x1, y2 - y1])
    return [float(x1 + a1 * steps[0]), float(y1 + b1 * steps[0])]


def corners_of(points: np.ndarray, margin: float, reach: float) -> Corners:
    rough = _nearest_corners(points)
    sides = [_side_between(points, rough[i], rough[(i + 1) % 4], margin, reach) for i in range(4)]
    return np.array([_crossing(sides[i - 1], sides[i]) for i in range(4)])


def blank_screen(photograph: np.ndarray) -> Corners:
    """The corners of the blank screen that is in the middle of a photograph of a computer."""
    grey = cv2.GaussianBlur(cv2.cvtColor(photograph, cv2.COLOR_BGR2GRAY), (0, 0), 2)
    height, width = grey.shape
    middle = grey[int(height * 0.4) : int(height * 0.6), int(width * 0.4) : int(width * 0.6)]
    white = cv2.threshold(grey, 0.9 * np.median(middle), 255, cv2.THRESH_BINARY)[1]
    for operation, size in ((cv2.MORPH_OPEN, 15), (cv2.MORPH_CLOSE, 9)):
        white = cv2.morphologyEx(white, operation, np.ones((size, size), np.uint8))
    return corners_of(outline_of(white), margin=0.08, reach=14)
