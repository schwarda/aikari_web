/**
 * Reels-like scene scrolling.
 *
 * One gesture (wheel flick, swipe, arrow / PageUp / PageDown / Space key)
 * moves the page to the next or previous scene. Every element marked with
 * [data-stop] is a scene. A scene taller than the viewport (the Mujo card,
 * or Studio on small phones) becomes a "free zone": inside it the page
 * scrolls normally (smoothed), and only at its edge does the next gesture
 * snap to the neighbouring scene.
 *
 * One gesture never moves more than one scene. A trackpad flick keeps
 * sending decaying "momentum" wheel events for a second or more, so input is
 * grouped into gestures: a gesture ends only after GESTURE_GAP ms without
 * wheel events (or when the deltas have died down and clearly rise again,
 * i.e. a new flick interrupting the inertia). A gesture that started a scene
 * change — or that arrived while one was animating — is swallowed until it
 * ends. A gesture that scrolled inside a free zone never changes the scene,
 * even when its inertia runs into the zone's edge; the next gesture does.
 * Touch works the same way: one swipe = at most one scene, and a swipe only
 * leaves a free zone if it started at the zone's edge.
 *
 * With prefers-reduced-motion the controller is not installed at all and
 * the page scrolls natively.
 */
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { reducedMotion, docTop } from './scene';

gsap.registerPlugin(ScrollToPlugin);

interface Stop { y: number; el: HTMLElement; name: string; end?: boolean }
interface Zone { a: number; b: number }

export interface Reels {
  goTo(index: number): void;
  step(dir: 1 | -1): void;
  stops(): Stop[];
  current(): number;
  onChange(fn: (index: number, stops: Stop[]) => void): void;
}

const GESTURE_GAP = 200;      // ms of silence that ends a wheel gesture
const SNAP_DURATION = 0.95;   // s
const EDGE = 2;               // px tolerance

