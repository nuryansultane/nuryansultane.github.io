import { all, byId } from '../core/dom.js';
import { gsap, ScrollTrigger } from '../core/libraries.js';
import { splitStatement } from './letters.js';

const SMALL_WINDOW = 640;

/** Lines that come up once, in groups, as they enter. */
const LINES =
  '.service, .process-step, .timeline li, .service-band li, .about-list li, .project-company, .contact-row';

/** Tied to the scroll, from one point of the page to another. */
const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: true });

function comeUp(selector, { start, from, to }) {
  ScrollTrigger.batch(selector, {
    start,
    once: true,
    onEnter: (elements) =>
      gsap.fromTo(
        elements,
        { opacity: 0, ...from },
        { opacity: 1, y: 0, stagger: 0.08, overwrite: true, clearProps: 'transform,opacity', ...to },
      ),
  });
}

/** The opening drifts apart as the page leaves it. */
function driftHero() {
  if (!byId('hero')) return;
  const leaving = scrub('#hero', 'top top', 'bottom top');
  gsap.to('#hero-name .line-mask:first-child .line', { xPercent: -10, ease: 'none', scrollTrigger: leaving });
  gsap.to('#hero-name .line-mask:nth-child(2) .line', { xPercent: 8, ease: 'none', scrollTrigger: leaving });
  gsap.to('#hero .container', {
    opacity: 0.2,
    y: -60,
    ease: 'none',
    scrollTrigger: scrub('#hero', 'center top', 'bottom top'),
  });
  // On the phone the portrait stands on a line above the buttons, so it stays with them.
  if (innerWidth > SMALL_WINDOW) {
    gsap.to('#hero-photo', { yPercent: 8, ease: 'none', scrollTrigger: leaving });
  }
}

/** The titles of the sections slide into place. */
function slideTitles() {
  all('.kinetic').forEach((title) => {
    gsap.fromTo(
      title,
      { xPercent: -6, opacity: 0.7 },
      { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: scrub(title, 'top 95%', 'top 55%') },
    );
  });
}

/** The sentence about the author lights up word by word. */
function lightStatement() {
  let light = null;
  splitStatement((words) => {
    light?.scrollTrigger.kill();
    light?.kill();
    light = gsap.fromTo(
      words,
      { opacity: 0.64 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: scrub('#about-statement', 'top 80%', 'bottom 45%'),
      },
    );
  });
}

function uncoverAboutPhoto() {
  if (!byId('about-photo')) return;
  gsap.from('#about-photo', {
    clipPath: 'inset(100% 0% 0% 0% round 14px)',
    duration: 1.4,
    ease: 'expo.out',
    clearProps: 'clipPath',
    scrollTrigger: { trigger: '#about-photo', start: 'top 82%' },
  });
  gsap.fromTo(
    '#about-photo img',
    { yPercent: 5 },
    { yPercent: 0, ease: 'none', scrollTrigger: scrub('#about-photo', 'top bottom', 'bottom 60%') },
  );
}

/** The name of a project rises letter by letter and its screen stands up. */
function openProject() {
  all('.tour-title h1').forEach((title) => {
    gsap.from(all('.letter', title), {
      yPercent: 110,
      opacity: 0,
      rotate: 10,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.04,
      scrollTrigger: { trigger: title, start: 'top 88%' },
    });
  });
  all('.tour-stack span').forEach((name, index) => {
    gsap.from(name, {
      y: 16,
      opacity: 0,
      duration: 0.8,
      delay: (index % 4) * 0.06,
      ease: 'expo.out',
      scrollTrigger: { trigger: name, start: 'top 92%' },
    });
  });
  all('.device').forEach((device) => {
    gsap.fromTo(
      device,
      { rotateX: 18, rotateY: -14, rotateZ: 2, scale: 0.9, y: 60 },
      {
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: scrub(device.parentElement, 'top 100%', 'top 55%'),
      },
    );
  });
}

function growSphere() {
  if (!byId('sphere')) return;
  gsap.from('#sphere', {
    scale: 0.4,
    rotate: -40,
    opacity: 0,
    duration: 1.8,
    ease: 'expo.out',
    scrollTrigger: { trigger: '#sphere', start: 'top 85%' },
  });
}

/** The figures count up to the number that is already in the page. */
function countUp() {
  all('[data-count]').forEach((element) => {
    const counted = { value: 0 };
    gsap.to(counted, {
      value: Number(element.dataset.count),
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 94%' },
      onUpdate() {
        element.textContent = Math.round(counted.value);
      },
    });
  });
}

function raiseContactCall() {
  gsap.from('#contact-call .letter', {
    yPercent: 120,
    rotate: 6,
    duration: 1.3,
    ease: 'expo.out',
    stagger: 0.04,
    scrollTrigger: { trigger: '#contact-call', start: 'top 85%' },
  });
}

/** What moves as the page is read. Each thing moves once and stays, or follows the scroll itself. */
export function startScrollReveal() {
  driftHero();
  slideTitles();
  lightStatement();
  uncoverAboutPhoto();
  openProject();
  growSphere();
  countUp();
  raiseContactCall();
  comeUp(LINES, { start: 'top 92%', from: { y: 32 }, to: { duration: 0.9, ease: 'expo.out' } });
  comeUp('.tag', {
    start: 'top 92%',
    from: { y: 24, scale: 0.9 },
    to: { scale: 1, duration: 0.8, ease: 'back.out(1.7)', stagger: 0.05 },
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
