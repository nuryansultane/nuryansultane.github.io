/*
 * The site in motion. The pages are complete without any of this: here the language and the theme change, the menus open, the
 * screens of the projects go by and, for who wants it, things move.
 *
 * core/ is the ground (the page, the language, the theme, the scroll); components/ are the parts someone uses; motion/ is only
 * movement, and nothing depends on it.
 */
import { startCardOpenings } from './components/card-openings.js';
import { startPhoneScreens, startStepRow } from './components/card-rows.js';
import { startCommandPalette } from './components/command-palette.js';
import { startContactForm } from './components/contact-form.js';
import { startCopyButtons } from './components/copy-buttons.js';
import { startFloatingButtons } from './components/floating-buttons.js';
import { startHeader } from './components/header.js';
import { startPageLinks } from './components/page-links.js';
import { startPhoneMenu } from './components/phone-menu.js';
import { startPreferenceButtons } from './components/preference-buttons.js';
import { startProjectBar } from './components/project-bar.js';
import { startProjectsPanel } from './components/projects-panel.js';
import { startTechnologySphere } from './components/technology-sphere.js';
import { createTour } from './components/tour.js';
import { startVideoViewer } from './components/video-viewer.js';
import { all } from './core/dom.js';
import { hasMouse, prefersLessMotion } from './core/environment.js';
import { startLanguage } from './core/language.js';
import { gsap, ScrollTrigger } from './core/libraries.js';
import { startTheme } from './core/theme.js';
import { startCursor, startMagneticButtons } from './motion/cursor.js';
import { playIntro, skipIntro } from './motion/intro.js';
import { splitLetters } from './motion/letters.js';
import { startLivingLetters } from './motion/living-letters.js';
import { startPortraitDepth } from './motion/portrait-depth.js';
import { startScramble } from './motion/scramble.js';
import { revealFirstScreen } from './motion/screen-reveal.js';
import { startScrollReveal } from './motion/scroll-reveal.js';
import { startSmoothScroll } from './motion/smooth-scroll.js';
import { startTechnologyStrip } from './motion/technology-strip.js';

/** One part that fails does not take the others with it. */
const start = (...parts) =>
  parts.forEach((part) => {
    try {
      part();
    } catch (error) {
      console.error(error);
    }
  });

const startTours = () =>
  all('.tour').forEach((element) => {
    const tour = createTour(element);
    startStepRow(tour);
    if (!prefersLessMotion) revealFirstScreen(tour);
  });

const startAnimations = () => {
  if (!gsap || !ScrollTrigger) {
    skipIntro();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  start(startSmoothScroll, playIntro, startScrollReveal);
};

start(
  startLanguage,
  startTheme,
  splitLetters,
  startPageLinks,
  startHeader,
  startProjectsPanel,
  startPhoneMenu,
  startCommandPalette,
  startPreferenceButtons,
  startFloatingButtons,
  startCopyButtons,
  startContactForm,
  startVideoViewer,
  startCardOpenings,
  startTours,
  startPhoneScreens,
  startProjectBar,
  startTechnologySphere,
  startScramble,
);

if (prefersLessMotion) {
  skipIntro();
} else {
  start(startTechnologyStrip, startAnimations);
  if (hasMouse) start(startCursor, startMagneticButtons, startLivingLetters, startPortraitDepth);
}