export function installReels(): Reels | null {
  if (reducedMotion()) return null;
  document.documentElement.classList.add('reels');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  let stops: Stop[] = [];
  let zones: Zone[] = [];
  let snapping = false;
  let tween: gsap.core.Tween | null = null;
  let freeTarget: number | null = null;
  const changeFns: ((i: number, s: Stop[]) => void)[] = [];
  let lastIndex = -1;

  const vh = () => window.innerHeight;
  const maxY = () => document.documentElement.scrollHeight - vh();

  function measure() {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-stop]'));
    stops = [];
    zones = [];
    for (const el of els) {
      const top = Math.round(docTop(el));
      const name = el.dataset.stop || '';
      stops.push({ y: Math.min(top, maxY()), el, name });
      const bottom = Math.min(top + el.offsetHeight - vh(), maxY());
      if (bottom > top + EDGE) {
        zones.push({ a: top, b: bottom });
        stops.push({ y: bottom, el, name: name + '-end', end: true });
      }
    }
    stops.sort((p, q) => p.y - q.y);
  }

  function nearest(y = window.scrollY) {
    let best = 0, d = Infinity;
    stops.forEach((s, i) => { const dd = Math.abs(s.y - y); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  function emit() {
    const i = nearest();
    if (i !== lastIndex) { lastIndex = i; changeFns.forEach((fn) => fn(i, stops)); }
  }

  function scrollTo(y: number, duration: number, ease: string, done?: () => void) {
    tween?.kill();
    tween = gsap.to(window, {
      scrollTo: { y, autoKill: false },
      duration,
      ease,
      overwrite: true,
      onComplete: () => { tween = null; done?.(); },
    });
  }

  function goTo(index: number) {
    measure();
    const s = stops[Math.max(0, Math.min(stops.length - 1, index))];
    if (!s) return;
    snapping = true;
    freeTarget = null;
    scrollTo(s.y, SNAP_DURATION, 'power3.inOut', () => { snapping = false; emit(); });
  }

  /** Zone that still has room in `dir` from position y, if y is inside one. */
  function zoneWithRoom(y: number, dir: number): Zone | null {
    for (const z of zones) {
      if (y < z.a - EDGE || y > z.b + EDGE) continue;
      if (dir > 0 && y < z.b - EDGE) return z;
      if (dir < 0 && y > z.a + EDGE) return z;
    }
    return null;
  }

  function step(dir: 1 | -1) {
    measure();
    const y = window.scrollY;
    let target = -1;
    if (dir > 0) target = stops.findIndex((s) => s.y > y + EDGE);
    else for (let i = stops.length - 1; i >= 0; i--) if (stops[i].y < y - EDGE) { target = i; break; }
    if (target >= 0) goTo(target);
  }

  /** Smoothed scrolling inside a free zone. Returns true if it consumed the input. */
  function freeScroll(delta: number, smooth = true): boolean {
    const base = freeTarget ?? window.scrollY;
    const z = zoneWithRoom(base, Math.sign(delta));
    if (!z) return false;
    freeTarget = Math.max(z.a, Math.min(z.b, base + delta));
    if (smooth) scrollTo(freeTarget, 0.55, 'power2.out', () => { freeTarget = null; emit(); });
    else { tween?.kill(); tween = null; window.scrollTo(0, freeTarget); freeTarget = null; }
    return true;
  }

  /* ------------------------------ wheel ------------------------------ */
  // What the current wheel gesture has done so far:
  //   idle    – nothing yet, it may still change the scene;
  //   free    – it scrolled inside a free zone, so it never changes the scene;
  //   blocked – it changed the scene or arrived during a change: swallowed.
  type GestureMode = 'idle' | 'free' | 'blocked';
  let mode: GestureMode = 'idle';
  let lastWheelT = -Infinity, peak = 0, trough = Infinity;
  function onWheel(e: WheelEvent) {
    if (e.ctrlKey) return;                         // pinch-zoom on trackpads
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16; else if (e.deltaMode === 2) dy *= vh();
    if (Math.abs(dy) < Math.abs(e.deltaX)) return;  // horizontal gesture, leave it
    e.preventDefault();
    const now = e.timeStamp || performance.now();
    const abs = Math.abs(dy);
    let fresh = now - lastWheelT > GESTURE_GAP;
    // Inertia that has died down (trough) and then clearly rises again is a new flick.
    if (!fresh && peak >= 12 && trough <= 4 && abs >= 30 && abs >= trough * 8) fresh = true;
    lastWheelT = now;
    if (fresh) { mode = 'idle'; peak = abs; trough = abs; }
    else if (abs > peak) { peak = abs; trough = abs; }
    else trough = Math.min(trough, abs);

    if (snapping) { mode = 'blocked'; return; }
    if (mode === 'blocked' || abs < 1) return;
    if (freeScroll(dy)) { mode = 'free'; return; }
    if (mode === 'free') return;                   // inertia reached the zone edge: wait for a new gesture
    mode = 'blocked';
    step(dy > 0 ? 1 : -1);
  }

  /* ------------------------------ keys ------------------------------- */
  function onKey(e: KeyboardEvent) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    let dir: 0 | 1 | -1 = 0, amount = 0;
    switch (e.key) {
      case 'ArrowDown': dir = 1; amount = 140; break;
      case 'ArrowUp': dir = -1; amount = 140; break;
      case 'PageDown': dir = 1; amount = vh() * 0.85; break;
      case 'PageUp': dir = -1; amount = vh() * 0.85; break;
      case ' ': case 'Spacebar': dir = e.shiftKey ? -1 : 1; amount = vh() * 0.85; break;
      case 'Home': e.preventDefault(); goTo(0); return;
      case 'End': e.preventDefault(); goTo(stops.length - 1); return;
      default: return;
    }
    e.preventDefault();
    if (snapping) return;
    if (freeScroll(dir * amount)) return;
    if (e.repeat) return;
    step(dir);
  }

  /* ------------------------------ touch ------------------------------ */
  let tracking = false, startY = 0, lastY = 0, overflow = 0, freeMode = false;
  let touchBlocked = false, edgeTop = false, edgeBottom = false;
  let samples: { t: number; y: number }[] = [];
  function onTouchStart(e: TouchEvent) {
    if (e.touches.length !== 1) { tracking = false; return; }
    tracking = true;
    startY = lastY = e.touches[0].clientY;
    overflow = 0;
    samples = [{ t: performance.now(), y: startY }];
    touchBlocked = snapping;                       // a swipe that starts during a scene change is ignored
    measure();
    const y = window.scrollY;
    const z = zones.find((zz) => y >= zz.a - EDGE && y <= zz.b + EDGE);
    freeMode = !snapping && !!z;
    // A swipe may only leave a free zone if it starts at that zone's edge.
    edgeTop = !!z && y <= z.a + EDGE;
    edgeBottom = !!z && y >= z.b - EDGE;
    if (freeMode) { tween?.kill(); tween = null; freeTarget = null; }
  }
  function onTouchMove(e: TouchEvent) {
    if (!tracking || e.touches.length !== 1) return;
    e.preventDefault();
    const cy = e.touches[0].clientY;
    const dy = lastY - cy;
    lastY = cy;
    const now = performance.now();
    samples.push({ t: now, y: cy });
    while (samples.length > 2 && now - samples[0].t > 120) samples.shift();
    if (!freeMode || snapping) return;
    const y = window.scrollY;
    const z = zones.find((zz) => y >= zz.a - EDGE && y <= zz.b + EDGE);
    if (!z) return;
    const want = y + dy;
    const got = Math.max(z.a, Math.min(z.b, want));
    window.scrollTo(0, got);
    overflow = want === got ? 0 : overflow + (want - got);
  }
  function onTouchEnd() {
    if (!tracking) return;
    tracking = false;
    if (snapping || touchBlocked) return;
    const total = startY - lastY;                // > 0 means swipe up = go down
    const s0 = samples[0], s1 = samples[samples.length - 1];
    const v = s1 && s0 && s1.t > s0.t ? (s0.y - s1.y) / (s1.t - s0.t) : 0; // px/ms, > 0 = down
    if (freeMode) {
      if (overflow > 56 && edgeBottom) { step(1); return; }
      if (overflow < -56 && edgeTop) { step(-1); return; }
      if (Math.abs(v) > 0.05) {
        const y = window.scrollY;
        const z = zones.find((zz) => y >= zz.a - EDGE && y <= zz.b + EDGE);
        if (z) {
          const target = Math.max(z.a, Math.min(z.b, y + v * 420));
          scrollTo(target, 0.9, 'power3.out', emit);
        }
      }
      return;
    }
    if (Math.abs(total) > 36 || Math.abs(v) > 0.35) step(total > 0 ? 1 : -1);
  }

  /* ------------------------------ resize ----------------------------- */
  let resizeTimer = 0;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const before = stops[nearest()];
      const inZone = zones.some((z) => window.scrollY > z.a + EDGE && window.scrollY < z.b - EDGE);
      measure();
      if (snapping || inZone || !before) return;
      const i = stops.findIndex((s) => s.name === before.name);
      if (i >= 0) window.scrollTo(0, stops[i].y);
    }, 160);
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKey);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', () => { if (!snapping) emit(); }, { passive: true });
  window.addEventListener('load', () => measure());
  document.fonts?.ready.then(() => measure());

  measure();
  // Start on the closest scene (e.g. after a reload in the middle of the page).
  const startI = nearest();
  if (Math.abs(stops[startI]?.y - window.scrollY) > EDGE && !zones.some((z) => window.scrollY >= z.a && window.scrollY <= z.b)) {
    window.scrollTo(0, stops[startI].y);
  }
  emit();

  return {
    goTo,
    step,
    stops: () => stops,
    current: () => nearest(),
    onChange: (fn) => { changeFns.push(fn); fn(nearest(), stops); },
  };
}
