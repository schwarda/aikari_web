/**
 * Tiny shared frame loop: components subscribe and get (scrollY, viewportHeight)
 * once per animation frame whenever the page scrolls or resizes.
 */
export type FrameFn = (y: number, vh: number) => void;

const listeners = new Set<FrameFn>();
let queued = false;

function flush() {
  queued = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  listeners.forEach((fn) => fn(y, vh));
}

export function requestFrame() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(flush);
}

export function onFrame(fn: FrameFn) {
  listeners.add(fn);
  requestFrame();
  return () => listeners.delete(fn);
}

window.addEventListener('scroll', requestFrame, { passive: true });
window.addEventListener('resize', requestFrame);

/** Document-relative top of an element. */
export function docTop(el: Element) {
  return el.getBoundingClientRect().top + window.scrollY;
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
