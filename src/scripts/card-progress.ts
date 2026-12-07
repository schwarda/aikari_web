/**
 * Progress bars of full-screen cards (src/components/CardProgress.astro).
 *
 * Progress is 0 when the card's top sits at the top edge of the scene area
 * (its first stop in reels.ts, the section above peeking) and 1 when its
 * bottom sits at the bottom edge of the scene area (its end stop, the next
 * section peeking). The bar is shown only between those two positions,
 * i.e. while the card covers the screen; during the snap into or out of the
 * card it fades. Works the same without the reels controller (reduced
 * motion: native scrolling).
 */
import { onFrame, sceneFrame, clamp01 } from './scene';

const EDGE = 2;
let installed = false;

export function installCardProgress() {
  if (installed) return;
  installed = true;
  const bars = Array.from(document.querySelectorAll<HTMLElement>('[data-card-progress]')).map((el) => ({
    el,
    host: (el.closest<HTMLElement>('[data-card-host]') || el.parentElement)!,
    on: false,
    p: -1,
  }));
  if (!bars.length) return;
  onFrame(() => {
    const f = sceneFrame();
    for (const b of bars) {
      const r = b.host.getBoundingClientRect();
      const run = r.height - f.h;                  // how far the card scrolls
      const on = run > EDGE && r.top <= f.t + EDGE && r.bottom >= f.t + f.h - EDGE;
      if (on !== b.on) { b.on = on; b.el.classList.toggle('is-on', on); }
      if (!on) continue;
      const p = Math.round(clamp01((f.t - r.top) / run) * 1000) / 1000;
      if (p !== b.p) { b.p = p; b.el.style.setProperty('--cp', String(p)); }
    }
  });
}
