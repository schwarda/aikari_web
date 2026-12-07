/*!
 * petals.js — web port of Mujo's SakuraPetalField.swift (SwiftUI).
 * Dependency-free. Renders falling sakura petals on a <canvas> inside a container.
 *
 *   const field = createPetalField(el, { startsFilled: true, wind: 0, imagePath: 'petals/', sizeScale: 1 });
 *   field.setWind(0..1); field.setEmitting(bool); field.pause(); field.resume(); field.destroy();
 *
 * Works as a classic <script> (window.createPetalField) or ES module import (also exported).
 */
(function (root) {
  'use strict';

  // ---- Configuration (mirrors Swift `Configuration`) ----
  var PETAL_COUNT = 22;
  var BASE_SPEED = 1.0;
  var MAX_WIND_BOOST = 4.5;
  var MIN_SIZE = 18;
  var MAX_SIZE = 32;
  var INITIAL_ARRIVAL_SPREAD = 5.0;
  var MAX_FRAME_DELTA = 0.1; // SimulationClock clamp
  var ASSET_COUNT = 11;

  // Default image folder: `petals/` next to this script.
  var DEFAULT_PATH = 'petals/';
  try {
    var cs = document.currentScript;
    if (cs && cs.src) DEFAULT_PATH = new URL('petals/', cs.src).href;
  } catch (e) {}

  function random(index, salt) {
    var v = Math.sin(index * 97 + salt * 53) * 43758.5453;
    return v - Math.floor(v);
  }

  // Deterministic petal table, identical to Swift init.
  var PETALS = [];
  for (var i = 0; i < PETAL_COUNT; i++) {
    PETALS.push({
      asset: (i % ASSET_COUNT) + 1,
      phase: random(i, 1),
      startingHeight: random(i, 2),
      fallingDistance: random(i, 3),
      cycleDuration: 11 + random(i, 4) * 9,
      sizeFactor: random(i, 5),
      swayPhase: random(i, 6) * Math.PI * 2,
      swayAmount: 10 + random(i, 7) * 24,
      rotations: 0.7 + random(i, 8) * 1.8
    });
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function createPetalField(container, options) {
    options = options || {};
    var startsFilled = options.startsFilled !== false;
    var wind = clamp01(Number(options.wind) || 0);
    var sizeScale = options.sizeScale > 0 ? options.sizeScale : 1;
    var base = options.imagePath || DEFAULT_PATH;
    if (base.charAt(base.length - 1) !== '/') base += '/';

    // ---- DOM ----
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:block;';
    container.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    // ---- Images ----
    var images = [];
    var loaded = 0;
    for (var n = 1; n <= ASSET_COUNT; n++) {
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () { loaded++; if (!running) paint(); };
      img.src = base + 'petal_' + n + '.png';
      images[n] = img;
    }

    // ---- Flow state (mirrors SakuraPetalFlowState) ----
    var time = 0;            // simulation time (clock.time)
    var prevStamp = null;    // previous frame timestamp (ms)
    var isEmitting = null;
    var streams = [];
    var nextStreamID = 0;

    function reconcile(emits, at, filled) {
      if (isEmitting === null) {
        isEmitting = emits;
        if (emits) streams = [{ id: nextStreamID++, startTime: filled ? null : at, stopTime: null }];
        return;
      }
      if (isEmitting === emits) return;
      isEmitting = emits;
      streams = streams.filter(function (s) { return s.stopTime === null || at - s.stopTime < 20; });
      if (emits) {
        streams.push({ id: nextStreamID++, startTime: at, stopTime: null });
      } else {
        streams.forEach(function (s) { if (s.stopTime === null) s.stopTime = at; });
      }
    }
    reconcile(options.emitting !== false, time, startsFilled);

    // ---- Size / DPR ----
    var width = 0, height = 0, dpr = 1;
    function resize() {
      var r = container.getBoundingClientRect();
      width = r.width; height = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      var w = Math.max(1, Math.round(width * dpr)), h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      if (!running) paint();
    }

    // ---- Rendering (mirrors petalView) ----
    // Draws one petal; returns false once the petal will never be drawn again
    // (its stream has stopped and its last cycle is over).
    function drawPetal(p, stream, t) {
      var startsWithPetals = startsFilled && stream.startTime === null;
      var t0 = stream.startTime === null ? 0 : stream.startTime;
      var elapsed = t - t0;
      var entryDelay = startsWithPetals ? 0 : p.phase * INITIAL_ARRIVAL_SPREAD;
      var raw = startsWithPetals ? elapsed / p.cycleDuration + p.phase
                                 : (elapsed - entryDelay) / p.cycleDuration;
      if (stream.stopTime !== null) {
        var stopElapsed = stream.stopTime - t0;
        var stopProgress = startsWithPetals ? stopElapsed / p.cycleDuration + p.phase
                                            : (stopElapsed - entryDelay) / p.cycleDuration;
        if (!(stopProgress >= 0 && Math.floor(raw) === Math.floor(stopProgress))) return false;
      }
      if (raw < 0) return true; // hasEntered == false
      var progress = raw - Math.floor(raw);

      var size = (MIN_SIZE + (MAX_SIZE - MIN_SIZE) * p.sizeFactor) * sizeScale;
      var x = width + size - progress * (width + size * 2);
      var startArea = startsWithPetals ? height * 0.62 : height * 0.50;
      var startY = -size + p.startingHeight * startArea;
      var fall = height * (0.28 + p.fallingDistance * 0.30);
      var sway = Math.sin(progress * Math.PI * 4 + p.swayPhase) * p.swayAmount;
      var y = startY + progress * fall + sway;
      var edgeFade = Math.min(1, Math.min(progress / 0.08, (1 - progress) / 0.08));
      var alpha = edgeFade * 0.82;
      if (alpha <= 0.003) return true;
      // cull fully off-canvas petals
      if (x < -size || x > width + size || y < -size * 1.5 || y > height + size * 1.5) return true;

      var img = images[p.asset];
      if (!img.complete || !img.naturalWidth) return true;
      var iw = img.naturalWidth, ih = img.naturalHeight;
      var k = size / Math.max(iw, ih); // scaledToFit inside size×size
      var dw = iw * k, dh = ih * k;
      var deg = progress * 360 * p.rotations + p.swayPhase * 30;

      ctx.globalAlpha = alpha;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(x, y);
      ctx.rotate(deg * Math.PI / 180);
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      return true;
    }

    // Returns true while any petal still has frames to show.
    function render(t) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      for (var s = 0; s < streams.length; s++)
        for (var i = 0; i < PETALS.length; i++) if (drawPetal(PETALS[i], streams[s], t)) alive = true;
      ctx.globalAlpha = 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      return alive;
    }

    // Repaint while the loop is not running: the current state, or the static
    // filled frame under reduced motion.
    function paint() {
      if (!ctx || destroyed) return;
      if (reduced) renderStill(); else render(time);
    }

    // Reduced motion: one static frame, as if the field were already filled.
    function renderStill() {
      if (!ctx || destroyed) return;
      var saved = { sf: startsFilled, st: streams };
      startsFilled = true;
      streams = [{ id: -1, startTime: null, stopTime: null }];
      render(0);
      startsFilled = saved.sf; streams = saved.st;
    }

    // ---- Loop ----
    var rafId = 0, running = false, destroyed = false;
    var userPaused = false, inView = true, tabVisible = !document.hidden;
    // `empty`: emitting has stopped and every petal has left — nothing moves,
    // so the loop sleeps until setEmitting(true).
    var empty = false;
    var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var reduced = !!(reduceMQ && reduceMQ.matches);

    function frame(stamp) {
      rafId = 0;
      if (!running) return;
      if (prevStamp !== null) {
        var dt = Math.min(MAX_FRAME_DELTA, Math.max(0, (stamp - prevStamp) / 1000));
        time += dt * (BASE_SPEED + wind * MAX_WIND_BOOST);
      }
      prevStamp = stamp;
      // prune long-finished streams
      if (streams.length > 1) streams = streams.filter(function (s) { return s.stopTime === null || time - s.stopTime < 20; });
      if (!render(time) && !isEmitting) { empty = true; update(); return; }
      rafId = requestAnimationFrame(frame);
    }

    function update() {
      var should = !destroyed && !userPaused && !empty && inView && tabVisible && !reduced;
      if (should && !running) {
        running = true; prevStamp = null;
        rafId = requestAnimationFrame(frame);
      } else if (!should && running) {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0; prevStamp = null;
      }
      if (!running && reduced && !destroyed) renderStill();
    }

    // ---- Observers / listeners ----
    var io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        inView = entries[entries.length - 1].isIntersecting; update();
      });
      io.observe(container);
    }
    var ro = null;
    if ('ResizeObserver' in window) { ro = new ResizeObserver(resize); ro.observe(container); }
    else window.addEventListener('resize', resize);
    function onVis() { tabVisible = !document.hidden; update(); }
    document.addEventListener('visibilitychange', onVis);
    function onReduce(e) { reduced = e.matches; update(); }
    if (reduceMQ) {
      if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onReduce);
      else if (reduceMQ.addListener) reduceMQ.addListener(onReduce);
    }

    resize();
    update();

    return {
      setWind: function (v) { wind = clamp01(Number(v) || 0); },
      setEmitting: function (b) { reconcile(!!b, time, false); if (b && empty) { empty = false; update(); } },
      isEmpty: function () { return empty; },
      pause: function () { userPaused = true; update(); },
      resume: function () { userPaused = false; update(); },
      getTime: function () { return time; },
      destroy: function () {
        destroyed = true; update();
        if (io) io.disconnect();
        if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVis);
        if (reduceMQ) {
          if (reduceMQ.removeEventListener) reduceMQ.removeEventListener('change', onReduce);
          else if (reduceMQ.removeListener) reduceMQ.removeListener(onReduce);
        }
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };
  }

  root.createPetalField = createPetalField;
  if (typeof module !== 'undefined' && module.exports) module.exports = { createPetalField: createPetalField };
})(typeof window !== 'undefined' ? window : this);
