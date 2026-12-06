/*!
 * Aikari Zebra — animated footer mascot.
 * Dependency-free. Any element with [data-zebra] gets a walking, idling,
 * back-flopping zebra drawn in the linocut style of the Aikari Studio logo.
 *
 *   <link rel="stylesheet" href="zebra.css">
 *   <div data-zebra style="--zebra-size:120px; --zebra-color:#FF4E1B"></div>
 *   <script src="zebra.js" defer></script>
 *
 * Attributes:  data-zebra="static"   → always the still pose
 *              data-zebra-speed="0.8" → walk speed multiplier
 * JS API:      el.zebra.flop() · el.zebra.pause() · el.zebra.play()
 *              AikariZebra.init(root?) for content added later
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  RIG GEOMETRY  (viewBox units, zebra faces right, ground at y=192)  *
   * ------------------------------------------------------------------ */
  var VB = { x: 0, y: -6, w: 240, h: 200 };
  var GROUND = 192;
  var CENTER = { x: 112, y: 96 };          // root pivot (roll / pitch)
  var HIP_Y = 100, KNEE_Y = 146;
  var NECK = { x: 152, y: 82 };
  var EAR_N = { x: 186, y: 27 };
  var EAR_F = { x: 179, y: 31 };
  var TAIL = { x: 58, y: 84 };
  var TUFT = { x: 47, y: 114 };
  var EYE = { x: 199, y: 40, rx: 4.2, ry: 2.9 };

  // Diagonal pairs: near-front + far-hind together, far-front + near-hind together.
  var LEGS = [
    { k: 'hf', x: 68, hind: true, far: true, ph: 0.03 },
    { k: 'ff', x: 138, hind: false, far: true, ph: 0.5 },
    { k: 'hn', x: 80, hind: true, far: false, ph: 0.53 },
    { k: 'fn', x: 150, hind: false, far: false, ph: 0 }
  ];
  var REST = { hind: [0.12, -0.2], front: [0, 0] };

  var BODY =
    'M56,90 C54,76 64,68 80,68 C100,68 118,72 136,69 C150,66 162,68 168,80 ' +
    'C174,92 171,110 160,118 C148,126 128,124 112,126 C94,128 76,126 66,118 C58,112 57,100 56,90 Z';
  var BODY_SLITS = [
    [64, 84, 72, 113, 5.5, -3, 0.7, 1],
    [78, 71.5, 83, 119, 6.8, 3, 0.6, 1.1],
    [94, 71, 93, 123, 7.4, -3.5, 0.7, 1],
    [110, 73, 109, 123, 7, 3, 0.6, 1.1],
    [125, 71.5, 127, 121, 6.6, -3, 0.7, 1],
    [140, 70.5, 145, 117, 6, 2.5, 0.6, 1],
    [156, 74, 161, 106, 5, -2, 0.7, 1]
  ];

  var HEAD =
    'M150,76 C152,62 162,48 172,36 C178,28 184,22 192,22 C200,22 207,28 212,36 ' +
    'C218,46 224,56 226,64 C229,72 225,80 216,80 C208,80 204,74 198,70 ' +
    'C192,66 186,68 182,76 C178,87 174,96 167,105 C161,100 155,92 152,86 C150,82 150,79 150,76 Z';
  var HEAD_SLITS = [
    [157, 63, 176, 80, 5.8, 1.5, 0.7, 1],
    [166, 48, 181, 63, 5.2, 1, 0.7, 1],
    [211, 47, 203, 63, 4, -1, 0.8, 0.9]
  ];
  var NECK_CURVE = [[150, 76], [152, 62], [162, 48], [172, 36]];
  var MANE_LEN = [7, 9, 10.5, 10.5, 10, 9, 7.5];

  var EAR_N_PATH = 'M181,31 C176,21 176,10 182,1 C189,8 193,20 191,30 Z';
  var EAR_F_PATH = 'M174,34 C169,25 168,15 172,7 C179,13 184,23 184,32 Z';

  /* ------------------------------ helpers ----------------------------- */
  function r1(n) { return Math.round(n * 10) / 10; }
  function pt(x, y) { return r1(x) + ',' + r1(y); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function damp(cur, tgt, k, dt) { return tgt + (cur - tgt) * Math.exp(-k * dt); }
  function approach(cur, tgt, step) { return cur < tgt ? Math.min(tgt, cur + step) : Math.max(tgt, cur - step); }
  var TAU = Math.PI * 2, DEG = 180 / Math.PI;

  // Tapered limb with rounded ends and a slightly organic bulge.
  function capsule(x1, y1, x2, y2, w1, w2, bulge) {
    bulge = bulge || 0;
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    var nx = -dy / L, ny = dx / L, h1 = w1 / 2, h2 = w2 / 2;
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, hc = (h1 + h2) / 2 + 2 * bulge;
    return 'M' + pt(x1 + nx * h1, y1 + ny * h1) +
      ' Q' + pt(mx + nx * hc, my + ny * hc) + ' ' + pt(x2 + nx * h2, y2 + ny * h2) +
      ' A' + r1(h2) + ',' + r1(h2) + ' 0 0 0 ' + pt(x2 - nx * h2, y2 - ny * h2) +
      ' Q' + pt(mx - nx * hc, my - ny * hc) + ' ' + pt(x1 - nx * h1, y1 - ny * h1) +
      ' A' + r1(h1) + ',' + r1(h1) + ' 0 0 0 ' + pt(x1 + nx * h1, y1 + ny * h1) + ' Z';
  }

  // Hand-cut stripe: lens with blunt rounded ends, optionally bent / tapered.
  function slit(x1, y1, x2, y2, w, bend, ta, tb) {
    bend = bend || 0; ta = ta == null ? 1 : ta; tb = tb == null ? 1 : tb;
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    var nx = -dy / L, ny = dx / L, k = w / 1.5;
    function c(x, y, s) { return pt(x + nx * (s + bend), y + ny * (s + bend)); }
    return 'M' + pt(x1, y1) + ' C' + c(x1, y1, k * ta) + ' ' + c(x2, y2, k * tb) + ' ' + pt(x2, y2) +
      ' C' + c(x2, y2, -k * tb) + ' ' + c(x1, y1, -k * ta) + ' ' + pt(x1, y1) + ' Z';
  }
  function slits(list) { return list.map(function (s) { return slit.apply(null, s); }).join(' '); }

  function eyePath(closure) {
    var ry = EYE.ry * (1 - closure);
    if (ry < 0.45) return '';
    var x0 = EYE.x - EYE.rx, x1 = EYE.x + EYE.rx;
    return ' M' + pt(x0, EYE.y) + ' A' + EYE.rx + ',' + r1(ry) + ' 0 1 0 ' + pt(x1, EYE.y) +
      ' A' + EYE.rx + ',' + r1(ry) + ' 0 1 0 ' + pt(x0, EYE.y) + ' Z';
  }
  function headPath(closure) {
    return HEAD + ' ' + slits(HEAD_SLITS) + eyePath(closure || 0) + ' M219.6,69.5 a1.9,1.9 0 1 0 0.1,0 Z';
  }

  function bez(p, t) {
    var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    var x = a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0];
    var y = a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1];
    var dx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
    var dy = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
    return [x, y, dx, dy];
  }
  function manePaths() {
    var out = [], n = MANE_LEN.length;
    for (var i = 0; i < n; i++) {
      var b = bez(NECK_CURVE, 0.1 + 0.98 * i / (n - 1));
      var L = Math.hypot(b[2], b[3]), tx = b[2] / L, ty = b[3] / L;
      var nx = ty, ny = -tx, lean = 0.18;                    // outward, swept back a touch
      var ox = nx * Math.cos(lean) - tx * Math.sin(lean), oy = ny * Math.cos(lean) - ty * Math.sin(lean);
      var len = MANE_LEN[i];
      out.push(capsule(b[0] - ox * 3, b[1] - oy * 3, b[0] + ox * len, b[1] + oy * len, 5.4, 4.2, 0.3));
    }
    return out;
  }

  function legParts(L) {
    var x = L.x, top = L.hind ? 90 : 94;
    var upper = capsule(x, top, x, KNEE_Y, L.hind ? 21 : 15, L.hind ? 10 : 9.5, L.hind ? 1.6 : 0.6) + ' ' +
      slit(x + 1.6, 125, x + 0.4, 140, 3, 0.4, 0.8, 0.9);
    var lower = capsule(x, KNEE_Y, x + 0.6, 184, 9, 7.4, -0.3) + ' ' +
      slit(x - 0.4, 152, x + 0.5, 175, 2.9, 0.3, 0.8, 1);
    var hoof = 'M' + pt(x - 4.4, 182) + ' L' + pt(x + 4.6, 182) + ' C' + pt(x + 6.4, 185) + ' ' +
      pt(x + 7.2, 189.5) + ' ' + pt(x + 6.6, 192) + ' L' + pt(x - 4.6, 192) + ' C' + pt(x - 5.6, 189) +
      ' ' + pt(x - 5.6, 185) + ' ' + pt(x - 4.4, 182) + ' Z';
    return { upper: upper, lower: lower, hoof: hoof };
  }

  /** Static SVG markup of the rig (rest pose). opts.ids → add id attributes. */
  function markup(opts) {
    opts = opts || {};
    function a(name) { return ' data-p="' + name + '"' + (opts.ids ? ' id="zebra-' + name + '"' : ''); }
    var s = '<svg class="zebra-svg" xmlns="http://www.w3.org/2000/svg" viewBox="' +
      [VB.x, VB.y, VB.w, VB.h].join(' ') + '" overflow="visible" aria-hidden="true" focusable="false"' +
      (opts.fill ? ' fill="' + opts.fill + '" fill-rule="evenodd"' : '') + '>';
    s += '<g' + a('root') + '>';
    s += '<g' + a('tail') + '><path d="' + capsule(TAIL.x, TAIL.y, TUFT.x, TUFT.y, 5.2, 3.6, 0.4) + '"/>' +
      '<g' + a('tuft') + '><path d="' + capsule(TUFT.x, TUFT.y - 2, 41, 141, 4.6, 10.5, 1.2) + '"/></g></g>';
    LEGS.forEach(function (L) {
      var p = legParts(L);
      s += '<g' + a('leg-' + L.k) + (L.far ? ' class="zb-far"' : '') + '>' +
        '<g' + a('upper-' + L.k) + '><path d="' + p.upper + '"/>' +
        '<g' + a('lower-' + L.k) + '><path d="' + p.lower + '"/><path d="' + p.hoof + '"/></g></g></g>';
    });
    s += '<path' + a('body') + ' d="' + BODY + ' ' + slits(BODY_SLITS) + '"/>';
    s += '<g' + a('neck') + '>' +
      '<g' + a('ear-far') + ' class="zb-far"><path d="' + EAR_F_PATH + '"/></g>' +
      '<path' + a('head') + ' d="' + headPath(0) + '"/>' +
      '<g' + a('mane') + '>' + manePaths().map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>' +
      '<g' + a('ear') + '><path d="' + EAR_N_PATH + ' ' + slit(183, 9, 186, 24, 2.2, 0.3, 0.8, 0.9) + '"/></g>' +
      '</g>';
    s += '</g></svg>';
    return s;
  }

  /* ----------------------------- 2D matrices --------------------------- */
  function mul(m, n) {
    return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3],
      m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  }
  function rotAbout(a, px, py) {
    var c = Math.cos(a), s = Math.sin(a);
    return [c, s, -s, c, px - c * px + s * py, py - s * px - c * py];
  }
  function ap(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }

  var BODY_CONTACTS = [[60, 82], [80, 69], [108, 70], [136, 70], [160, 73], [80, 125], [130, 124]];
  var HEAD_CONTACTS = [[192, 23], [212, 37], [226, 64], [216, 80], [150, 70]];

  /* ------------------------------ gait ------------------------------- */
  var A = 0.3, DUTY = 0.58, FREQ = 0.95, LEG_L = 92;
  var SPEED = 2 * LEG_L * Math.sin(A) * FREQ / DUTY;      // viewBox units / s, matches stance hooves

  function gait(u, hind) {
    var s, hip, knee;
    if (u < DUTY) {                                          // stance: hoof planted, sweeps back
      s = u / DUTY;
      hip = -A + 2 * A * s;
      knee = (hind ? -0.06 : 0.05) * Math.sin(Math.PI * s);
    } else {                                                 // swing: lift, fold, reach forward
      s = (u - DUTY) / (1 - DUTY);
      var e = smooth(s), arc = Math.sin(Math.PI * s);
      hip = A - 2 * A * e + (hind ? 0.28 : -0.22) * arc;
      knee = (hind ? -0.85 : 1.0) * arc;
    }
    return [hip, knee];
  }

  /* ---------------------- signature move: the flop -------------------- */
  var F1 = 0.38, F2 = 1.15, F3 = 4.1, F4 = 4.85, F5 = 5.4, TILT = -7;
  function flopPose(t) {
    var o = { sy: 1, rot: 0, hop: 0, neck: 0, tail: 0, tuft: 0, ear: 0, legs: [] };
    var c = t < F1 ? smooth(t / F1) : t < F4 ? 1 : 1 - smooth((t - F4) / (F5 - F4));
    var roll = 0;
    if (t >= F1 && t < F2) roll = smooth(smooth((t - F1) / (F2 - F1)));
    else if (t >= F2 && t < F3) roll = 1;
    else if (t >= F3 && t < F4) roll = 1 - smooth(smooth((t - F3) / (F4 - F3)));
    var mid = Math.sin(Math.PI * roll);
    o.sy = Math.cos(Math.PI * roll);                         // 3D roll about the spine, seen side-on
    if (t >= F1 && t < F2) o.hop = 22 * Math.sin(Math.PI * (t - F1) / (F2 - F1));
    if (t >= F3 && t < F4) o.hop = 18 * Math.sin(Math.PI * (t - F3) / (F4 - F3));
    var wig = (t < F2 || t > F3) ? 0 : smooth((t - F2) / 0.35) * smooth((F3 - t) / 0.35);
    o.rot = TILT * roll + 5 * wig * Math.sin(TAU * 0.7 * (t - F2));
    var settle = t > F4 ? 1 - (t - F4) / (F5 - F4) : 0;
    if (settle > 0) o.rot += 3 * Math.sin(TAU * 6 * (t - F4)) * settle;  // shake it off
    var tuck = c * (1 + 0.4 * mid) * (1 - 0.3 * wig), sp = TAU * 2.3 * t;
    for (var i = 0; i < 4; i++) {
      var L = LEGS[i], ph = i * 1.9, kick = 0.5 + 0.5 * Math.sin(sp + ph + 1.3);
      o.legs.push(L.hind
        ? [0.3 * tuck + wig * 0.4 * Math.sin(sp + ph), -0.75 * tuck - wig * 0.6 * kick]
        : [-0.38 * tuck + wig * 0.4 * Math.sin(sp + ph), 0.85 * tuck + wig * 0.6 * kick]);
    }
    o.neck = 0.18 * c * (1 - roll) + 0.8 * roll + wig * 0.12 * Math.sin(TAU * 1.1 * t);
    o.tail = -0.3 * c * (1 - roll) + wig * 0.55 * Math.sin(TAU * 3 * t) + 0.45 * settle * Math.sin(TAU * 5 * (t - F4));
    o.tuft = wig * 0.45 * Math.sin(TAU * 3 * t - 1.1);
    o.ear = wig * 0.35 * Math.sin(TAU * 1.7 * t);
    return o;
  }

  /* ------------------------------ instance ---------------------------- */
  var instances = [], raf = 0, lastNow = 0;
  var reduceMQ = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

  function Zebra(host) {
    this.host = host;
    host.zebra = this;
    host.classList.add('zebra-host');
    var actor = document.createElement('div');
    actor.className = 'zebra-actor';
    actor.setAttribute('aria-hidden', 'true');
    actor.innerHTML = markup();
    host.appendChild(actor);
    this.actor = actor;
    this.svg = actor.firstChild;
    var parts = {};
    Array.prototype.forEach.call(this.svg.querySelectorAll('[data-p]'), function (n) { parts[n.getAttribute('data-p')] = n; });
    this.p = parts;

    this.speedMul = parseFloat(host.getAttribute('data-zebra-speed')) || 1;
    this.forceStatic = host.getAttribute('data-zebra') === 'static';
    this.visible = true; this.paused = false;
    this.t = 0; this.st = 0; this.state = 'idle'; this.dur = rand(0.6, 1.4);
    this.phase = 0; this.w = 0;
    this.face = Math.random() < 0.5 ? 1 : -1; this.faceCur = this.face; this.moveDir = this.face;
    this.x = -1;
    this.neckBase = 0.05; this.tailBase = 0.12; this.idleKind = 'plain';
    this.lastFlop = -6; this.pendingFlop = false;
    this.fx = { tail: -1, ear: -1, blink: -1 };
    this.next = { tail: rand(1, 3), ear: rand(1.5, 4), blink: rand(1, 3) };
    this.closure = 0; this.lastClosure = -1;
    this.measure();

    var self = this;
    actor.addEventListener('click', function () { self.flop(); });
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(function () { self.measure(); if (!self.animating()) self.renderStatic(); }).observe(host);
    }
    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(function (es) {
        self.visible = es[es.length - 1].isIntersecting;
        if (self.visible) wake();
      }).observe(host);
    }
    instances.push(this);
    if (this.animating()) wake(); else this.renderStatic();
  }

  var Z = Zebra.prototype;

  Z.animating = function () { return !this.forceStatic && !(reduceMQ && reduceMQ.matches); };
  Z.measure = function () {
    this.W = this.host.clientWidth;
    this.aw = this.actor.offsetWidth;
    this.ppu = (this.actor.offsetHeight || 120) / VB.h;
    this.hi = Math.max(0, this.W - this.aw);
    if (this.x < 0) this.x = this.hi * rand(0.2, 0.8);
    this.x = clamp(this.x, 0, this.hi);
  };
  Z.pause = function () { this.paused = true; };
  Z.play = function () { this.paused = false; wake(); };
  Z.flop = function () {
    if (!this.animating() || this.state === 'flop' || this.state === 'turn') return;
    this.set('flop', F5);
  };

  Z.set = function (s, dur) {
    this.state = s; this.st = 0; this.dur = dur;
    if (s === 'idle') {
      var r = Math.random();
      this.idleKind = r < 0.3 ? 'sniff' : r < 0.55 ? 'look' : 'plain';
      this.next.tail = this.t + rand(0.3, 1.2);
      this.next.ear = this.t + rand(0.4, 1.6);
    }
  };
  Z.startTurn = function () { this.faceFrom = this.face; this.set('turn', 0.55); };
  Z.roomAhead = function () { return this.moveDir > 0 ? this.hi - this.x : this.x; };

  Z.advance = function () {
    var s = this.state;
    if (s === 'walk') {
      if (this.t - this.lastFlop > 16 && Math.random() < 0.4) { this.pendingFlop = true; this.set('idle', rand(0.5, 0.9)); }
      else this.set('idle', rand(1.6, 4.2));
    } else if (s === 'idle') {
      if (this.pendingFlop) { this.pendingFlop = false; this.set('flop', F5); }
      else if (this.hi < this.aw * 0.25) this.set('idle', rand(2, 4));          // no room to walk
      else if (this.roomAhead() < this.aw * 0.6 || Math.random() < 0.25) this.startTurn();
      else this.set('walk', rand(3, 7.5));
    } else if (s === 'turn') {
      this.set('walk', rand(2.5, 6));
    } else if (s === 'flop') {
      this.lastFlop = this.t; this.set('idle', rand(1.2, 2.2));
    }
  };

  Z.update = function (dt) {
    this.t += dt; this.st += dt;
    if (this.st >= this.dur) this.advance();
    var s = this.state;

    // walk blend + travel
    this.w = approach(this.w, s === 'walk' ? 1 : 0, dt / 0.4);
    var amp = smooth(this.w);
    this.phase = (this.phase + dt * FREQ * this.speedMul * amp) % 1;
    this.x += this.moveDir * SPEED * this.speedMul * amp * amp * this.ppu * dt;
    if (s === 'walk' && ((this.moveDir > 0 && this.x >= this.hi) || (this.moveDir < 0 && this.x <= 0))) this.startTurn();
    this.x = clamp(this.x, 0, this.hi);

    // turning
    if (this.state === 'turn') {
      var e = smooth(this.st / this.dur);
      this.faceCur = this.faceFrom * Math.cos(Math.PI * e);
      if (this.st + dt >= this.dur) { this.face = -this.faceFrom; this.moveDir = this.face; this.faceCur = this.face; }
    } else this.faceCur = this.face;

    // slow drifting bases
    var neckT = 0.05, tailT = 0.12;
    if (s === 'walk') { neckT = 0.1; tailT = 0.2; }
    else if (s === 'idle' && this.idleKind === 'sniff' && this.st > 0.3) neckT = 0.55;
    else if (s === 'idle' && this.idleKind === 'look' && this.st > 0.2) neckT = -0.14;
    this.neckBase = damp(this.neckBase, neckT, 4, dt);
    this.tailBase = damp(this.tailBase, tailT, 3, dt);

    // micro-events
    var fx = this.fx, nx = this.next, idleish = s === 'idle';
    if (this.t > nx.blink) { fx.blink = 0; nx.blink = this.t + (Math.random() < 0.2 ? 0.3 : rand(2, 5)); }
    if (this.t > nx.tail) { fx.tail = 0; nx.tail = this.t + (idleish ? rand(1.2, 3) : rand(3, 7)); }
    if (this.t > nx.ear) { fx.ear = 0; nx.ear = this.t + (idleish ? rand(1, 2.6) : rand(2.5, 6)); }
    for (var k in fx) if (fx[k] >= 0) fx[k] += dt;
    if (fx.blink > 0.16) fx.blink = -1;
    if (fx.tail > 0.85) fx.tail = -1;
    if (fx.ear > 0.4) fx.ear = -1;
  };

  Z.pose = function () {
    var amp = smooth(this.w), ph = this.phase, s = this.state;
    var fp = s === 'flop' ? flopPose(this.st) : null;
    var legs = [];
    for (var i = 0; i < 4; i++) {
      var L = LEGS[i], rest = L.hind ? REST.hind : REST.front, g = gait((ph + L.ph) % 1, L.hind);
      legs.push([rest[0] + amp * g[0] + (fp ? fp.legs[i][0] : 0), rest[1] + amp * g[1] + (fp ? fp.legs[i][1] : 0)]);
    }
    var fx = this.fx, t = this.t;
    var tk = fx.tail >= 0 ? fx.tail / 0.85 : -1;
    var flick = tk >= 0 ? 0.4 * Math.sin(Math.PI * tk) + 0.35 * Math.sin(TAU * 1.5 * tk) * (1 - tk) : 0;
    var flickTuft = tk >= 0 ? 0.5 * Math.sin(TAU * 1.5 * tk - 0.9) * (1 - tk) : 0;
    var ek = fx.ear >= 0 ? fx.ear / 0.4 : -1;
    var twitch = ek >= 0 ? -0.75 * Math.abs(Math.sin(TAU * ek)) : 0;
    var chew = (s === 'idle' && this.idleKind === 'sniff') ? 0.035 * Math.sin(TAU * 2.2 * t) : 0;
    this.closure = fx.blink >= 0 ? Math.sin(Math.PI * fx.blink / 0.16) : 0;
    return {
      legs: legs,
      rot: amp * 0.9 * Math.sin(TAU * ph) + (fp ? fp.rot : 0),
      sy: fp ? fp.sy : 1,
      hop: fp ? fp.hop : 0,
      neck: this.neckBase + amp * 0.06 * Math.sin(TAU * 2 * ph + 0.6) + chew + (fp ? fp.neck : 0),
      tail: this.tailBase + amp * 0.14 * Math.sin(TAU * ph + 1) + 0.03 * Math.sin(1.3 * t) + flick + (fp ? fp.tail : 0),
      tuft: amp * 0.22 * Math.sin(TAU * ph - 0.2) + 0.05 * Math.sin(1.1 * t + 1) + flickTuft + (fp ? fp.tuft : 0),
      earN: twitch + amp * 0.06 * Math.sin(TAU * 2 * ph) + (fp ? fp.ear : 0),
      earF: (ek > 0.12 ? -0.5 * Math.abs(Math.sin(TAU * (ek - 0.12))) : 0) + (fp ? fp.ear * 0.7 : 0)
    };
  };

  function rot(el, a, px, py) { el.setAttribute('transform', 'rotate(' + r1(a * DEG * 10) / 10 + ' ' + px + ' ' + py + ')'); }

  Z.render = function (P) {
    var p = this.p, maxY = -1e9, i, q;
    // root without vertical shift: pivot · rotate(pitch/tilt) · scaleY(roll) · unpivot
    var M0 = mul(mul([1, 0, 0, 1, CENTER.x, CENTER.y], rotAbout(P.rot / DEG, 0, 0)),
      mul([1, 0, 0, P.sy, 0, 0], [1, 0, 0, 1, -CENTER.x, -CENTER.y]));
    function hit(m, x, y) { var r = ap(m, x, y); if (r[1] > maxY) maxY = r[1]; }

    for (i = 0; i < 4; i++) {
      var L = LEGS[i], u = P.legs[i][0], l = P.legs[i][1];
      rot(p['upper-' + L.k], u, L.x, HIP_Y);
      rot(p['lower-' + L.k], l, L.x, KNEE_Y);
      var lm = mul(M0, mul(rotAbout(u, L.x, HIP_Y), rotAbout(l, L.x, KNEE_Y)));
      hit(lm, L.x - 4.6, GROUND); hit(lm, L.x + 6.6, GROUND);
    }
    for (i = 0; i < BODY_CONTACTS.length; i++) hit(M0, BODY_CONTACTS[i][0], BODY_CONTACTS[i][1]);
    var nm = mul(M0, rotAbout(P.neck, NECK.x, NECK.y));
    for (i = 0; i < HEAD_CONTACTS.length; i++) hit(nm, HEAD_CONTACTS[i][0], HEAD_CONTACTS[i][1]);
    hit(mul(nm, rotAbout(P.earN, EAR_N.x, EAR_N.y)), 182, 2);
    hit(mul(nm, rotAbout(P.earF, EAR_F.x, EAR_F.y)), 172, 8);

    rot(p.neck, P.neck, NECK.x, NECK.y);
    rot(p.ear, P.earN, EAR_N.x, EAR_N.y);
    rot(p['ear-far'], P.earF, EAR_F.x, EAR_F.y);
    rot(p.tail, P.tail, TAIL.x, TAIL.y);
    rot(p.tuft, P.tuft, TUFT.x, TUFT.y);

    var M = M0.slice(); M[5] += GROUND - maxY - P.hop;
    q = M.map(function (v) { return Math.round(v * 1000) / 1000; });
    p.root.setAttribute('transform', 'matrix(' + q.join(' ') + ')');

    if (Math.abs(this.closure - this.lastClosure) > 0.04) {
      p.head.setAttribute('d', headPath(this.closure));
      this.lastClosure = this.closure;
    }
    var f = Math.abs(this.faceCur) < 0.04 ? (this.faceCur < 0 ? -0.04 : 0.04) : this.faceCur;
    this.actor.style.transform = 'translate3d(' + r1(this.x) + 'px,0,0)';
    this.svg.style.transform = 'scaleX(' + r1(f * 100) / 100 + ')';
  };

  Z.renderStatic = function () {
    this.state = 'idle'; this.w = 0; this.closure = 0;
    this.neckBase = 0.05; this.tailBase = 0.15; this.fx = { tail: -1, ear: -1, blink: -1 };
    if (this.x < 0 || !isFinite(this.x)) this.x = this.hi * 0.65;
    this.render(this.pose());
  };

  /* ------------------------------- loop ------------------------------- */
  function tick(now) {
    raf = 0;
    var dt = lastNow ? Math.min((now - lastNow) / 1000, 0.05) : 1 / 60;
    lastNow = now;
    var any = false;
    for (var i = 0; i < instances.length; i++) {
      var z = instances[i];
      if (!z.animating() || z.paused || !z.visible) continue;
      z.update(dt); z.render(z.pose()); any = true;
    }
    if (any) raf = requestAnimationFrame(tick); else lastNow = 0;
  }
  function wake() { if (!raf) { lastNow = 0; raf = requestAnimationFrame(tick); } }

  if (reduceMQ) {
    var onRM = function () {
      instances.forEach(function (z) { if (!z.animating()) z.renderStatic(); });
      wake();
    };
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onRM); else if (reduceMQ.addListener) reduceMQ.addListener(onRM);
  }

  function init(root) {
    var list = (root || document).querySelectorAll('[data-zebra]');
    Array.prototype.forEach.call(list, function (el) { if (!el.zebra) new Zebra(el); });
    return instances;
  }

  var api = { init: init, markup: markup, instances: instances, version: '1.0.0' };
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    window.AikariZebra = api;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
    else init();
  }
})();
