import { all, createDecoration } from '../core/dom.js';
import { prefersLessMotion, savesData } from '../core/environment.js';
import { whenSeen } from '../core/observe.js';

const READY = 'is-ready';

/** Under this width, and in the small cards, the smaller film is enough. */
const SMALL_WINDOW = 760;

/** A film is fetched a little more than a window ahead and starts when this much of its picture is in view. */
const FETCH_AHEAD = '0px 0px 130% 0px';
const STARTS_AT = 0.55;

/** The place of the picture was not in view yet, so nobody saw it before the film. */
const isOutOfView = (scene) => {
  const { top, bottom } = scene.getBoundingClientRect();
  return top > innerHeight * 0.94 || bottom < 0;
};

function addFilm(scene) {
  const small = innerWidth < SMALL_WINDOW || scene.closest('.project-card-small');
  const film = createDecoration('video', '');
  film.muted = true;
  film.playsInline = true;
  film.preload = 'auto';
  film.tabIndex = -1;
  film.addEventListener(
    'canplaythrough',
    () => {
      if (isOutOfView(scene)) scene.classList.add(READY);
    },
    { once: true },
  );
  film.src = `${scene.dataset.opening}${small ? '-m' : ''}.mp4`;
  scene.append(film);
}

function play(scene) {
  const film = scene.querySelector('video');
  if (!scene.classList.contains(READY)) {
    film.remove();
    return;
  }
  film.play().catch(() => scene.classList.remove(READY));
}

/**
 * The projects on the home page: the picture opens on the system itself and the camera steps back to the place where it is
 * used. Four seconds, silent, once. The last frame is the picture that is already there, so nothing jumps, and a film that is
 * not ready in time does not play. Not for who prefers less motion or saves data.
 */
export function startCardOpenings() {
  const scenes = all('[data-opening]');
  if (scenes.length === 0 || prefersLessMotion || savesData()) return;

  const fetchFilms = () => {
    whenSeen(
      scenes,
      (scene) => {
        // On phones the small cards do not show the computer.
        if (!scene.offsetWidth) return;
        addFilm(scene);
        whenSeen([scene], play, { threshold: STARTS_AT });
      },
      { rootMargin: FETCH_AHEAD },
    );
  };

  // Nothing is fetched until the page starts to move.
  addEventListener('scroll', fetchFilms, { once: true, passive: true });
}
