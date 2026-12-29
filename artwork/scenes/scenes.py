"""What each photograph needs: where its screen is, what the screen shows, the light of the place and how it is framed."""

from dataclasses import dataclass
from typing import NamedTuple


class Camera(NamedTuple):
    """Where the camera looks at, in pixels of the photograph: the centre and the width of what it sees."""

    x: float
    y: float
    width: float


@dataclass(frozen=True)
class Computer:
    """A photograph of 2048 x 1152 (computers/<project>.webp) with a blank screen."""

    corners: tuple[tuple[float, float], ...]
    """Of the screen, clockwise from the top left: `make.py corners` finds them."""

    shows: str | tuple[str, ...]
    """A recording of screens/, or one or two captures, by their path in the repository."""

    light: tuple[float, float, float]
    """How much of blue, green and red the light of the place lets through."""

    grain: float
    cover: Camera
    film: tuple[Camera, Camera]
    """Where the camera is at the beginning and at the end of the opening."""

    bar: int = 0
    """The height of the browser bar over a page of 1080: laptops of 16:10 have it, so the page keeps its shape."""

    title: str = ""
    starts_at: float = 0
    """Where the recording starts for the opening, in seconds."""

    cover_at: float = 0
    """The moment of the opening that is on the cover."""


@dataclass(frozen=True)
class Phone:
    """A photograph of 1536 x 2048 (phones/<project>.webp) with a blank screen, whose shape is read from the white itself."""

    light: tuple[float, float, float]
    grain: float
    crop: tuple[int, int, int, int]
    """Left, top, right and bottom, in the proportion 3:4."""


COMPUTERS = {
    "nserp": Computer(
        corners=((452.6, 449), (1379, 396.5), (1407, 907), (490.9, 975.5)),
        shows="nserp.mp4",
        light=(0.965, 0.985, 1.0),
        grain=5.5,
        cover=Camera(960, 590, 1720),
        film=(Camera(1010, 580, 2010), Camera(930, 672, 1290)),
        starts_at=0.4,
        cover_at=0.05,
    ),
    "seaview": Computer(
        corners=((459.4, 216.3), (1660, 202.2), (1690.6, 954.5), (445.5, 971.5)),
        shows="seaview.mp4",
        light=(0.95, 0.98, 1.0),
        grain=4,
        cover=Camera(1010, 575, 1840),
        film=(Camera(1024, 576, 2040), Camera(1066, 590, 1490)),
        bar=104,
        title="seaviewapart.com",
        starts_at=0.7,
        cover_at=0.6,
    ),
    "edufuturo": Computer(
        corners=((547.3, 202.2), (1520.6, 192.5), (1540.8, 732.4), (554, 764.7)),
        shows=("media/edufuturo/screen-home.webp", "media/edufuturo/screen-classroom.webp"),
        light=(1, 0.99, 0.97),
        grain=5,
        cover=Camera(1010, 560, 1700),
        film=(Camera(980, 590, 1990), Camera(1036, 500, 1330)),
        cover_at=0.2,
    ),
    "nsedu": Computer(
        corners=((458.8, 166.4), (1438.9, 144.7), (1445.8, 757), (449.6, 757)),
        shows=("media/nsedu/screen-home.webp", "media/nsedu/screen-grades.webp"),
        light=(0.98, 0.992, 0.985),
        grain=5,
        cover=Camera(900, 530, 1700),
        film=(Camera(1000, 576, 2000), Camera(950, 480, 1330)),
        bar=100,
        title="nsEDU",
        cover_at=3.4,
    ),
    "luxacess": Computer(
        corners=((629.9, 371), (1415.5, 371), (1425.9, 849.6), (624.9, 857)),
        shows="luxacess.mp4",
        light=(0.93, 0.97, 1.0),
        grain=5,
        cover=Camera(1024, 600, 1560),
        film=(Camera(1024, 590, 1960), Camera(1024, 620, 1110)),
        bar=90,
        title="Luxacess Bedrooms",
        starts_at=0.3,
        cover_at=0.5,
    ),
    "lemservices": Computer(
        corners=((651.3, 264.5), (1401.1, 287.3), (1425.4, 735.9), (655.2, 750.7)),
        shows=("artwork/scenes/screens/lemservices.webp",),
        light=(0.95, 0.975, 1.0),
        grain=4.5,
        cover=Camera(1030, 566, 1720),
        film=(Camera(1024, 576, 2040), Camera(1038, 540, 1330)),
        bar=100,
        title="LemServ",
    ),
}

PHONES = {
    "nserp": Phone(light=(0.965, 0.985, 1.0), grain=5.5, crop=(0, 0, 1536, 2048)),
    "seaview": Phone(light=(0.975, 0.99, 1.0), grain=5, crop=(166, 206, 1370, 1811)),
    "edufuturo": Phone(light=(0.98, 0.985, 1.0), grain=5.5, crop=(0, 0, 1536, 2048)),
    "nsedu": Phone(light=(0.97, 0.99, 0.985), grain=5, crop=(0, 0, 1536, 2048)),
    "luxacess": Phone(light=(0.955, 0.98, 1.0), grain=5.5, crop=(76, 176, 1426, 1976)),
    "lemservices": Phone(light=(0.95, 0.975, 1.0), grain=5, crop=(118, 216, 1408, 1936)),
}
