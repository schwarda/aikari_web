/*!
 * Aikari Zebra — animated footer mascot.
 * Dependency-free. Any element with [data-zebra] gets a walking, grazing
 * zebra drawn as the solid linocut silhouette of the Aikari Studio logo.
 * It never rolls onto its back on its own (flop() stays in the API only).
 *
 *   <link rel="stylesheet" href="zebra.css">
 *   <div data-zebra style="--zebra-size:120px; --zebra-color:#FF4E1B"></div>
 *   <script src="zebra.js" defer></script>
 *
 * Attributes:  data-zebra="static"   → always the still pose
 *              data-zebra-speed="0.8" → walk speed multiplier
 *              data-zebra-follow="footer" → follow the mouse while it is
 *                inside el.closest(selector) (empty value = parent element):
 *                walk to below the cursor, then graze. Otherwise (touch,
 *                cursor elsewhere) it alternates walking and grazing alone.
 * JS API:      el.zebra.pause() · el.zebra.play() · el.zebra.flop() (not
 *              called automatically) · el.zebra.follow(x|null) (host px)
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
    [64, 84, 72, 113, 4.6, -3, 0.7, 1],
    [78, 71.5, 83, 119, 5.6, 3, 0.6, 1.1],
    [94, 71, 93, 123, 6, -3.5, 0.7, 1],
    [110, 73, 109, 123, 5.8, 3, 0.6, 1.1],
    [125, 71.5, 127, 121, 5.4, -3, 0.7, 1],
    [140, 70.5, 145, 117, 5, 2.5, 0.6, 1],
    [156, 74, 161, 106, 4.2, -2, 0.7, 1]
  ];

  // Skull only (the head without the neck). The neck is generated every frame
  // as ONE smooth tapered shape from the shoulders to the back of the skull,
  // so it always bends as a whole; the only joint is the poll behind the ears.
  var SKULL =
    'M172,36 C178,28 184,22 192,22 C200,22 207,28 212,36 ' +
    'C218,46 224,56 226,64 C229,72 225,80 216,80 C208,80 204,74 198,70 ' +
    'C192,66 186,68 182,76 C176,66 170,50 172,36 Z';
  var FACE_SLITS = [[211, 47, 203, 63, 4, -1, 0.8, 0.9]];
  var POLL = { x: 178, y: 50 };                           // skull pivot, where neck meets head
  var NECK_TOP = [[174, 35], [177, 40]];                  // neck end on the skull (skull space): rest → grazing
  var NECK_BOT = [[185, 70], [184, 62]];
  var BASE_TOP = [[150, 76], [161, 80]];                  // crest start on the shoulders: rest → grazing
  var BASE_BOT = [[167, 105], [168, 110]];                // throat start on the chest:   rest → grazing
  var NECK_STRIPES = [[0.42, 5.8, 1.5], [0.7, 5.2, 1]];   // [t along the neck, width, bend]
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
    return SKULL + ' ' + slits(FACE_SLITS) + eyePath(closure || 0) + ' M219.6,69.5 a1.9,1.9 0 1 0 0.1,0 Z';
  }

  function bez(p, t) {
    var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    var x = a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0];
    var y = a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1];
    var dx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
    var dy = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
    return [x, y, dx, dy];
  }
  function lerp2(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }

  /**
   * Neck + skull placement.  nA: neck swing about NECK (0 = rest), st: neck
   * stretch (1 = rest), hA: skull rotation, G: grazing blend (moves the neck
   * base slightly forward on the chest). Returns the skull matrix and the
   * neck / mane path data.
   */
  function neckRig(nA, st, hA, G) {
    var rx = POLL.x - NECK.x, ry = POLL.y - NECK.y, c = Math.cos(nA), s = Math.sin(nA);
    var jx = NECK.x + st * (rx * c - ry * s), jy = NECK.y + st * (rx * s + ry * c);
    var H = mul([1, 0, 0, 1, jx, jy], mul(rotAbout(hA, 0, 0), [1, 0, 0, 1, -POLL.x, -POLL.y]));
    var hT = lerp2(NECK_TOP[0], NECK_TOP[1], G), hB = lerp2(NECK_BOT[0], NECK_BOT[1], G);
    var tT = ap(H, hT[0], hT[1]), tB = ap(H, hB[0], hB[1]);
    var aT = lerp2(BASE_TOP[0], BASE_TOP[1], G), aB = lerp2(BASE_BOT[0], BASE_BOT[1], G);
    // Neck axis: from the middle of the base to the middle of the head end.
    var dx = (tT[0] + tB[0] - aT[0] - aB[0]) / 2, dy = (tT[1] + tB[1] - aT[1] - aB[1]) / 2;
    var len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    var nx = uy, ny = -ux;                                   // crest side (outward)
    function edge(a, b, arch, k0, k1) {                      // gently arched cubic along the axis
      return [a, [a[0] + ux * len * k0 + nx * arch, a[1] + uy * len * k0 + ny * arch],
        [b[0] - ux * len * k1 + nx * arch, b[1] - uy * len * k1 + ny * arch], b];
    }
    var crest = edge(aT, tT, 4 + 3 * G, 0.3, 0.32);
    var throat = edge(aB, tB, 1.5, 0.32, 0.3);
    var d = 'M' + pt(aT[0], aT[1]) + ' C' + pt(crest[1][0], crest[1][1]) + ' ' + pt(crest[2][0], crest[2][1]) + ' ' +
      pt(tT[0], tT[1]) + ' L' + pt(tB[0], tB[1]) + ' C' + pt(throat[2][0], throat[2][1]) + ' ' +
      pt(throat[1][0], throat[1][1]) + ' ' + pt(aB[0], aB[1]) + ' Z';
    NECK_STRIPES.forEach(function (n) {                    // hand-cut stripes across the neck
      var a = bez(crest, n[0]), b = bez(throat, n[0] - 0.06);
      var p0 = lerp2(a, b, 0.1), p1 = lerp2(a, b, 0.8);
      d += ' ' + slit(p0[0], p0[1], p1[0], p1[1], n[1], n[2], 0.7, 1);
    });
    var mane = [], m = MANE_LEN.length;
    for (var i = 0; i < m; i++) {
      var q = bez(crest, 0.1 + 0.9 * i / (m - 1));
      var L = Math.hypot(q[2], q[3]) || 1, tx = q[2] / L, ty = q[3] / L;
      var ox0 = ty, oy0 = -tx, lean = 0.18;                  // outward, swept back a touch
      var ox = ox0 * Math.cos(lean) - tx * Math.sin(lean), oy = oy0 * Math.cos(lean) - ty * Math.sin(lean);
      mane.push(capsule(q[0] - ox * 3, q[1] - oy * 3, q[0] + ox * MANE_LEN[i], q[1] + oy * MANE_LEN[i], 5.4, 4.2, 0.3));
    }
    return { H: H, d: d, mane: mane.join(' ') };
  }

  function legParts(L) {
    var x = L.x, top = L.hind ? 90 : 94;
    // Solid, chunky limbs like the logo (no inner cuts).
    var upper = capsule(x, top, x, KNEE_Y + 2, L.hind ? 25 : 18, L.hind ? 13.5 : 12, L.hind ? 1.8 : 0.8);
    var lower = capsule(x, KNEE_Y, x + 0.6, 184, L.hind ? 12.5 : 11.5, 10, -0.2);
    var hoof = 'M' + pt(x - 5.2, 181) + ' L' + pt(x + 5.4, 181) + ' C' + pt(x + 7.2, 184.5) + ' ' +
      pt(x + 8, 189.5) + ' ' + pt(x + 7.4, 192) + ' L' + pt(x - 5.4, 192) + ' C' + pt(x - 6.4, 189) +
      ' ' + pt(x - 6.4, 184.5) + ' ' + pt(x - 5.2, 181) + ' Z';
    return { upper: upper, lower: lower, hoof: hoof };
  }

  // Grass tuft (drawn at the muzzle while grazing): [x offset, height, lean].
  var GRASS = [[-13, 18, -0.4], [-8, 27, -0.15], [-3, 21, 0.05], [2, 30, 0.18], [7, 22, 0.38], [12, 15, 0.6], [15, 10, 0.8]];
  function grassPath(sway) {
    return GRASS.map(function (b, i) {
      var lean = b[2] + sway * (i % 2 ? 1 : -0.7);
      return capsule(b[0], 0, b[0] + Math.sin(lean) * b[1], -Math.cos(lean) * b[1], 4.6, 1.4, 0);
    }).join(' ');
  }
  var clipSeq = 0;

  /** Static SVG markup of the rig (rest pose). opts.ids → add id attributes. */
  function markup(opts) {
    opts = opts || {};
    function a(name) { return ' data-p="' + name + '"' + (opts.ids ? ' id="zebra-' + name + '"' : ''); }
    var clip = 'zebra-ground-' + (++clipSeq);
    var s = '<svg class="zebra-svg" xmlns="http://www.w3.org/2000/svg" viewBox="' +
      [VB.x, VB.y, VB.w, VB.h].join(' ') + '" overflow="visible" aria-hidden="true" focusable="false"' +
      (opts.fill ? ' fill="' + opts.fill + '" fill-rule="evenodd"' : '') + '>';
    // Nothing of the zebra is drawn below the ground line (keeps the leg cut-lines off the band).
    s += '<defs><clipPath id="' + clip + '" clipPathUnits="userSpaceOnUse"><rect x="-200" y="-200" width="640" height="' +
      (GROUND + 200) + '"/></clipPath></defs>';
    s += '<g clip-path="url(#' + clip + ')"><g' + a('root') + '>';
    s += '<g' + a('tail') + '><path d="' + capsule(TAIL.x, TAIL.y, TUFT.x, TUFT.y, 5.2, 3.6, 0.4) + '"/>' +
      '<g' + a('tuft') + '><path d="' + capsule(TUFT.x, TUFT.y - 2, 41, 141, 4.6, 10.5, 1.2) + '"/></g></g>';
    LEGS.forEach(function (L) {
      var p = legParts(L);
      function rig(suffix) {
        return '<g' + a('upper-' + L.k + suffix) + '><path d="' + p.upper + '"/>' +
          '<g' + a('lower-' + L.k + suffix) + '><path d="' + p.lower + '"/><path d="' + p.hoof + '"/></g></g>';
      }
      // Near legs get a cut-line copy underneath (like the white cuts between legs in the logo).
      s += '<g' + a('leg-' + L.k) + ' class="' + (L.far ? 'zb-far' : 'zb-near') + '">' +
        (L.far ? '' : '<g class="zb-gap">' + rig('-gap') + '</g>') + rig('') + '</g>';
    });
    s += '<path' + a('body') + ' d="' + BODY + ' ' + slits(BODY_SLITS) + '"/>';
    var rig = neckRig(0, 1, 0, 0);
    s += '<path' + a('neckshape') + ' d="' + rig.d + '"/>';
    s += '<g' + a('neck') + '>' +
      '<g' + a('ear-far') + ' class="zb-far"><path d="' + EAR_F_PATH + '"/></g>' +
      '<path' + a('head') + ' d="' + headPath(0) + '"/>' +
      '</g>';
    s += '<path' + a('mane') + ' d="' + rig.mane + '"/>';
    s += '<g' + a('ear-near') + '><g' + a('ear') + '><path d="' + EAR_N_PATH + ' ' + slit(183, 9, 186, 24, 2.2, 0.3, 0.8, 0.9) + '"/></g></g>';
    s += '</g></g>';
    s += '<g' + a('grass') + ' class="zb-grass" transform="scale(0)"><path d="' + grassPath(0) + '"/></g>';
    s += '</svg>';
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
  var hoverMQ = typeof matchMedia === 'function' ? matchMedia('(hover: hover) and (pointer: fine)') : null;

  // Grazing pose: the whole neck swings down (and lengthens a little, as a
  // lowered neck does) while the skull tilts at the poll until the lips touch the grass.
  var GRAZE = { neck: 1.65, stretch: 1.8, head: 1.15 };
  var MUZZLE = [220, 77];                                 // lips, in skull space
  GRAZE.muzzle = ap(neckRig(GRAZE.neck, GRAZE.stretch, GRAZE.head, 1).H, MUZZLE[0], MUZZLE[1])[0];
  var FOLLOW_BOOST = 2.6;                                 // walk-speed multiplier while following the cursor                                  // lips, in head space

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
    this.t = 0; this.st = 0; this.state = 'graze'; this.dur = Infinity;
    this.phase = 0; this.w = 0; this.g = 0; this.boost = 1;
    this.face = Math.random() < 0.5 ? 1 : -1; this.faceCur = this.face;
    this.x = -1;
    this.neckBase = 0.05; this.tailBase = 0.12; this.idleKind = 'plain';
    this.cursor = null;                                   // host-relative x of the mouse, or null
    this.autoX = null; this.plan = null;                  // autonomous wandering
    this.fx = { tail: -1, ear: -1, blink: -1 };
    this.next = { tail: rand(1, 3), ear: rand(1.5, 4), blink: rand(1, 3) };
    this.closure = 0; this.lastClosure = -1; this.lastSway = 99;
    this.measure();

    var self = this;
    var sel = host.getAttribute('data-zebra-follow');
    if (sel !== null) {
      var zone = (sel && host.closest(sel)) || host.parentElement;
      if (zone) {
        zone.addEventListener('pointermove', function (e) {
          if (e.pointerType !== 'mouse' || (hoverMQ && !hoverMQ.matches)) return;
          self.follow(e.clientX - self.host.getBoundingClientRect().left);
        }, { passive: true });
        zone.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') self.follow(null); });
      }
    }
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
  /** Signature roll from the logo. Kept in the API, never triggered automatically. */
  Z.flop = function () {
    if (!this.animating() || this.state === 'flop' || this.state === 'turn') return;
    this.set('flop', F5);
  };
  /** Walk to (and graze below) host-relative x; null = wander on its own. */
  Z.follow = function (x) {
    if (x == null) {
      if (this.cursor != null) { this.cursor = null; this.autoX = null; this.plan = null; }
      return;
    }
    this.cursor = x;
    wake();
  };

  Z.set = function (s, dur) {
    this.state = s; this.st = 0; this.dur = dur == null ? Infinity : dur;
    if (s === 'idle') {
      var r = Math.random();
      this.idleKind = r < 0.45 ? 'look' : 'plain';
      this.next.tail = this.t + rand(0.3, 1.2);
      this.next.ear = this.t + rand(0.4, 1.6);
    }
  };
  Z.startTurn = function () { this.faceFrom = this.face; this.set('turn', 0.55); };

  // Muzzle x (px from the actor's left edge) when grazing while facing `dir`.
  Z.muzzleOff = function (dir) {
    var m = (GRAZE.muzzle - VB.x) * this.ppu;
    return dir > 0 ? m : this.aw - m;
  };

  /** Where the zebra wants to be (actor left, px) and which way it then faces. */
  Z.goal = function () {
    if (this.cursor != null) {
      var c = this.cursor, mid = this.x + this.aw / 2;
      var dir = Math.abs(c - mid) < this.aw * 0.08 ? this.face : (c > mid ? 1 : -1);
      return clamp(c - this.muzzleOff(dir), 0, this.hi);
    }
    if (this.autoX == null) this.autoX = this.x;
    return this.autoX;
  };

  // Autonomous life at a spot: graze a while, maybe look around, then wander on.
  Z.wanderStep = function () {
    var plan = this.plan;
    if (!plan) {
      plan = this.plan = { phase: 'graze', graze: rand(3, 7), look: Math.random() < 0.6 ? rand(0.8, 2) : 0 };
      this.set('graze');
      return;
    }
    if (plan.phase === 'graze') {
      if (this.state !== 'graze') this.set('graze');
      else if (this.st > plan.graze) {
        if (plan.look) { plan.phase = 'look'; this.set('idle'); } else this.pickSpot();
      }
    } else if (this.st > plan.look) this.pickSpot();
  };
  Z.pickSpot = function () {
    this.plan = null;
    if (this.hi < this.aw * 0.4) { this.set('graze'); return; }      // no room to walk
    var x, tries = 0;
    do { x = rand(0, this.hi); } while (Math.abs(x - this.x) < this.aw * 0.7 && ++tries < 12);
    this.autoX = x;
  };

  Z.update = function (dt) {
    this.t += dt; this.st += dt;
    var s = this.state;
    var wT = 0, gT = 0;
    this.goalDist = null;

    if (s === 'flop') {
      if (this.st >= this.dur) this.set('idle', 1.5);
    } else if (s === 'turn') {
      var e = smooth(this.st / this.dur);
      this.faceCur = this.faceFrom * Math.cos(Math.PI * e);
      if (this.st >= this.dur) { this.face = -this.faceFrom; this.faceCur = this.face; this.set('idle'); }
    } else {
      var tx = this.goal(), dist = tx - this.x, ad = Math.abs(dist);
      var dir = dist > 0 ? 1 : -1;
      this.goalDist = ad; this.goalDir = dir;
      if (s === 'walk') {
        if (ad < 0.75 || dir !== this.face) {
          // Arrived, or the goal is now behind: come to a smooth stop first.
          wT = 0;
          if (ad < 0.75) this.x = tx;
          if (this.w < 0.03) { this.w = 0; this.set('idle'); this.st = 0.15; }
        } else {
          var brake = this.aw * 0.55;
          wT = clamp(ad / brake, 0.4, 1);
        }
      } else {
        // Standing (idle / grazing): decide what to do.
        var startTol = this.cursor != null ? this.aw * 0.22 : 1;
        if (ad > startTol) {
          if (this.g > 0.06) gT = 0;                         // lift the head before moving
          else if (dir !== this.face) this.startTurn();
          else this.set('walk');
        } else if (this.cursor != null) {
          this.plan = null;
          if (s !== 'graze' && this.st > 0.3) this.set('graze');
          gT = this.state === 'graze' ? 1 : 0;
        } else {
          this.wanderStep();
          gT = this.state === 'graze' ? 1 : 0;
        }
      }
      this.faceCur = this.face;
    }

    // walk blend + travel (eased start and stop); a brisker pace when called by the cursor
    this.boost = damp(this.boost, this.cursor != null ? FOLLOW_BOOST : 1, 2.5, dt);
    var pace = this.speedMul * this.boost;
    this.w = approach(this.w, wT, dt / (wT > this.w ? 0.45 : 0.3));
    var amp = smooth(this.w);
    this.phase = (this.phase + dt * FREQ * pace * Math.max(amp, 0.0001)) % 1;
    var stepPx = SPEED * pace * amp * amp * this.ppu * dt;
    if (this.state === 'walk' && this.goalDist != null && this.goalDir === this.face) stepPx = Math.min(stepPx, this.goalDist);  // never overshoot
    this.x += this.face * stepPx;
    this.x = clamp(this.x, 0, this.hi);

    // head down to graze (slow), up again (a bit quicker)
    this.g = approach(this.g, gT, dt / (gT > this.g ? 0.9 : 0.55));

    // slow drifting bases
    var neckT = 0.05, tailT = 0.12;
    if (this.state === 'walk') { neckT = 0.1; tailT = 0.2; }
    else if (this.state === 'idle' && this.idleKind === 'look' && this.st > 0.2) neckT = -0.14;
    this.neckBase = damp(this.neckBase, neckT, 4, dt);
    this.tailBase = damp(this.tailBase, tailT, 3, dt);

    // micro-events
    var fx = this.fx, nx = this.next, idleish = this.state !== 'walk';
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
    var G = smooth(this.g), t = this.t;
    var legs = [];
    for (var i = 0; i < 4; i++) {
      var L = LEGS[i], rest = L.hind ? REST.hind : REST.front, g = gait((ph + L.ph) % 1, L.hind);
      // Grazing stance: near front leg a touch forward, far front a touch back.
      var spread = L.hind ? 0 : (L.far ? 0.07 : -0.1) * G;
      legs.push([rest[0] + amp * g[0] + spread + (fp ? fp.legs[i][0] : 0), rest[1] + amp * g[1] + (fp ? fp.legs[i][1] : 0)]);
    }
    var fx = this.fx;
    var tk = fx.tail >= 0 ? fx.tail / 0.85 : -1;
    var flick = tk >= 0 ? 0.4 * Math.sin(Math.PI * tk) + 0.35 * Math.sin(TAU * 1.5 * tk) * (1 - tk) : 0;
    var flickTuft = tk >= 0 ? 0.5 * Math.sin(TAU * 1.5 * tk - 0.9) * (1 - tk) : 0;
    var ek = fx.ear >= 0 ? fx.ear / 0.4 : -1;
    var twitch = ek >= 0 ? -0.75 * Math.abs(Math.sin(TAU * ek)) : 0;
    // Chewing: small nods with a little tug every couple of seconds.
    var tug = Math.max(0, Math.sin(TAU * 0.45 * t)); tug = tug * tug * tug * tug;
    var chew = G * (0.035 * Math.sin(TAU * 2.3 * t) - 0.06 * tug);
    this.closure = fx.blink >= 0 ? Math.sin(Math.PI * fx.blink / 0.16) : 0;
    var neckRest = this.neckBase + amp * 0.06 * Math.sin(TAU * 2 * ph + 0.6);
    return {
      legs: legs,
      rot: amp * 0.9 * Math.sin(TAU * ph) + (fp ? fp.rot : 0),
      sy: fp ? fp.sy : 1,
      hop: fp ? fp.hop : 0,
      neck: neckRest + (fp ? fp.neck : 0),
      chew: chew,
      bob: -0.03 * G * tug,
      graze: G,
      sway: G * (0.12 * Math.sin(TAU * 2.3 * t + 0.8) + 0.25 * tug),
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
      if (!L.far) { rot(p['upper-' + L.k + '-gap'], u, L.x, HIP_Y); rot(p['lower-' + L.k + '-gap'], l, L.x, KNEE_Y); }
      var lm = mul(M0, mul(rotAbout(u, L.x, HIP_Y), rotAbout(l, L.x, KNEE_Y)));
      hit(lm, L.x - 5.4, GROUND); hit(lm, L.x + 7.4, GROUND);
    }
    for (i = 0; i < BODY_CONTACTS.length; i++) hit(M0, BODY_CONTACTS[i][0], BODY_CONTACTS[i][1]);
    var G = P.graze || 0;
    var nA = P.neck * (1 - G) + G * GRAZE.neck;
    var rig = neckRig(nA, 1 + G * (GRAZE.stretch - 1) + P.bob, nA * (1 - G) + G * GRAZE.head + P.chew, G);
    var neckM = rig.H;
    if (this.state === 'flop') {                         // the head only touches the ground when rolling
      var nm = mul(M0, neckM);
      for (i = 0; i < HEAD_CONTACTS.length; i++) hit(nm, HEAD_CONTACTS[i][0], HEAD_CONTACTS[i][1]);
      hit(mul(nm, rotAbout(P.earN, EAR_N.x, EAR_N.y)), 182, 2);
      hit(mul(nm, rotAbout(P.earF, EAR_F.x, EAR_F.y)), 172, 8);
    }

    q = neckM.map(function (v) { return Math.round(v * 1000) / 1000; });
    p.neck.setAttribute('transform', 'matrix(' + q.join(' ') + ')');
    p['ear-near'].setAttribute('transform', 'matrix(' + q.join(' ') + ')');
    p.neckshape.setAttribute('d', rig.d);
    p.mane.setAttribute('d', rig.mane);
    rot(p.ear, P.earN, EAR_N.x, EAR_N.y);
    rot(p['ear-far'], P.earF, EAR_F.x, EAR_F.y);
    rot(p.tail, P.tail, TAIL.x, TAIL.y);
    rot(p.tuft, P.tuft, TUFT.x, TUFT.y);

    var M = M0.slice(); M[5] += GROUND - maxY - P.hop;
    q = M.map(function (v) { return Math.round(v * 1000) / 1000; });
    p.root.setAttribute('transform', 'matrix(' + q.join(' ') + ')');

    // Grass tuft at the muzzle, revealed as the head goes down.
    if (G > 0.01) {
      var mp = ap(neckM, MUZZLE[0], MUZZLE[1]), mz = ap(M, mp[0], mp[1])[0];
      var gs = smooth(clamp((G - 0.35) / 0.65, 0, 1));
      p.grass.setAttribute('transform', 'translate(' + r1(mz) + ' ' + GROUND + ') scale(' + r1(gs * 100) / 100 + ')');
      if (Math.abs(P.sway - this.lastSway) > 0.02) { p.grass.firstChild.setAttribute('d', grassPath(P.sway)); this.lastSway = P.sway; }
    } else p.grass.setAttribute('transform', 'scale(0)');

    if (Math.abs(this.closure - this.lastClosure) > 0.04) {
      p.head.setAttribute('d', headPath(this.closure));
      this.lastClosure = this.closure;
    }
    var f = Math.abs(this.faceCur) < 0.04 ? (this.faceCur < 0 ? -0.04 : 0.04) : this.faceCur;
    this.actor.style.transform = 'translate3d(' + r1(this.x) + 'px,0,0)';
    this.svg.style.transform = 'scaleX(' + r1(f * 100) / 100 + ')';
  };

  Z.renderStatic = function () {
    this.state = 'idle'; this.w = 0; this.g = 0; this.closure = 0;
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
