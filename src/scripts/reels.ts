/**
 * Reels-like scene scrolling.
 *
 * One gesture (wheel flick, swipe, arrow / PageUp / PageDown / Space key)
 * moves the page to the next or previous scene. Every element marked with
 * [data-stop] is a scene. A full-screen card ([data-stop-free], the Mujø
 * card), and any scene whose content needs more than two screens, is a
 * "free zone": inside it the page scrolls like an ordinary page, and only at
 * its edge does the next gesture snap to the neighbouring scene. Other
 * scenes that overflow get two stops (see below).
 *
 * Inside a free zone the input behaves like native scrolling:
 *   - trackpad (a pixel gesture that starts with a small or a non-round
 *     delta, incl. its momentum; or one that turns out to be a fast stream,
 *     see onWheel()): every delta is applied 1:1 at once, nothing is added;
 *   - mouse wheel (a gesture that starts with a big round delta, 100 / 120 px,
 *     or line / page deltas): each notch moves by its delta (a Firefox line
 *     is 100 / 3 px) with a short ease, like the browser's smooth scrolling;
 *   - keys: arrows by ARROW_STEP, PageUp / PageDown / Space by
 *     PAGE_FRACTION of the window, with a short ease.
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
 * Neighbours always peek in (README ch. 6). Positions follow the scene
 * frame of src/styles/global.css (sceneFrame(): bands t / b, content height
 * h), not window.innerHeight: a scene's stop puts its top at t, so the
 * previous section shows above it and the next one below its bottom
 * (t + h). A free zone starts there and ends with the scene's bottom at
 * t + h, the next section peeking.
 *
 * Whether a scene overflows is decided by its content, not its box: only
 * when the bottom of its last visible element (text, image, band …) lies
 * below the content area does it overflow. If just the bottom padding does,
 * the next gesture goes straight to the neighbouring scene. Every gesture
 * moves by a meaningful part of the screen, and a neighbour always peeks in
 * outside the safe areas, so an overflow of `over` px is handled like this:
 *   - over ≤ half the peek band (f.p / 2): one stop, shifted up by `over`
 *     so the content's bottom is on screen. The section above keeps at
 *     least half of its band (it used to lose all of it, and more: on a
 *     390×844 phone Studio's top and HUD slid under the status bar).
 *   - up to one content height: two stops, the scene's start and its end
 *     (`name-end`), so every part of it is seen at one of them. They are at
 *     least MIN_STEP of the content height apart: when the scene would end
 *     closer, its min-height is raised (blank space at its bottom) instead
 *     of letting one gesture move the page by a few dozen px. Only scenes
 *     marked [data-stop-stretch] (content at the top of the box: Studio).
 *   - more: a free zone (start + end stop, free scrolling in between).
 * A scene with [data-stop-free] (a card) skips the first two rules: any
 * overflow beyond EDGE makes it a free zone. It used to need more than one
 * content height too, so on a large window (2560×1440, or a zoomed-out
 * browser) the Mujø card got two stops and one notch jumped to its end.
 * Studio is fitted to its content area on phones (Studio.astro), so on
 * common screens it has a single stop.
 *
 * Free scrolling that would stop just short of the zone's edge it is heading
 * for goes all the way to the edge, so the next gesture changes the scene
 * instead of crawling the last few pixels: a wheel notch or key press within
 * half of its step (so one notch never moves more than 1.5 notches), a
 * trackpad gesture (once it has ended) or the glide after a swipe within
 * settleDist().
 *
 * Focus moving into another scene (Tab, or a script calling .focus()) brings
 * that scene in; focus set by a click or coming back with the window does
 * not move the page. On resize / rotation, or when the page height changes
 * (late images, fonts), the controller stays on the scene it was on before.
 * As a safety net, a page left between scenes (outside every stop and free
 * zone) by anything else — find in page, a scrollbar drag … — is aligned to
 * the nearest scene once scrolling has been idle for IDLE_MS.
 *
 * While the "not enough room" screen is shown (NoRoom.astro) the controller
 * is suspended (suspend() / resume(), driven by Home.astro): no input, no
 * re-measuring, and afterwards back to the same scene / card position.
 *
 * With prefers-reduced-motion the controller is not installed at all and
 * the page scrolls natively.
 */
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { reducedMotion, docTop, sceneFrame, resetSceneFrame } from './scene';

