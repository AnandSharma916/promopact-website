/**
 * Calls `enter` every time an element scrolls into view, from above or below, and `leave` once it
 * is out of view again. Returns a function that stops watching.
 *
 * Leaving counts only well outside the screen: an element that jumps back to its hidden position
 * (up to 50px away) right at the edge could slide into view again and start over in a loop.
 */
export function onScreen(
  elements: Iterable<Element>,
  enter: (el: Element) => void,
  leave: (el: Element) => void,
  threshold = 0.1,
) {
  const shown = new Set<Element>();
  const entering = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || shown.has(target)) continue;
        shown.add(target);
        enter(target);
      }
    },
    { threshold },
  );
  const leaving = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting && shown.delete(target)) leave(target);
      }
    },
    { rootMargin: "60px 0px" },
  );
  for (const el of elements) {
    entering.observe(el);
    leaving.observe(el);
  }
  return () => {
    entering.disconnect();
    leaving.disconnect();
  };
}
