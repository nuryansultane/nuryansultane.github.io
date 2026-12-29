/** Tells whether an element is in view, now and each time that changes. */
export function watch(element, tell, options) {
  const observer = new IntersectionObserver(([entry]) => tell(entry.isIntersecting), options);
  observer.observe(element);
  return observer;
}

/** Runs once for each element, as it comes into view. */
export function whenSeen(elements, run, options) {
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }) => {
        observer.unobserve(target);
        run(target);
      });
  }, options);
  elements.forEach((element) => observer.observe(element));
}