gsap.registerPlugin(ScrollToPlugin);

interface Stop { y: number; el: HTMLElement; name: string; end?: boolean }
interface Zone { a: number; b: number }

export interface Reels {
  goTo(index: number): void;
  step(dir: 1 | -1): void;
  stops(): Stop[];
  current(): number;
  onChange(fn: (index: number, stops: Stop[]) => void): void;
  /** Stop reacting (the "not enough room" screen hides the page): remembers
   *  the scene / position in the card, ignores all input and layout changes. */
  suspend(): void;
  /** Back from suspend(): re-measures and returns to the remembered place. */
  resume(): void;
}

const GESTURE_GAP = 200;      // ms of silence that ends a wheel gesture
const SNAP_DURATION = 0.95;   // s
const EDGE = 2;               // px tolerance
/** Shortest move between a scene's start and end stop, as a part of the content height. */
const MIN_STEP = 0.4;
/** A trackpad gesture / swipe glide that stops closer than this to the zone edge goes to the edge. */
const settleDist = (vh: number) => Math.max(48, vh * 0.08);
/** A wheel gesture whose first delta is at least this (px) and round (roundDelta())
 *  may be a mouse wheel; smaller or not round = trackpad. */
const NOTCH_MIN = 50;
/** Wheel events this close together (ms), three in a row, come from a trackpad's flick. */
const FAST_EVENT_MS = 25;
const LINE_PX = 100 / 3;      // px per line of a line-mode wheel delta (Firefox): 3 lines = 100 px
const ARROW_STEP = 48;        // px per arrow key inside a free zone (browsers: 40 … 57)
const PAGE_FRACTION = 0.875;  // PageUp / PageDown / Space inside a free zone (as Chrome)
const WHEEL_EASE_S = 0.28;    // s, ease of one wheel notch
const KEY_EASE_S = 0.3;       // s, ease of one key step
const POINTER_FOCUS_MS = 800; // focusin this soon after a pointer press counts as set by a click
const RETURN_FOCUS_MS = 300;  // focusin this soon after the window came back is focus restoration
const IDLE_MS = 200;          // scroll idle time before a page left between scenes is aligned

/** A mouse wheel notch moves by a round number of px: a multiple of 100
 *  (Chrome, Edge, Safari) or 120 (some drivers / Safari). Trackpad deltas
 *  (incl. their momentum) are arbitrary: 57, 83.5, 96 … */
function roundDelta(abs: number): boolean {
  return [100, 120].some((u) => { const r = abs % u; return Math.min(r, u - r) <= 0.5; });
}

/** Document-relative bottom of the scene's last visible content: elements
 *  without child elements (or with text of their own) that have a box.
 *  Padding of containers does not count; display:none / sr-only do not either. */
function contentBottom(el: HTMLElement): number {
  let max = -Infinity;
  for (const c of el.querySelectorAll('*')) {
    if (c.childElementCount) {
      let text = false;
      for (const n of c.childNodes) if (n.nodeType === 3 && n.textContent!.trim()) { text = true; break; }
      if (!text) continue;
    }
    const r = c.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (r.bottom > max) max = r.bottom;
  }
  return max + window.scrollY;
}

