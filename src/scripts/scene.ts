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
window.addEventListener('resize', () => { frameCache = null; requestFrame(); });

/**
 * The scene frame in px (tokens in src/styles/global.css):
 *   t - band at the top where the previous section peeks in (--peek-t),
 *   b - the same at the bottom for the next section (--peek-b),
 *   h - height of a scene's content area (--scene-h),
 *   vh - t + h + b, the CSS viewport the scenes are laid out for (svh),
 *   p - the peek band itself (--peek, without the safe-area insets).
 * A scene's stop puts its top at y = t on the screen. Read from a hidden
 * probe so it always matches the CSS (window.innerHeight can differ from
 * svh, e.g. in Safari on iOS, where it changed tiny overflows into stops).
 */
export interface SceneFrame { t: number; b: number; h: number; vh: number; p: number }
let frameCache: SceneFrame | null = null;
let probe: HTMLElement | null = null;
export function sceneFrame(): SceneFrame {
  if (frameCache) return frameCache;
  if (!probe) {
    probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;left:0;top:0;width:0;min-width:var(--peek);visibility:hidden;pointer-events:none;'
      + 'box-sizing:content-box;height:var(--scene-h);padding:var(--peek-t) 0 var(--peek-b);';
    document.body.appendChild(probe);
  }
  const cs = getComputedStyle(probe);
  const t = parseFloat(cs.paddingTop) || 0;
  const b = parseFloat(cs.paddingBottom) || 0;
  const h = parseFloat(cs.height) || Math.max(0, window.innerHeight - t - b);
  const p = parseFloat(cs.width) || 0;
  frameCache = { t, b, h, vh: t + h + b, p };
  return frameCache;
}
/** Forget the measured frame (the scripts call it on resize; safe-area insets may change too). */
export function resetSceneFrame() { frameCache = null; }

/** Document-relative top of an element. */
export function docTop(el: Element) {
  return el.getBoundingClientRect().top + window.scrollY;
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