export function installReels(): Reels | null {
  if (reducedMotion()) return null;
  document.documentElement.classList.add('reels');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  let stops: Stop[] = [];
  let zones: Zone[] = [];
  let snapping = false;
  let tween: gsap.core.Tween | null = null;
  let freeTarget: number | null = null;
  let suspended = false;                           // the "not enough room" screen is shown (suspend())
  const changeFns: ((i: number, s: Stop[]) => void)[] = [];
  let lastIndex = -1;

  const vh = () => window.innerHeight;
  const maxY = () => document.documentElement.scrollHeight - vh();

  function measure() {
    resetSceneFrame();
    const f = sceneFrame();
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-stop]'));
    const clampY = (y: number) => Math.max(0, Math.min(Math.round(y), maxY()));
    stops = [];
    zones = [];
    for (const el of els) {
      const top = Math.round(docTop(el));
      const name = el.dataset.stop || '';
      const start = clampY(top - f.t);
      // Overflow of the content area (t … t + h on the screen) by the content.
      // Only padding below it: nothing to show, one stop.
      const cb = contentBottom(el);
      const over = Math.min(cb, top + el.offsetHeight) - (top + f.h);
      // The scene's natural height. A scene this controller made taller
      // (below) is measured from its content, so the min-height is changed
      // only when the decision changes (toggling it could clamp the scroll).
      const stretched = el.dataset.reelsStretch !== undefined;
      const natH = stretched
        ? Math.max(f.h, cb - top + parseFloat(getComputedStyle(el).paddingBottom))
        : el.offsetHeight;
      let end = clampY(top + natH - f.h - f.t);
      // Start and end closer than MIN_STEP: the scene is made taller (blank
      // space at its bottom, the content does not move), so the gesture
      // between them still moves the page by a good part of the screen.
      const minStep = Math.round(MIN_STEP * f.h);
      // Only scenes that opt in ([data-stop-stretch]): their content must sit
      // at the top of the box (Studio), not be anchored to its bottom (Footer).
      const stretch = el.hasAttribute('data-stop-stretch') && over > f.p / 2 && end - start > EDGE && end - start < minStep;
      if (stretch) {
        // An end clamped to the page bottom (last scene): add what that ate.
        // A height found for the same frame is kept (no toggling).
        const key = String(Math.round(f.h));
        let want = el.dataset.reelsStretch === key ? parseFloat(el.style.minHeight) : Math.round(f.h) + minStep;
        for (let k = 0; k < 2; k++) {
          if (el.style.minHeight !== `${want}px`) el.style.minHeight = `${want}px`;
          el.dataset.reelsStretch = key;
          end = clampY(top + el.offsetHeight - f.h - f.t);
          if (end - start >= minStep - EDGE) break;
          want += minStep - (end - start);
        }
      } else if (stretched) {
        el.style.minHeight = '';
        delete el.dataset.reelsStretch;
      }
      // A card ([data-stop-free]) is a free zone whenever it overflows at all.
      const free = el.hasAttribute('data-stop-free');
      if (over <= EDGE || end - start <= EDGE) { stops.push({ y: start, el, name }); continue; }
      if (!free && over <= f.p / 2) { stops.push({ y: clampY(top - f.t + over), el, name }); continue; }
      stops.push({ y: start, el, name });
      if (free || end - start > f.h + EDGE) zones.push({ a: start, b: end });
      stops.push({ y: end, el, name: name + '-end', end: true });
    }
    stops.sort((p, q) => p.y - q.y);
  }

  function nearest(y = window.scrollY) {
    let best = 0, d = Infinity;
    stops.forEach((s, i) => { const dd = Math.abs(s.y - y); if (dd < d) { d = dd; best = i; } });
    return best;
  }

  function emit() {
    if (suspended) return;
    const i = nearest();
    if (i !== lastIndex) { lastIndex = i; changeFns.forEach((fn) => fn(i, stops)); }
    record();
  }

  // Where the page is, in layout-independent terms (scene name, or position
  // inside a free zone), so it can be restored after the layout changes.
  // Frozen while a resize is settling: the browser may clamp scrollY first.
  type Place = { name: string; frac?: number; off?: number };
  let place: Place | null = null;
  let settling = false;
  function record() {
    if (settling || !stops.length) return;
    const y = window.scrollY;
    const i = nearest(y);
    const z = zones.find((zz) => y > zz.a + EDGE && y < zz.b - EDGE);
    if (z) {
      const s = stops.find((ss) => ss.y === z.a && !ss.end);
      if (s) { place = { name: s.name, frac: (y - z.a) / (z.b - z.a), off: y - z.a }; return; }
    }
    place = { name: stops[i].name };
  }
  /** Scroll position for a recorded place in the current layout. Inside a
   *  free zone: same fraction after a viewport change (text reflows), same
   *  offset after a content-height change (`keepOffset`). */
  function placeY(p: Place, keepOffset = false): number | null {
    let s = stops.find((ss) => ss.name === p.name);
    if (!s && p.name.endsWith('-end')) s = stops.find((ss) => ss.name === p.name.slice(0, -4));
    if (!s) return null;
    if (p.frac !== undefined) {
      const z = zones.find((zz) => zz.a === s!.y);
      if (z) return Math.round(keepOffset && p.off !== undefined
        ? Math.min(z.b, z.a + p.off)
        : z.a + p.frac * (z.b - z.a));
    }
    return s.y;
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

  let snapName = '';
  let relayoutDuringSnap = false;
  function goTo(index: number) {
    if (suspended) return;
    measure();
    const s = stops[Math.max(0, Math.min(stops.length - 1, index))];
    if (!s) return;
    snapping = true;
    snapName = s.name;
    relayoutDuringSnap = false;
    freeTarget = null;
    scrollTo(s.y, SNAP_DURATION, 'power3.inOut', () => {
      if (relayoutDuringSnap) {
        // The layout changed under the snap (rotation, resize): finish on the
        // scene the snap was heading for, measured in the new layout.
        relayoutDuringSnap = false;
        measure();
        const y = placeY({ name: snapName });
        if (y !== null && Math.abs(y - window.scrollY) > EDGE) {
          scrollTo(y, 0.45, 'power2.out', () => { snapping = false; place = { name: snapName }; emit(); });
          return;
        }
      }
      snapping = false;
      // Recorded explicitly: record() is frozen while a resize is settling.
      place = { name: snapName };
      emit();
    });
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
    if (suspended) return;
    measure();
    // From where a running wheel notch / key glide is heading, not from
    // where it is now: a second press while the first one glides to the
    // card's edge would otherwise snap to that same edge (card-end) and a
    // third press was needed to leave the card.
    const y = freeTarget ?? window.scrollY;
    let target = -1;
    if (dir > 0) target = stops.findIndex((s) => s.y > y + EDGE);
    else for (let i = stops.length - 1; i >= 0; i--) if (stops[i].y < y - EDGE) { target = i; break; }
    if (target >= 0) goTo(target);
  }

  /** Position y moving in `dir` inside zone z, pulled to the edge it heads for
   *  when closer to it than `dist` (default settleDist()). */
  function settle(z: Zone, y: number, dir: number, dist = settleDist(vh())): number {
    y = Math.max(z.a, Math.min(z.b, y));
    if (dir > 0 && z.b - y < dist) return z.b;
    if (dir < 0 && y - z.a < dist) return z.a;
    return y;
  }

  let directY: number | null = null;               // unrounded position of 1:1 scrolling (sub-pixel deltas add up)
  /** Scrolling inside a free zone. Returns true if it consumed the input.
   *  `ease` > 0: a discrete step (wheel notch, key) eased over `ease` s, added
   *  to the step still running and pulled to the edge within half a step.
   *  `ease` = 0: applied 1:1 at once (trackpad), clamped to the zone; a
   *  notch glide still running (a gesture just recognised as a trackpad)
   *  is finished at once, so no delta is lost. */
  function freeScroll(delta: number, ease: number): boolean {
    const sy = window.scrollY;
    const base = ease > 0 || freeTarget !== null
      ? (freeTarget ?? sy)
      : (directY !== null && Math.abs(directY - sy) < 1.5 ? directY : sy);
    const z = zoneWithRoom(base, Math.sign(delta));
    if (!z) return false;
    if (ease > 0) {
      freeTarget = settle(z, base + delta, Math.sign(delta), 0.5 * Math.abs(delta));
      scrollTo(freeTarget, ease, 'power2.out', () => { freeTarget = null; emit(); });
    } else {
      tween?.kill(); tween = null; freeTarget = null;
      directY = Math.max(z.a, Math.min(z.b, base + delta));
      window.scrollTo(0, directY);
    }
    return true;
  }

  /** After a trackpad gesture inside a zone has ended: stopped just short of
   *  the edge it was heading for → glide to the edge (see settleDist()). */
  function settleAfterGesture(dir: number) {
    if (suspended || snapping || tween || tracking || settling) return;
    const y = window.scrollY;
    const z = zones.find((zz) => y >= zz.a - EDGE && y <= zz.b + EDGE);
    if (!z) return;
    const target = settle(z, y, dir);
    if (Math.abs(target - y) > EDGE) scrollTo(target, 0.35, 'power2.out', emit);
  }

  /* ------------------------------ wheel ------------------------------ */
  // What the current wheel gesture has done so far:
  //   idle    – nothing yet, it may still change the scene;
  //   free    – it scrolled inside a free zone, so it never changes the scene;
  //   blocked – it changed the scene or arrived during a change: swallowed.
  type GestureMode = 'idle' | 'free' | 'blocked';
  let mode: GestureMode = 'idle';
  let lastWheelT = -Infinity, peak = 0, trough = Infinity;
  let notchy = false;                              // this gesture is a mouse wheel (eased notches), not a trackpad
  let fastRun = 0;                                 // wheel events in a row less than FAST_EVENT_MS apart
  let wheelSettleTimer = 0;
  function onWheel(e: WheelEvent) {
    if (e.ctrlKey || suspended) return;            // pinch-zoom on trackpads; "not enough room" screen
    const unit = e.deltaMode === 1 ? LINE_PX : e.deltaMode === 2 ? vh() * PAGE_FRACTION : 1;
    const dy = e.deltaY * unit;
    if (Math.abs(dy) < Math.abs(e.deltaX * unit)) return;  // horizontal gesture, leave it
    e.preventDefault();
    const now = e.timeStamp || performance.now();
    const abs = Math.abs(dy);
    let fresh = now - lastWheelT > GESTURE_GAP;
    // Inertia that has died down (trough) and then clearly rises again is a new flick.
    if (!fresh && peak >= 12 && trough <= 4 && abs >= 30 && abs >= trough * 8) fresh = true;
    fastRun = !fresh && now - lastWheelT < FAST_EVENT_MS ? fastRun + 1 : 0;
    lastWheelT = now;
    if (fresh) {
      mode = 'idle'; peak = abs; trough = abs;
      // Mouse wheel: line / page deltas (Firefox), or a big round pixel delta.
      // A fast trackpad flick also starts big (≥ 50 px), but not round.
      notchy = e.deltaMode !== 0 || (abs >= NOTCH_MIN && roundDelta(abs));
    }
    else {
      if (abs > peak) { peak = abs; trough = abs; }
      else trough = Math.min(trough, abs);
      // A pixel gesture taken for a wheel turns out to be a trackpad flick
      // (its first delta just happened to be round): a delta that is not
      // round, or three events in a row less than FAST_EVENT_MS apart (the
      // trackpad's ~60–120 Hz stream). From now on 1:1, like the trackpad.
      if (notchy && e.deltaMode === 0 && abs >= 1 && (!roundDelta(abs) || fastRun >= 2)) notchy = false;
    }

    if (snapping) { mode = 'blocked'; return; }
    if (mode === 'blocked') return;
    if (freeScroll(dy, notchy ? WHEEL_EASE_S : 0)) {
      mode = 'free';
      if (!notchy) {
        const dir = Math.sign(dy);
        clearTimeout(wheelSettleTimer);
        wheelSettleTimer = window.setTimeout(() => settleAfterGesture(dir), GESTURE_GAP + 20);
      }
      return;
    }
    if (mode === 'free') return;                   // inertia reached the zone edge: wait for a new gesture
    if (abs < 1) return;                           // sub-pixel jitter never changes the scene
    mode = 'blocked';
    step(dy > 0 ? 1 : -1);
  }

  /* ------------------------------ keys ------------------------------- */
  function onKey(e: KeyboardEvent) {
    if (suspended || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    // Space keeps its native meaning (press) on controls. On links it has
    // none besides scrolling the page, so there it moves one scene like elsewhere.
    if ((e.key === ' ' || e.key === 'Spacebar') && t && t.closest('button, [role="button"], summary, input, textarea, select, [contenteditable]')) return;
    let dir: 0 | 1 | -1 = 0, amount = 0;
    switch (e.key) {
      case 'ArrowDown': dir = 1; amount = ARROW_STEP; break;
      case 'ArrowUp': dir = -1; amount = ARROW_STEP; break;
      case 'PageDown': dir = 1; amount = vh() * PAGE_FRACTION; break;
      case 'PageUp': dir = -1; amount = vh() * PAGE_FRACTION; break;
      case ' ': case 'Spacebar': dir = e.shiftKey ? -1 : 1; amount = vh() * PAGE_FRACTION; break;
      case 'Home': e.preventDefault(); goTo(0); return;
      case 'End': e.preventDefault(); goTo(stops.length - 1); return;
      default: return;
    }
    e.preventDefault();
    if (snapping) return;
    if (freeScroll(dir * amount, KEY_EASE_S)) return;
    if (e.repeat) return;
    step(dir);
  }

  /* ------------------------------ touch ------------------------------ */
  let tracking = false, startY = 0, lastY = 0, overflow = 0, freeMode = false;
  let touchBlocked = false, edgeTop = false, edgeBottom = false;
  let samples: { t: number; y: number }[] = [];
  function onTouchStart(e: TouchEvent) {
    if (suspended || e.touches.length !== 1) { tracking = false; return; }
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
      // A swipe that started at the zone's edge and pushes past it leaves the zone
      // (same thresholds as a swipe between scenes).
      const pushed = (o: number) => o > 36 || (o > 6 && Math.abs(v) > 0.35);
      if (edgeBottom && pushed(overflow)) { step(1); return; }
      if (edgeTop && pushed(-overflow)) { step(-1); return; }
      const y = window.scrollY;
      const z = zones.find((zz) => y >= zz.a - EDGE && y <= zz.b + EDGE);
      if (z) {
        const fling = Math.abs(v) > 0.05;
        const dir = fling ? Math.sign(v) : Math.sign(total);
        // Glide on, and finish at the edge when the glide would stop just short of it.
        const target = settle(z, fling ? y + v * 420 : y, dir);
        if (Math.abs(target - y) > 0.5) scrollTo(target, fling ? 0.9 : 0.45, 'power3.out', emit);
      }
      return;
    }
    if (Math.abs(total) > 36 || Math.abs(v) > 0.35) step(total > 0 ? 1 : -1);
  }

  /* ------------------------------ focus ------------------------------ */
  // Focus moving into another scene (Tab, a script's .focus()) brings that
  // scene in. Elements outside every [data-stop] (the pinned Mujø
  // background) name their scenes in [data-stop-scope]; the nearest of them
  // is used. Focus set by a click (pointer press just before) or coming back
  // with the window (switching apps or tabs) must not move the page.
  let pointerDown = false, lastPointerT = -Infinity;
  let away = false, awayTimer = 0;
  function onPointer(e: Event) {
    pointerDown = e.type === 'pointerdown' || e.type === 'mousedown';
    lastPointerT = performance.now();
  }
  // A button released outside the window may never report pointerup: leaving resets it.
  function leave() { clearTimeout(awayTimer); away = true; pointerDown = false; }
  function back() { clearTimeout(awayTimer); awayTimer = window.setTimeout(() => { away = false; }, RETURN_FOCUS_MS); }
  function onWindowBlur(e: Event) { if (e.target === window) leave(); }
  function onWindowFocus(e: Event) { if (e.target === window) back(); }
  function onVisibility() { if (document.visibilityState === 'hidden') leave(); else back(); }
  function onFocusIn(e: FocusEvent) {
    if (away || pointerDown || performance.now() - lastPointerT < POINTER_FOCUS_MS) return;
    const t = e.target as HTMLElement | null;
    if (!t || t === document.body || !(t instanceof HTMLElement)) return;
    // Decide after the browser has scrolled the element into view (focus()
    // scrolls synchronously after the focus events), from where it really is.
    requestAnimationFrame(() => { if (document.activeElement === t) followFocus(t); });
  }
  function followFocus(t: HTMLElement) {
    if (suspended) return;
    measure();
    let candidates: number[] = [];
    const scope = t.closest<HTMLElement>('[data-stop-scope]');
    if (scope) {
      const names = (scope.dataset.stopScope || '').split(/\s+/);
      candidates = stops.map((s, i) => (names.includes(s.name) ? i : -1)).filter((i) => i >= 0);
    } else {
      // A zone's end stop is reached through the zone; a two-stop scene's end is a scene view too.
      candidates = stops.map((s, i) => ((!s.end || !zones.some((z) => z.b === s.y)) && s.el.contains(t) ? i : -1)).filter((i) => i >= 0);
    }
    if (!candidates.length) return;
    const y = window.scrollY;
    const target = snapping ? (stops.find((s) => s.name === snapName)?.y ?? y) : y;
    // Already showing one of the scenes (or inside its free zone)?
    for (const i of candidates) {
      const s = stops[i];
      const z = zones.find((zz) => zz.a === s.y);
      if (Math.abs(target - s.y) <= EDGE) return;
      if (z && target >= z.a - EDGE && target <= z.b + EDGE) {
        if (snapping) return;
        // Inside the zone: just make sure the element is on screen.
        const r = t.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= vh()) return;
        const want = Math.max(z.a, Math.min(z.b, y + r.top - vh() * 0.3));
        freeTarget = null;
        scrollTo(want, 0.55, 'power2.out', emit);
        return;
      }
    }
    let best = candidates[0];
    for (const i of candidates) if (Math.abs(stops[i].y - y) < Math.abs(stops[best].y - y)) best = i;
    // Entering a free zone: go to where the element is on screen, not to the zone's top.
    const zb = zones.find((zz) => zz.a === stops[best].y);
    if (zb && stops[best].el.contains(t)) {
      const want = Math.round(Math.max(zb.a, Math.min(zb.b, y + t.getBoundingClientRect().top - vh() * 0.3)));
      if (want - zb.a > EDGE) {
        freeTarget = null;
        scrollTo(want, SNAP_DURATION, 'power3.inOut', emit);
        return;
      }
    }
    goTo(best);
  }

  /* --------------------------- safety net ---------------------------- */
  // Once scrolling has been idle for IDLE_MS, a page that is neither on a
  // stop nor inside a free zone is aligned to the nearest scene. Never while
  // a snap / glide runs, a finger or the mouse button is down, or a resize
  // is settling (relayout() restores the scene then).
  let idleTimer = 0;
  function armIdle() { clearTimeout(idleTimer); idleTimer = window.setTimeout(onIdle, IDLE_MS); }
  function onIdle() {
    if (suspended) return;
    if (snapping || tween || tracking || pointerDown || settling || !stops.length) {
      if (!snapping && !tween) armIdle();          // still held / settling: check again later
      return;
    }
    const y = window.scrollY;
    if (stops.some((s) => Math.abs(s.y - y) <= EDGE)) return;
    if (zones.some((z) => y >= z.a - EDGE && y <= z.b + EDGE)) return;
    measure();
    if (stops.some((s) => Math.abs(s.y - y) <= EDGE) || zones.some((z) => y >= z.a - EDGE && y <= z.b + EDGE)) return;
    goTo(nearest(y));
  }

  /* ------------------------------ resize ----------------------------- */
  // Window resize / rotation and page-height changes (late images, fonts)
  // re-measure and keep the page on the scene it was on.
  let relayoutTimer = 0;
  function relayout() {
    if (suspended) return;                         // resume() re-measures and restores the place
    const viewportChanged = settling;
    settling = false;
    measure();
    if (snapping) { relayoutDuringSnap = true; return; }
    if (!place) { emit(); return; }
    // A free-zone glide aims at a position of the old layout: drop it.
    if (tween) { tween.kill(); tween = null; freeTarget = null; }
    const y = placeY(place, !viewportChanged);
    if (y !== null && Math.abs(y - window.scrollY) > EDGE) window.scrollTo(0, y);
    emit();
  }
  function onResize() {
    if (suspended) return;
    settling = true;                               // keep `place` from before the resize
    if (snapping) relayoutDuringSnap = true;
    clearTimeout(relayoutTimer);
    relayoutTimer = window.setTimeout(relayout, 160);
  }
  let lastBodyH = -1;
  const ro = typeof ResizeObserver === 'function'
    ? new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (h === lastBodyH) return;
      lastBodyH = h;
      clearTimeout(relayoutTimer);
      relayoutTimer = window.setTimeout(relayout, settling ? 160 : 60);
    })
    : null;
  ro?.observe(document.body);

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKey);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('focusin', onFocusIn);
  window.addEventListener('pointerdown', onPointer, true);
  window.addEventListener('pointerup', onPointer, true);
  window.addEventListener('pointercancel', onPointer, true);
  window.addEventListener('mousedown', onPointer, true);
  window.addEventListener('mouseup', onPointer, true);
  window.addEventListener('blur', onWindowBlur);
  window.addEventListener('focus', onWindowFocus);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('scroll', () => { if (!snapping && !settling) emit(); armIdle(); }, { passive: true });
  window.addEventListener('load', () => { if (!suspended) measure(); });
  document.fonts?.ready.then(() => { if (!suspended) measure(); });

  /* ------------------------- suspend / resume ------------------------ */
  // The "not enough room" screen (src/components/NoRoom.astro) hides the page
  // (display: none), so the document collapses to one screen and scrollY
  // drops to 0. Before that, the place is remembered in layout-independent
  // terms (scene name, or the fraction of the card read); meanwhile nothing
  // reacts (input, resize, idle alignment); afterwards the page goes back
  // to that place in the new layout (e.g. landscape → portrait).
  function suspend() {
    if (suspended) return;
    // `place` is kept up to date on every scroll (emit → record) and frozen
    // while a resize settles. It is not recorded here: suspend() runs in the
    // resize event that crossed the limit, when the browser has already
    // re-laid the page out for the new viewport and moved scrollY. Mid-snap:
    // the scene the snap was heading for.
    if (snapping) place = { name: snapName };
    tween?.kill(); tween = null; freeTarget = null; directY = null;
    snapping = false; relayoutDuringSnap = false; tracking = false;
    clearTimeout(relayoutTimer); clearTimeout(idleTimer); clearTimeout(wheelSettleTimer);
    suspended = true;
  }
  function resume() {
    if (!suspended) return;
    suspended = false;
    settling = false;
    mode = 'idle'; lastWheelT = -Infinity;
    measure();
    lastBodyH = document.documentElement.scrollHeight;
    const y = place ? placeY(place) : null;
    if (y !== null && Math.abs(y - window.scrollY) > EDGE) window.scrollTo(0, y);
    emit();
  }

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
    suspend,
    resume,
  };
}
