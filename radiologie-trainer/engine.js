/* Radiologie-Trainer – Bild-Engine
   Erzeugt schematische, scrollbare Schnittbild-Stapel (CT/MRT) und Röntgen-Projektionen
   aus Primitiven. Koordinaten normiert [-1..1], y nach unten. Axial: Patient rechts = Bild links. */
(function () {
  'use strict';

  // ---------- Gewebewerte je Serie ----------
  // ct: HU nativ, ctv: venös, cta: arteriell; MRT: 0..1; xr: Röntgendichte 0..1
  const T = {
    air:    { ct: -1000, t1: 0, t2: 0, flair: 0, dwi: 0, adc: 0, pdfs: 0, xr: 0.02 },
    lung:   { ct: -860, t1: .03, t2: .03, flair: .03, dwi: .02, adc: .02, pdfs: .03, xr: .1 },
    fat:    { ct: -100, t1: .88, t2: .72, flair: .62, dwi: .12, adc: .1, pdfs: .07, xr: .3 },
    csf:    { ct: 6, t1: .08, t2: .95, flair: .05, dwi: .06, adc: .95, pdfs: .95, xr: .42 },
    fluid:  { ct: 8, t1: .12, t2: .92, flair: .08, dwi: .1, adc: .9, pdfs: .95, xr: .44 },
    soft:   { ct: 42, ctv: 70, t1: .45, t2: .42, flair: .42, dwi: .3, adc: .45, pdfs: .35, t1km: .5, xr: .45 },
    skin:   { ct: 45, t1: .5, t2: .45, flair: .45, dwi: .3, adc: .4, pdfs: .4, xr: .45 },
    muscle: { ct: 52, ctv: 65, t1: .38, t2: .28, flair: .32, dwi: .25, adc: .4, pdfs: .22, xr: .46 },
    gm:     { ct: 38, t1: .42, t2: .56, flair: .5, dwi: .42, adc: .45, pdfs: .5, xr: .45 },
    wm:     { ct: 27, t1: .62, t2: .36, flair: .38, dwi: .36, adc: .4, pdfs: .35, xr: .45 },
    dura:   { ct: 70, t1: .2, t2: .15, flair: .2, dwi: .1, adc: .3, t1km: .7, xr: .5 },
    liver:  { ct: 58, ctv: 108, cta: 75, t1: .55, t2: .3, flair: .3, dwi: .35, adc: .4, pdfs: .28, t1km: .7, xr: .46 },
    spleen: { ct: 48, ctv: 115, cta: 140, t1: .4, t2: .55, dwi: .55, adc: .35, pdfs: .5, xr: .46 },
    kidney: { ct: 35, ctv: 175, cta: 190, t1: .42, t2: .55, dwi: .5, adc: .5, pdfs: .5, xr: .46 },
    pancreas:{ ct: 42, ctv: 95, cta: 110, t1: .6, t2: .35, xr: .46 },
    blood:  { ct: 45, ctv: 165, cta: 330, t1: .35, t2: .3, flair: .2, dwi: .1, adc: .3, pdfs: .2, t1km: .85, xr: .46 },
    myo:    { ct: 50, ctv: 110, cta: 130, t1: .4, t2: .3, xr: .46 },
    bowel:  { ct: 35, ctv: 90, t1: .4, t2: .5, xr: .45 },
    bone:   { ct: 1100, t1: .08, t2: .06, flair: .06, dwi: .04, adc: .05, pdfs: .04, xr: .9 },
    marrow: { ct: 280, t1: .78, t2: .58, flair: .5, dwi: .2, adc: .2, pdfs: .14, t1km: .78, xr: .78 },
    tendon: { ct: 75, t1: .05, t2: .04, flair: .05, dwi: .03, adc: .05, pdfs: .05, xr: .46 },
    cart:   { ct: 80, t1: .45, t2: .5, pdfs: .55, xr: .45 },
    disc:   { ct: 82, t1: .38, t2: .82, pdfs: .7, t1km: .38, xr: .45 },
    cord:   { ct: 35, t1: .48, t2: .42, pdfs: .4, xr: .45 },
    prost:  { ct: 40, ctv: 60, t1: .4, t2: .62, dwi: .35, adc: .55, t1km: .5, xr: .45 },
    contrast:{ ct: 350, ctv: 350, cta: 350, t1: .9, t2: .2, xr: .9 },
    metal:  { ct: 3000, t1: 0, t2: 0, xr: 1 }
  };
  const FALLBACK = { ctv: 'ct', cta: 'ctv', t1km: 't1', pdfs: 't2', adc: 't2', dwi: 't2', flair: 't2', cine: 't2', lge: 't1', stir: 'pdfs', perf: 't1' };

  function tv(t, s) {
    if (t == null) return 0;
    let k = s;
    for (let i = 0; i < 4; i++) {
      if (t[k] != null) return t[k];
      k = FALLBACK[k] || 'ct';
    }
    return t.ct != null ? t.ct : 0;
  }

  // ---------- Rauschen ----------
  function hash(x, y, seed) {
    let h = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
    h = (h ^ (h >>> 13)) * 1274126177 | 0;
    h = h ^ (h >>> 16);
    return (h & 0xffff) / 0xffff;
  }
  function vnoise(x, y, seed) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi, seed), b = hash(xi + 1, yi, seed), c = hash(xi, yi + 1, seed), d = hash(xi + 1, yi + 1, seed);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, seed) { return vnoise(x, y, seed) * .6 + vnoise(x * 2.1, y * 2.1, seed + 7) * .3 + vnoise(x * 4.3, y * 4.3, seed + 13) * .1; }
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  // ---------- Primitive ----------
  const E = (x, y, rx, ry, t, o) => Object.assign({ s: 'e', x, y, rx, ry, t }, o);
  const S = (x1, y1, x2, y2, r, t, o) => Object.assign({ s: 'seg', x1, y1, x2, y2, r, t }, o);
  const A = (x, y, r, w, a0, a1, t, o) => Object.assign({ s: 'arc', x, y, r, w, a0, a1, t }, o);
  const R = (x, y, w, h, t, o) => Object.assign({ s: 'rect', x, y, w, h, t }, o);
  const C = (x, y, rx, ry, x2, y2, rx2, ry2, t, o) => Object.assign({ s: 'cres', x, y, rx, ry, x2, y2, rx2, ry2, t }, o);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const hump = (z, a, b) => { if (z < a || z > b) return 0; const m = (a + b) / 2, h = (b - a) / 2; return Math.sqrt(Math.max(0, 1 - ((z - m) / h) ** 2)); };
  const inz = (z, a, b) => z >= a && z <= b;

  function boneE(p, x, y, rx, ry, cort, o) { p.push(E(x, y, rx, ry, 'bone', Object.assign({ e: .04 }, o))); p.push(E(x, y, Math.max(.001, rx - cort), Math.max(.001, ry - cort), 'marrow', Object.assign({ e: .15, tex: .15 }, o))); }
  function boneS(p, x1, y1, x2, y2, r, cort, o) { p.push(S(x1, y1, x2, y2, r, 'bone', Object.assign({ e: .06 }, o))); p.push(S(x1, y1, x2, y2, Math.max(.002, r - cort), 'marrow', Object.assign({ e: .2, tex: .15 }, o))); }

  // ---------- Anatomie-Vorlagen ----------
  const ANAT = {};

  ANAT.kopf = function (z, o) {
    const p = [];
    const k = Math.max(.18, Math.sqrt(Math.max(0, 1 - ((z - .45) / .62) ** 2)));
    const rx = .7 * k, ry = .86 * k;
    p.push(E(0, 0, rx + .085, ry + .085, 'skin', { e: .04 }));
    p.push(E(0, 0, rx + .055, ry + .055, 'bone', { e: .03 }));
    p.push(E(0, 0, rx + .035, ry + .035, 'marrow', { e: .2 }));
    p.push(E(0, 0, rx + .028, ry + .028, 'bone', { e: .04 }));
    p.push(E(0, 0, rx + .012, ry + .012, 'csf', { e: .04 }));
    p.push(E(0, 0, rx, ry, 'gm', { tex: .25, e: .03 }));
    // Sulci
    p.push(E(0, 0, rx, ry, 'csf', { e: .03, mask: { f: 14, th: .66, inner: .86 } }));
    if (z > .32) p.push(E(0, .02, rx * .74, ry * .8, 'wm', { e: .35, tex: .2 }));
    if (z < .3) {
      // Schädelbasis / hintere Schädelgrube
      p.push(E(0, .45 * k + .05, rx * .75, ry * .42, 'gm', { e: .1, tex: .25 }));
      p.push(E(0, .32, .05, .035, 'csf'));
      p.push(S(-.18, .05, -.42, .4, .055, 'bone', { e: .2 }));
      p.push(S(.18, .05, .42, .4, .055, 'bone', { e: .2 }));
      if (z < .24) { p.push(E(0, -.22, .09, .07, 'air', { e: .2 })); p.push(E(-.4, .32, .05, .05, 'air', { e: .5, mask: { f: 22, th: .45 } })); p.push(E(.4, .32, .05, .05, 'air', { e: .5, mask: { f: 22, th: .45 } })); }
      if (z < .22) { p.push(E(-.3, -.78, .13, .13, 'fluid', { e: .1 })); p.push(E(.3, -.78, .13, .13, 'fluid', { e: .1 })); p.push(E(-.3, -.78, .14, .14, 'fat', { e: .1, under: true })); }
    }
    if (inz(z, .26, .4)) {
      p.push(E(0, -.06, .12, .07, 'csf', { e: .3 }));
      p.push(E(0, .14, .17, .13, 'csf', { e: .2 }));
      p.push(E(0, .14, .13, .1, 'gm', { e: .15 }));
      p.push(E(-.32, -.02, .12, .03, 'csf', { e: .4, a: -20 }));
      p.push(E(.32, -.02, .12, .03, 'csf', { e: .4, a: 20 }));
    }
    const m0 = p.length;
    if (inz(z, .38, .58)) {
      p.push(E(-.24, -.02, .07, .14, 'gm', { e: .3 }));
      p.push(E(.24, -.02, .07, .14, 'gm', { e: .3 }));
      p.push(E(-.1, .16, .075, .08, 'gm', { e: .3 }));
      p.push(E(.1, .16, .075, .08, 'gm', { e: .3 }));
      p.push(E(0, .1, .014, .08, 'csf', { e: .3 }));
    }
    if (inz(z, .44, .74)) {
      const vk = hump(z, .44, .74);
      const vr = 1 + (o.vent || 0);
      p.push(E(-.1 * vr, -.12, .05 * vr * vk + .012, .24 * vk, 'csf', { a: 10, e: .2 }));
      p.push(E(.1 * vr, -.12, .05 * vr * vk + .012, .24 * vk, 'csf', { a: -10, e: .2 }));
      p.push(E(-.13 * vr, .3, .04 * vr * vk + .01, .1 * vk, 'csf', { a: -20, e: .3 }));
      p.push(E(.13 * vr, .3, .04 * vr * vk + .01, .1 * vk, 'csf', { a: 20, e: .3 }));
    }
    if (z > .4) p.push(S(0, -ry * .95, 0, -.3, .006, 'dura', { e: .5 }));
    if (z > .4) p.push(S(0, .42, 0, ry * .95, .006, 'dura', { e: .5 }));
    const sh = o.shift || 0;
    if (sh) for (let i = m0; i < p.length; i++) { const q = p[i]; if ('x' in q) q.x += sh * (1 - Math.abs(q.x)); if ('x1' in q) { q.x1 += sh * .6; q.x2 += sh * .6; } }
    return p;
  };

  ANAT.thorax = function (z, o) {
    const p = [];
    p.push(E(0, 0, .93, .66, 'skin', { e: .02 }));
    p.push(E(0, 0, .91, .64, 'fat', { e: .03 }));
    p.push(E(0, -.02, .86, .59, 'muscle', { e: .05 }));
    p.push(E(0, .02, .79, .52, 'fat', { e: .05 }));
    const kl = z < .18 ? .45 + z * 3 : 1;
    const dia = z > .68 ? clamp(1 - (z - .68) * 2.6, .12, 1) : 1;
    const lungR = (x) => E(x, .03 + (1 - dia) * .2, .33 * kl, .46 * kl * dia, 'lung', { e: .04, tex: .12 });
    p.push(lungR(-.37)); p.push(lungR(.37));
    // Lungengefäße
    const r = rng(42);
    for (let i = 0; i < 46; i++) {
      const side = i % 2 ? 1 : -1;
      const ang = r() * 6.283, rad = Math.sqrt(r()) * .85;
      const x = side * .37 + Math.cos(ang) * rad * .3 * kl + Math.sin(z * 9 + i) * .02;
      const y = .03 + (1 - dia) * .2 + Math.sin(ang) * rad * .44 * kl * dia;
      const rr = .006 + (1 - rad) * .018;
      p.push(E(x, y, rr, rr, 'blood', { e: .5 }));
    }
    p.push(E(0, -.04, .17, .42, 'fat', { e: .25 }));
    if (z < .45) { p.push(E(0, -.08, .075, .07, 'soft', { e: .1 })); p.push(E(0, -.08, .058, .052, 'air', { e: .1 })); }
    else if (z < .53) { p.push(E(-.09, .0, .035, .03, 'air', { e: .2 })); p.push(E(.09, .0, .035, .03, 'air', { e: .2 })); }
    p.push(E(.05, .22, .03, .028, 'soft', { e: .2 }));
    if (inz(z, .18, .3)) p.push(S(-.1, -.14, .12, .2, .075, 'blood', { e: .1 }));
    if (inz(z, .3, .66)) p.push(E(-.07, -.13, .085, .085, 'blood', { e: .1 }));
    if (z >= .27) p.push(E(.12, .27, .065, .065, 'blood', { e: .1 }));
    if (inz(z, .16, .52)) p.push(E(-.2, -.12, .045, .05, 'blood', { e: .15 }));
    if (inz(z, .36, .47)) {
      p.push(E(.07, -.16, .085, .075, 'blood', { e: .1 }));
      p.push(S(.02, -.12, -.24, -.02, .042, 'blood', { e: .2 }));
      p.push(S(.07, -.15, .23, -.02, .042, 'blood', { e: .2 }));
    }
    if (z > .47 && z < .94) {
      const kh = hump(z, .44, .97);
      p.push(E(.07, -.06, .29 * kh, .27 * kh, 'myo', { e: .08, a: -25 }));
      p.push(E(-.03, -.2 * kh, .13 * kh, .08 * kh, 'blood', { e: .2 }));
      p.push(E(.17, -.04, .1 * kh, .12 * kh, 'blood', { e: .2, a: -25 }));
      p.push(E(-.17, .0, .09 * kh, .1 * kh, 'blood', { e: .2 }));
      if (z < .64) p.push(E(.04, .12, .11, .06, 'blood', { e: .2 }));
    }
    // Wirbelsäule
    boneE(p, 0, .42, .1, .09, .015);
    p.push(E(0, .56, .045, .04, 'csf', { e: .2 }));
    p.push(S(-.08, .58, .08, .58, .028, 'bone', { e: .2 }));
    p.push(S(0, .6, 0, .68, .025, 'bone', { e: .2 }));
    p.push(E(-.16, .58, .1, .07, 'muscle', { e: .2 })); p.push(E(.16, .58, .1, .07, 'muscle', { e: .2 }));
    // Rippen
    for (let i = 0; i < 9; i++) {
      const a = (-.25 + i * .2) * Math.PI + (z * .6);
      const x = Math.cos(a) * .82, y = Math.sin(a) * .56;
      if (y < -.5 && Math.abs(x) < .3) continue;
      p.push(E(x, y, .035, .022, 'bone', { e: .2, a: a * 57 + 90 }));
      p.push(E(-x, y, .035, .022, 'bone', { e: .2, a: -a * 57 - 90 }));
    }
    if (inz(z, .2, .85)) p.push(E(0, -.57, .07, .03, 'bone', { e: .2 }));
    if (z < .14) { boneS(p, -.12, -.56, -.72, -.42, .045, .015); boneS(p, .12, -.56, .72, -.42, .045, .015); }
    if (inz(z, .05, .55)) { p.push(S(-.78, .1, -.55, .5, .025, 'bone', { e: .3 })); p.push(S(.78, .1, .55, .5, .025, 'bone', { e: .3 })); }
    if (z > .7) {
      const s = clamp((z - .66) / .34, 0, 1);
      p.push(E(-.32, .08, .55 * s, .45 * s, 'liver', { e: .06, tex: .06 }));
      p.push(E(.38, -.1, .22 * s, .2 * s, 'soft', { e: .1 }));
      p.push(E(.38, -.16, .14 * s, .06 * s, 'air', { e: .2 }));
      p.push(E(.5, .3, .12 * s, .16 * s, 'spleen', { e: .1, a: -30 }));
    }
    return p;
  };

  function loop(p, x, y, r, gas, o) {
    p.push(E(x, y, r, r * .9, 'bowel', Object.assign({ e: .1 }, o)));
    p.push(E(x, y, r * .72, r * .64, gas ? 'air' : 'fluid', { e: .2, mask: gas ? null : null }));
  }

  ANAT.abdomen = function (z, o) {
    const p = [];
    p.push(E(0, 0, .93, .7, 'skin', { e: .02 }));
    p.push(E(0, 0, .91, .68, 'fat', { e: .03 }));
    p.push(E(0, .04, .84, .6, 'muscle', { e: .04 }));
    p.push(E(0, .04, .8, .56, 'fat', { e: .05 }));
    p.push(E(-.16, -.6, .13, .035, 'muscle', { e: .2 })); p.push(E(.16, -.6, .13, .035, 'muscle', { e: .2 }));
    boneE(p, 0, .4, .11, .1, .015);
    p.push(E(0, .56, .045, .04, 'csf', { e: .2 }));
    p.push(S(0, .6, 0, .7, .03, 'bone', { e: .2 }));
    p.push(E(-.2, .6, .13, .1, 'muscle', { e: .15 })); p.push(E(.2, .6, .13, .1, 'muscle', { e: .15 }));
    if (z > .4) { const ps = .04 + .07 * (z - .4) / .6; p.push(E(-.17, .36, ps, ps * 1.2, 'muscle', { e: .2 })); p.push(E(.17, .36, ps, ps * 1.2, 'muscle', { e: .2 })); }
    const sl = z < .15 ? .7 + 2 * z : Math.max(0, 1 - (z - .15) / .6);
    if (sl > .05) {
      p.push(E(-.34, -.02, .47 * sl, .5 * sl, 'liver', { e: .05, tex: .06, a: 12 }));
      if (inz(z, .1, .5)) { p.push(E(-.22, .05, .04, .035, 'blood', { e: .3 })); p.push(E(-.4, -.1, .025, .025, 'blood', { e: .3 })); }
    }
    if (inz(z, .35, .56) && !o.noGB) p.push(E(-.4, -.28, .075, .1, 'fluid', { e: .15, a: 30 }));
    if (z < .42) { const s = hump(z, -.2, .42); p.push(E(.3, -.24, .22 * s, .18 * s, 'soft', { e: .1 })); p.push(E(.3, -.24, .17 * s, .13 * s, 'fluid', { e: .2 })); p.push(E(.3, -.35, .12 * s, .04 * s, 'air', { e: .2 })); }
    if (z < .48) { const s = hump(z, -.25, .48); p.push(E(.55, .16, .15 * s, .25 * s, 'spleen', { e: .06, a: -30 })); }
    if (inz(z, .3, .46)) p.push(S(-.1, .06, .36, .02, .05, 'pancreas', { e: .2, tex: .2 }));
    if (inz(z, .22, .34)) { p.push(S(-.18, .2, -.12, .3, .01, 'soft', { e: .5 })); p.push(S(.18, .2, .12, .3, .01, 'soft', { e: .5 })); }
    if (inz(z, .28, .8) && !o.noKid) {
      const k = hump(z, .28, .8);
      [-1, 1].forEach(sd => {
        if (o.noKidSide === sd) return;
        p.push(E(sd * .38, .32, .11 * k, .15 * k, 'kidney', { e: .08, a: sd * -25 }));
        p.push(E(sd * .33, .29, .04 * k, .06 * k, 'fat', { e: .3, a: sd * -25 }));
      });
    }
    if (z < .9) p.push(E(.06, .25, .05, .05, 'blood', { e: .12 }));
    else { p.push(E(-.03, .26, .035, .035, 'blood', { e: .15 })); p.push(E(.1, .26, .035, .035, 'blood', { e: .15 })); }
    p.push(E(-.1, .22, .06, .045, 'blood', { e: .15 }));
    if (inz(z, .38, .9)) { p.push(E(.06, .08, .02, .02, 'blood', { e: .3 })); p.push(E(-.02, .08, .026, .026, 'blood', { e: .3 })); }
    if (z > .48) { loop(p, -.62, .0, .12, true); }
    if (z > .38) { loop(p, .66, .12, .09, true); }
    if (inz(z, .44, .6)) { p.push(S(-.5, -.42, .5, -.42, .1, 'bowel', { e: .1 })); p.push(S(-.5, -.42, .5, -.42, .07, 'air', { e: .2 })); }
    if (z > .42) {
      const r = rng(7 + Math.round(z * 3));
      for (let i = 0; i < 9; i++) {
        const x = -.35 + r() * .75, y = -.38 + r() * .4;
        loop(p, x + Math.sin(z * 8 + i) * .03, y, .06 + r() * .03, r() < .25);
      }
    }
    return p;
  };

  ANAT.becken = function (z, o) {
    const p = [];
    p.push(E(0, 0, .93, .7, 'skin', { e: .02 }));
    p.push(E(0, 0, .91, .68, 'fat', { e: .03 }));
    if (z > .25) { p.push(E(-.52, .38, .28, .2, 'muscle', { e: .1 })); p.push(E(.52, .38, .28, .2, 'muscle', { e: .1 })); }
    p.push(E(-.4, -.12, .12, .14, 'muscle', { e: .15 })); p.push(E(.4, -.12, .12, .14, 'muscle', { e: .15 }));
    if (z < .48) {
      [-1, 1].forEach(sd => { boneS(p, sd * .25, .38, sd * .74, -.12, .05 + .03 * (1 - z), .018); });
      const sw = .22 * (1 - z * .8);
      boneE(p, 0, .45, sw, .1, .02);
    }
    if (inz(z, .48, .82)) {
      [-1, 1].forEach(sd => {
        p.push(A(sd * .52, .1, .17, .04, sd > 0 ? 180 : -60, sd > 0 ? 300 : 60, 'bone', { e: .3 }));
        boneE(p, sd * .54, .1, .13, .13, .02);
      });
    }
    if (inz(z, .68, .95)) [-1, 1].forEach(sd => boneE(p, sd * .72, .06, .09, .12, .02));
    if (z > .8) [-1, 1].forEach(sd => boneS(p, sd * .28, -.4, sd * .04, -.5, .05, .018));
    if (inz(z, .42, .97)) { const k = hump(z, .4, 1); p.push(E(0, -.26, .23 * k, .19 * k, 'soft', { e: .05 })); p.push(E(0, -.26, .21 * k, .17 * k, 'fluid', { e: .1 })); }
    if (inz(z, .62, .92)) p.push(E(0, .1, .1, .08, o.female ? 'soft' : 'prost', { e: .15 }));
    if (z > .25) { p.push(E(0, .3, .08, .07, 'bowel', { e: .1 })); p.push(E(0, .3, .05, .045, 'air', { e: .2, mask: { f: 14, th: .4 } })); }
    if (z < .45) {
      const r = rng(19 + Math.round(z * 3));
      for (let i = 0; i < 7; i++) loop(p, -.4 + r() * .8, -.4 + r() * .35, .06 + r() * .03, r() < .2);
    }
    return p;
  };

  // LWS sagittal (z = links-rechts-Position); anterior = Bild links
  ANAT.lws = function (z, o) {
    const p = [];
    p.push(R(.05, 0, 2.1, 2.2, 'fat', { e: .02 }));
    p.push(R(-.75, 0, .5, 2.2, 'soft', { e: .05 }));
    p.push(R(.72, 0, .5, 2.2, 'muscle', { e: .05, tex: .15 }));
    const mid = Math.abs(z - .5) < .22;
    const lev = o.levels || ['BWK12', 'LWK1', 'LWK2', 'LWK3', 'LWK4', 'LWK5', 'SWK1'];
    for (let i = 0; i < 7; i++) {
      const yc = -1.02 + i * .33;
      const xo = -.08 + .05 * Math.sin((i - 1) / 6 * Math.PI);
      const h = i === 6 ? .3 : .24;
      p.push(R(xo - .1, yc, .4, h, 'bone', { e: .05 }));
      p.push(R(xo - .1, yc, .37, h - .03, 'marrow', { e: .1, tex: .2 }));
      if (i < 6) p.push(R(xo - .1, yc + .165, .38, .085, (o.deg && o.deg.includes(i)) ? 'discdeg' : 'disc', { e: .15 }));
      if (mid) { p.push(R(.42 + xo * .3, yc + .02, .24, .13, 'bone', { e: .2 })); p.push(R(.42 + xo * .3, yc + .02, .2, .09, 'marrow', { e: .3 })); }
      else { p.push(R(.25 + xo * .3, yc - .02, .16, .2, 'bone', { e: .2 })); p.push(E(.21 + xo * .3, yc + .17, .05, .07, 'fat', { e: .3 })); p.push(E(.2 + xo * .3, yc + .15, .018, .02, 'soft', { e: .3 })); }
    }
    if (mid) {
      p.push(R(.2, 0, .17, 2.2, 'csf', { e: .1 }));
      p.push(R(.18, -.82, .065, .5, 'cord', { e: .3 }));
      p.push(E(.18, -.54, .035, .06, 'cord', { e: .5 }));
      for (let k = 0; k < 4; k++) p.push(R(.15 + k * .025, -.1, .006, 1.6, 'soft', { e: .6 }));
      p.push(R(.31, 0, .04, 2.2, 'fat', { e: .4 }));
    }
    p.push(R(-.48, 0, .12, 2.2, 'blood', { e: .2 }));
    return p;
  };
  // Kardio-MRT-Werte (Cine-SSFP, LGE, T2-STIR, Perfusion)
  Object.assign(T.blood, { cine: .85, lge: .38, stir: .04, perf: .75 });
  Object.assign(T.myo, { cine: .22, lge: .04, stir: .3, perf: .42 });
  Object.assign(T.fat, { cine: .8, lge: .55, stir: .06, perf: .5 });
  Object.assign(T.lung, { cine: .05, lge: .03, stir: .02, perf: .03 });
  Object.assign(T.liver, { cine: .35, lge: .3, stir: .25, perf: .4 });
  Object.assign(T.fluid, { cine: .9, lge: .15, stir: .9, perf: .1 });
  Object.assign(T.muscle, { cine: .2, lge: .15, stir: .2, perf: .25 });
  Object.assign(T.dura, { cine: .1, lge: .2, stir: .1, perf: .1 });
  Object.assign(T.marrow, { cine: .7, lge: .5, stir: .1, perf: .4 });
  Object.assign(T.skin, { cine: .4, lge: .3, stir: .3, perf: .3 });
  T.scar = { ct: 50, ctv: 90, t1: .3, t2: .3, cine: .2, lge: .95, stir: .3, perf: .15, xr: .46 };
  T.myoedema = { ct: 45, t1: .35, t2: .55, cine: .26, lge: .1, stir: .78, perf: .42, xr: .46 };
  T.plaque = { ct: 40, ctv: 45, cta: 45, xr: .46 };
  T.calc = { ct: 900, ctv: 950, cta: 1000, xr: .9 };
  T.discdeg = { ct: 82, t1: .3, t2: .18, pdfs: .15, xr: .45 };
  T.edema = { ct: 30, t1: .25, t2: .72, flair: .75, dwi: .45, adc: .7, pdfs: .88, t1km: .3, xr: .45 };

  // Knie sagittal, anterior = links
  ANAT.knie = function (z, o) {
    const p = [];
    p.push(R(0, 0, 2.2, 2.2, 'fat', { e: .02 }));
    p.push(E(.6, .4, .28, .6, 'muscle', { e: .1, tex: .15 }));
    p.push(E(.45, -.75, .3, .4, 'muscle', { e: .1, tex: .15 }));
    p.push(E(-.3, -.55, .07, .14, 'fluid', { e: .5 }));
    p.push(E(.05, -.12, .44, .34, 'cart', { e: .04 }));
    boneS(p, .08, -1.2, .05, -.4, .23, .03);
    boneE(p, .05, -.13, .41, .31, .03);
    p.push(R(.02, .55, .82, .32, 'cart', { e: .05 }));
    p.push(R(.02, .58, .78, .3, 'bone', { e: .05 }));
    p.push(R(.02, .6, .75, .28, 'marrow', { e: .1, tex: .15 }));
    boneS(p, .06, .7, .04, 1.3, .25, .03);
    if (!o.noPatella) boneE(p, -.6, -.32, .1, .21, .025, { a: -12 });
    p.push(S(-.56, -.12, -.36, .4, .025, 'tendon', { e: .3 }));
    p.push(S(-.5, -.95, -.62, -.55, .03, 'tendon', { e: .3 }));
    p.push(E(-.33, .14, .2, .16, 'fat', { e: .15 }));
    p.push(E(.5, -.1, .03, .07, 'blood', { e: .3 }));
    const med = z < .38, lat = z > .62;
    if (med || lat) {
      p.push(E(-.28, .36, .09, .04, 'tendon', { e: .1 }));
      p.push(E(.31, .36, med ? .13 : .09, .055, 'tendon', { e: .1 }));
    }
    if (inz(z, .4, .6)) { p.push(E(.12, .05, .2, .2, 'fat', { e: .3 })); }
    if (inz(z, .4, .6) && !o.acl) p.push(S(.14, -.12, -.16, .37, .028, 'tendon', { e: .25 }));
    if (inz(z, .38, .58)) { p.push(S(-.04, -.16, .18, .1, .033, 'tendon', { e: .25 })); p.push(S(.18, .1, .26, .38, .033, 'tendon', { e: .25 })); }
    return p;
  };

  // Schulter coronal (rechts), lateral = Bild links
  ANAT.schulter = function (z, o) {
    const p = [];
    p.push(R(0, 0, 2.2, 2.2, 'fat', { e: .02 }));
    p.push(E(-.4, .15, .32, .75, 'muscle', { e: .08, tex: .15 }));
    p.push(E(.55, .35, .35, .45, 'muscle', { e: .1, tex: .15 }));
    p.push(E(.5, -.32, .35, .11, 'muscle', { e: .1, tex: .15 }));
    p.push(E(-.08, .1, .34, .34, 'cart', { e: .05 }));
    boneE(p, -.08, .1, .32, .32, .025);
    boneS(p, .0, .3, .05, 1.2, .2, .03);
    p.push(E(.29, .1, .07, .2, 'cart', { e: .1 }));
    boneE(p, .36, .1, .07, .22, .02);
    boneS(p, .42, .1, .8, .6, .1, .02);
    p.push(E(.3, -.12, .04, .04, 'tendon', { e: .2 })); p.push(E(.3, .32, .04, .04, 'tendon', { e: .2 }));
    boneS(p, -.42, -.48, .25, -.42, .065, .02);
    boneS(p, .32, -.44, .85, -.5, .07, .02);
    if (!o.sspTear) {
      p.push(S(.2, -.3, -.12, -.27, .038, 'tendon', { e: .25 }));
      p.push(S(-.12, -.27, -.37, -.13, .038, 'tendon', { e: .25 }));
    }
    p.push(S(-.35, -.36, .1, -.36, .008, 'fat', { e: .5 }));
    return p;
  };

  // ---------- Röntgen ----------
  ANAT.xthorax = function (v, o) {
    const p = [];
    if (v === 'lat') {
      p.push(E(0, .05, .8, .95, 'soft', { e: .05 }));
      p.push(E(.02, -.05, .55, .65, 'lung', { e: .08 }));
      p.push(E(-.18, .32, .32, .3, 'soft', { e: .2 }));
      p.push(R(.62, 0, .16, 2, 'bone', { e: .1, add: -.2 }));
      for (let i = 0; i < 10; i++) p.push(R(.62, -.85 + i * .19, .15, .13, 'bone', { e: .1, add: .05 }));
      p.push(R(-.7, -.1, .07, .8, 'bone', { e: .2, add: -.25 }));
      p.push(E(0, .78, .7, .18, 'soft', { e: .2 }));
      return p;
    }
    p.push(E(0, .05, .98, 1.05, 'soft', { e: .05 }));
    [-1, 1].forEach(sd => {
      p.push(E(sd * .39, -.05, .29, .62, 'lung', { e: .07, tex: .1 }));
      for (let i = 0; i < 10; i++) {
        const y = -.58 + i * .12;
        p.push(A(sd * -.02, y + .5, .58, .035, sd > 0 ? 270 + 5 : 205, sd > 0 ? 335 : 265, 'bone', { e: .4, add: .2 }));
      }
      p.push(S(sd * .08, -.66, sd * .62, -.74, .035, 'bone', { e: .3, add: .3 }));
      p.push(E(sd * .48, .66 - (sd > 0 ? 0 : .05), .4, .17, 'soft', { e: .06 }));
    });
    p.push(R(0, -.3, .2, .8, 'soft', { e: .15 }));
    p.push(R(0, -.32, .06, .6, 'air', { e: .4, add: -.08 }));
    p.push(E(.1, .3, .3 * (o.cardio || 1), .24, 'soft', { e: .08 }));
    p.push(E(.14, -.36, .065, .05, 'soft', { e: .2 }));
    p.push(E(-.13, -.04, .05, .07, 'soft', { e: .4, add: .03 })); p.push(E(.14, -.06, .05, .07, 'soft', { e: .4, add: .03 }));
    p.push(R(0, .1, .1, 2, 'bone', { e: .2, add: .12 }));
    p.push(E(.35, .68, .07, .045, 'air', { e: .3, add: -.2 }));
    return p;
  };

  ANAT.xhand = function (v, o) {
    const p = [];
    const lat = v === 'lat';
    p.push(E(0, .1, lat ? .42 : .55, 1.25, 'soft', { e: .05 }));
    if (lat) {
      boneS(p, .0, 1.3, .0, .08, .14, .03);
      p.push(E(.0, -.06, .12, .1, 'bone', { e: .2, add: 0 }));
      p.push(E(.02, -.24, .12, .1, 'bone', { e: .2 }));
      boneS(p, .02, -.35, .06, -1.2, .07, .02);
      return p;
    }
    boneS(p, -.18, 1.3, -.17, .12, .15, .035);
    p.push(E(-.17, .06, .2, .09, 'bone', { e: .2 }));
    p.push(E(-.17, .06, .17, .07, 'marrow', { e: .3 }));
    boneS(p, .2, 1.3, .2, .14, .075, .02);
    p.push(E(.22, .08, .07, .06, 'bone', { e: .2 }));
    const c1 = [[-.28, -.12, .08, .06, -30], [-.1, -.13, .08, .07, 0], [.07, -.12, .06, .06, 0], [.18, -.12, .05, .05, 0]];
    const c2 = [[-.3, -.3, .07, .06, 0], [-.14, -.3, .07, .07, 0], [.0, -.3, .07, .08, 0], [.15, -.29, .07, .07, 0]];
    c1.concat(c2).forEach(c => p.push(E(c[0], c[1], c[2], c[3], 'bone', { e: .25, a: c[4] })));
    for (let i = 0; i < 5; i++) {
      const x0 = -.36 + i * .17, x1 = -.48 + i * .22;
      boneS(p, x0, -.38, x1, -.95, .045, .015);
      if (i > 0) boneS(p, x1, -1.0, x1 - .02 + i * .01, -1.4, .035, .012);
    }
    return p;
  };

  ANAT.xosg = function (v, o) {
    const p = [];
    const lat = v === 'lat';
    p.push(R(0, -.2, lat ? .9 : .95, 2, 'soft', { e: .05 }));
    if (lat) {
      p.push(E(.1, .8, .6, .35, 'soft', { e: .1 }));
      boneS(p, -.02, -1.2, -.02, .15, .22, .035);
      boneS(p, .12, -1.2, .14, .25, .07, .02, { add: .1 });
      boneE(p, 0, .32, .23, .15, .03);
      boneE(p, .22, .62, .38, .17, .03, { a: -10 });
      return p;
    }
    boneS(p, -.08, -1.2, -.08, .12, .24, .04);
    boneS(p, -.29, .05, -.3, .38, .07, .02);
    boneS(p, .34, -1.2, .33, .3, .07, .02);
    boneE(p, .33, .36, .085, .12, .02);
    boneE(p, .0, .44, .24, .13, .03);
    return p;
  };

  ANAT.xbecken = function (v, o) {
    const p = [];
    p.push(E(0, .2, 1.05, 1.1, 'soft', { e: .05 }));
    boneE(p, 0, -.25, .2, .32, .03);
    [-1, 1].forEach(sd => {
      boneE(p, sd * .48, -.42, .36, .3, .035, { a: sd * -20 });
      p.push(A(sd * .3, .3, .26, .06, sd > 0 ? 200 : -20, sd > 0 ? 360 : 160, 'bone', { e: .3 }));
      p.push(E(sd * .27, .48, .12, .15, 'soft', { e: .15 }));
      p.push(A(sd * .27, .48, .15, .04, 0, 360, 'bone', { e: .3, add: 0 }));
      const sk = o.side === sd ? o.hip : null;
      boneE(p, sd * .5, .14, .15, .15, .025);
      if (sk !== 'neckfx') boneS(p, sd * .5, .14, sd * .66, .36, .085, .02);
      else { boneS(p, sd * .52, .17, sd * .58, .24, .08, .02); boneS(p, sd * .64, .3, sd * .69, .38, .085, .02); }
      boneE(p, sd * .74, .33, .085, .1, .02);
      boneS(p, sd * .68, .38, sd * .62, 1.2, .12, .03);
      p.push(E(sd * .58, .55, .05, .04, 'bone', { e: .3, add: .1 }));
    });
    return p;
  };

  ANAT.xknie = function (v, o) {
    const p = [];
    const lat = v === 'lat';
    p.push(R(0, 0, lat ? 1.1 : 1.2, 2.2, 'soft', { e: .05 }));
    if (lat) {
      boneS(p, .05, -1.2, .02, -.25, .2, .035);
      boneE(p, .02, -.1, .3, .22, .03);
      boneE(p, -.4, -.32, .09, .2, .025, { a: -10 });
      p.push(R(.0, .26, .65, .14, 'bone', { e: .1 }));
      boneS(p, .04, .3, .07, 1.2, .2, .035);
      boneE(p, .28, .38, .07, .08, .02, { add: .05 });
      return p;
    }
    boneS(p, 0, -1.2, 0, -.3, .21, .035);
    boneE(p, -.17, -.12, .2, .16, .03); boneE(p, .17, -.12, .2, .16, .03);
    p.push(E(0, -.2, .12, .16, 'bone', { e: .3, add: .05 }));
    const nm = o.jsnMed || 0;
    p.push(R(0, .2 - nm * .03, .72, .13, 'bone', { e: .1 }));
    p.push(R(0, .2 - nm * .03, .68, .1, 'marrow', { e: .2 }));
    boneS(p, 0, .25, 0, 1.2, .22, .035);
    boneE(p, .4, .34, .07, .08, .02);
    boneS(p, .42, .38, .4, 1.2, .045, .015);
    return p;
  };

  ANAT.xellenbogen = function (v, o) {
    const p = [];
    const lat = v === 'lat';
    p.push(R(0, 0, 1, 2.2, 'soft', { e: .05 }));
    if (lat) {
      const k = o.child ? 1 : 0;
      boneS(p, .02 + (o.supra || 0), -1.2, .0, -.12, .17, .035);
      boneE(p, -.02 + (o.supra || 0) * 1.4, .02, .17 - k * .05, .17 - k * .05, .03);
      if (k) boneE(p, -.12 + (o.supra || 0) * 1.6, .05, .06, .06, .015);
      p.push(E(-.22, -.2, .045, .14, 'fat', { e: .3 }));
      boneE(p, .18, .02, .12, .1, .03);
      boneS(p, .15, .1, .25, 1.2, .1, .025);
      boneS(p, -.05, .2, -.15, 1.2, .09, .025);
      boneE(p, -.02, .17, .1, .05, .025);
      return p;
    }
    boneS(p, 0, -1.2, 0, -.2, .18, .035);
    p.push(E(0, -.08, .36, .1, 'bone', { e: .15 }));
    boneE(p, -.2, .1, .1, .08, .02); boneS(p, -.2, .15, -.22, 1.2, .08, .02);
    boneE(p, .12, .12, .14, .1, .025); boneS(p, .1, .2, .12, 1.2, .08, .02);
    return p;
  };

  ANAT.xschulter = function (v, o) {
    const p = [];
    p.push(R(0, 0, 2.2, 2.2, 'soft', { e: .05 }));
    p.push(E(.55, .25, .45, .7, 'lung', { e: .15, add: 0 }));
    const lux = o.lux;
    const hx = lux ? .12 : -.18, hy = lux ? .38 : .05;
    boneE(p, .3, .05, .07, .2, .025);
    p.push(S(.3, .2, .55, .9, .14, 'bone', { e: .4, add: .1 }));
    boneS(p, -.35, -.4, .25, -.35, .07, .02);
    boneS(p, .25, -.45, .9, -.55, .065, .02);
    p.push(S(.3, -.15, .1, -.25, .05, 'bone', { e: .3, add: .1 }));
    boneE(p, hx, hy, .3, .3, .03);
    boneS(p, hx - .05, hy + .2, hx - .12, 1.3, .17, .035);
    for (let i = 0; i < 5; i++) p.push(A(.9, -.2 + i * .25, .5, .04, 160, 240, 'bone', { e: .4, add: .15 }));
    return p;
  };

  ANAT.xabdomen = function (v, o) {
    const p = [];
    p.push(E(0, 0, 1, 1.1, 'soft', { e: .05 }));
    boneS(p, 0, -1.1, 0, .6, .1, .02, { add: .1 });
    [-1, 1].forEach(sd => boneE(p, sd * .55, .55, .35, .25, .03, { a: sd * -20 }));
    p.push(E(-.15, .1, .06, .55, 'muscle', { e: .5, add: .02 })); p.push(E(.15, .1, .06, .55, 'muscle', { e: .5, add: .02 }));
    p.push(E(-.5, -.7, .45, .3, 'liver', { e: .2, add: .03 }));
    if (!o.ileus) {
      p.push(S(-.65, .3, -.65, -.4, .08, 'air', { e: .5, add: -.12, mask: { f: 10, th: .35 } }));
      p.push(S(-.6, -.45, .6, -.45, .08, 'air', { e: .5, add: -.12, mask: { f: 10, th: .35 } }));
      p.push(S(.65, -.45, .65, .3, .07, 'air', { e: .5, add: -.12, mask: { f: 10, th: .35 } }));
      p.push(E(.35, -.75, .1, .06, 'air', { e: .4, add: -.15 }));
    }
    return p;
  };


  // Herz-Kurzachse (MRT), z 0 = Basis, 1 = Apex; Septum = Bild links, anterior = oben
  function heartK(z) { return Math.max(.25, 1 - .62 * Math.pow(z, 1.7)); }
  ANAT.herzsax = function (z, o) {
    const p = [], k = heartK(z), lv = o.lv || 1, wall = o.wall || 1, rv = o.rv || 1;
    p.push(E(0, .1, .97, .78, 'skin', { e: .03 }));
    p.push(E(0, .1, .94, .75, 'fat', { e: .04 }));
    p.push(E(0, .08, .88, .68, 'muscle', { e: .06 }));
    p.push(E(-.64, .02, .4, .6, 'lung', { e: .08 }));
    p.push(E(.7, .02, .38, .6, 'lung', { e: .08 }));
    if (z > .45) p.push(E(-.45, .82, .5, .22, 'liver', { e: .1 }));
    const pk = k * Math.max(lv * .9, 1);
    p.push(E(-.06 + .05 * (1 - k), .02, .44 * pk + .015, .3 * pk + .015, 'dura', { e: .05 }));
    p.push(E(-.06 + .05 * (1 - k), .02, .44 * pk, .3 * pk, 'fat', { e: .06 }));
    if (o.effusion) p.push(E(-.06 + .05 * (1 - k), .02, .44 * pk, .3 * pk, 'fluid', { e: .06, mask: { f: 1, th: -1, inner: 1 - o.effusion } }));
    const rk = Math.max(.2, k * (z < .85 ? 1 : .6));
    p.push(E(-.23, -.02, .21 * rk * rv, .19 * rk * rv, 'myo', { e: .1 }));
    p.push(E(-.24, -.02, .185 * rk * rv, .165 * rk * rv, 'blood', { e: .12 }));
    const ro = (.16 * lv + .06 * wall) * k, ri = .16 * lv * k;
    p.push(E(.1, .02, ro, ro, 'myo', { e: .08 }));
    p.push(E(.1, .02, ri, ri, 'blood', { e: .1 }));
    if (inz(z, .25, .75)) { p.push(E(.19, .1, .03 * k + .01, .03 * k + .01, 'myo', { e: .3 })); p.push(E(.05, .15, .03 * k + .01, .03 * k + .01, 'myo', { e: .3 })); }
    if (z < .12) { p.push(E(.0, -.35, .09, .09, 'blood', { e: .2 })); }
    return p;
  };
  // Koronar-CTA, gestreckte curved-MPR; z = Rotationswinkel
  ANAT.koro = function (z, o) {
    const p = [];
    p.push(R(0, 0, 2.2, 2.2, 'fat', { e: .02, tex: .1 }));
    p.push(R(0, .62, 2.2, .7, 'myo', { e: .05, tex: .1 }));
    p.push(R(0, -.75, 2.2, .5, 'lung', { e: .05 }));
    p.push(S(-1.15, 0, 1.15, 0, .085, 'soft', { e: .2 }));
    p.push(S(-1.15, 0, -.3, 0, .055, 'blood', { e: .25 }));
    p.push(S(-.3, 0, .4, 0, .047, 'blood', { e: .25 }));
    p.push(S(.4, 0, 1.15, 0, .036, 'blood', { e: .25 }));
    const a = z * 6.283;
    p.push(S(-.45, 0, -.75, -.45 * Math.cos(a), .026, 'blood', { e: .3 }));
    p.push(S(.25, 0, .55, .45 * Math.sin(a + 1), .022, 'blood', { e: .3 }));
    p.push(E(-1.05, 0, .14, .14, 'blood', { e: .1 }));
    return p;
  };

  const REG = {
    kopf: { anat: 'kopf', fov: 230, label: 'CT/MRT Kopf' },
    thorax: { anat: 'thorax', fov: 380 },
    abdomen: { anat: 'abdomen', fov: 400 },
    becken: { anat: 'becken', fov: 400 },
    lws: { anat: 'lws', fov: 320 },
    knie: { anat: 'knie', fov: 160 },
    schulter: { anat: 'schulter', fov: 180 },
    xthorax: { anat: 'xthorax', fov: 420, xr: true },
    xhand: { anat: 'xhand', fov: 140, xr: true },
    xosg: { anat: 'xosg', fov: 170, xr: true },
    xbecken: { anat: 'xbecken', fov: 380, xr: true },
    xknie: { anat: 'xknie', fov: 220, xr: true },
    xellenbogen: { anat: 'xellenbogen', fov: 150, xr: true },
    xschulter: { anat: 'xschulter', fov: 240, xr: true },
    xabdomen: { anat: 'xabdomen', fov: 420, xr: true },
    herzsax: { anat: 'herzsax', fov: 320 },
    koro: { anat: 'koro', fov: 90 }
  };

  // ---------- Rasterung ----------
  const SIZE = 256;
  function bbox(pr) {
    let m;
    switch (pr.s) {
      case 'e': m = Math.max(pr.rx, pr.ry) * (1 + (pr.e || .08)); return [pr.x - m, pr.y - m, pr.x + m, pr.y + m];
      case 'seg': m = pr.r * (1 + (pr.e || .08)); return [Math.min(pr.x1, pr.x2) - m, Math.min(pr.y1, pr.y2) - m, Math.max(pr.x1, pr.x2) + m, Math.max(pr.y1, pr.y2) + m];
      case 'arc': m = pr.r + pr.w; return [pr.x - m, pr.y - m, pr.x + m, pr.y + m];
      case 'rect': m = Math.hypot(pr.w, pr.h) / 2 * 1.1; return [pr.x - m, pr.y - m, pr.x + m, pr.y + m];
      case 'cres': m = Math.max(pr.rx, pr.ry) * 1.1; return [pr.x - m, pr.y - m, pr.x + m, pr.y + m];
    }
    return [-1, -1, 1, 1];
  }
  function sstep(d, e) { if (d >= 1) return 0; const t = (1 - d) / Math.max(e, 1e-3); return t >= 1 ? 1 : t * t * (3 - 2 * t); }
  function alphaAt(pr, x, y) {
    const e = pr.e == null ? .08 : pr.e;
    switch (pr.s) {
      case 'e': {
        let dx = x - pr.x, dy = y - pr.y;
        if (pr.a) { const c = Math.cos(pr.a * Math.PI / 180), s = Math.sin(pr.a * Math.PI / 180); const rx = dx * c + dy * s; dy = -dx * s + dy * c; dx = rx; }
        const d = Math.sqrt((dx / pr.rx) ** 2 + (dy / pr.ry) ** 2);
        let a = sstep(d, e);
        if (a > 0 && pr.mask && pr.mask.inner != null && d < pr.mask.inner) a = 0;
        return a;
      }
      case 'seg': {
        const vx = pr.x2 - pr.x1, vy = pr.y2 - pr.y1, l2 = vx * vx + vy * vy || 1e-6;
        const t = clamp(((x - pr.x1) * vx + (y - pr.y1) * vy) / l2, 0, 1);
        const d = Math.hypot(x - (pr.x1 + t * vx), y - (pr.y1 + t * vy)) / pr.r;
        return sstep(d, e);
      }
      case 'arc': {
        const dx = x - pr.x, dy = y - pr.y;
        let ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang < 0) ang += 360;
        let a0 = pr.a0, a1 = pr.a1; while (a0 < 0) { a0 += 360; a1 += 360; }
        let ok = (ang >= a0 && ang <= a1) || (ang + 360 >= a0 && ang + 360 <= a1);
        if (!ok) return 0;
        const d = Math.abs(Math.hypot(dx, dy) - pr.r) / (pr.w / 2);
        // weiche Enden
        const span = a1 - a0; let pos = ang >= a0 ? ang - a0 : ang + 360 - a0; const endf = clamp(Math.min(pos, span - pos) / Math.max(span * .12, 1), 0, 1);
        return sstep(d, e) * endf;
      }
      case 'rect': {
        let dx = x - pr.x, dy = y - pr.y;
        if (pr.a) { const c = Math.cos(pr.a * Math.PI / 180), s = Math.sin(pr.a * Math.PI / 180); const rx = dx * c + dy * s; dy = -dx * s + dy * c; dx = rx; }
        const d = Math.max(Math.abs(dx) / (pr.w / 2), Math.abs(dy) / (pr.h / 2));
        return sstep(d, e);
      }
      case 'cres': {
        const d1 = Math.sqrt(((x - pr.x) / pr.rx) ** 2 + ((y - pr.y) / pr.ry) ** 2);
        const d2 = Math.sqrt(((x - pr.x2) / pr.rx2) ** 2 + ((y - pr.y2) / pr.ry2) ** 2);
        return sstep(d1, e) * (1 - sstep(d2, e));
      }
    }
    return 0;
  }

  function lesionScale(l, z) {
    if (!l.z) return 1;
    const [a, b] = l.z;
    if (z < a - 1e-6 || z > b + 1e-6) return 0;
    if (l.flat) return 1;
    return Math.max(.35, hump(z, a - (b - a) * .15, b + (b - a) * .15));
  }
  function scaled(l, k) {
    if (k === 1) return l;
    const c = Object.assign({}, l);
    if (c.s === 'e') { c.rx *= k; c.ry *= k; }
    else if (c.s === 'seg') c.r *= k;
    else if (c.s === 'cres') { c.rx *= k; c.ry *= k; c.rx2 *= k; c.ry2 *= k; }
    return c;
  }

  function lesionsFor(img, z, view) {
    const out = [];
    (img.les || []).forEach(l => {
      if (l.view && l.view !== view) return;
      if (l.series && img._series && !l.series.includes(img._series)) return;
      if (l.lv) { if (z < (l.z ? l.z[0] : 0) - 1e-6 || z > (l.z ? l.z[1] : 1) + 1e-6) return; const kk = heartK(z) * (l.lvs || 1), c = Object.assign({}, l); ['r', 'w', 'rx', 'ry'].forEach(q => { if (c[q] != null) c[q] *= kk; }); if (c.lvx != null) { c.x = .1 + (c.lvx) * kk; c.y = .02 + c.lvy * kk; } out.push(c); return; }
      const k = lesionScale(l, z);
      if (k > 0) out.push(scaled(l, k));
    });
    return out;
  }

  function renderValues(img, idx, series) {
    const reg = REG[img.reg];
    const n = img.views ? img.views.length : (img.n || 24);
    const z = img.views ? 0 : (n === 1 ? .5 : (img.z0 != null ? img.z0 : 0) + idx / (n - 1) * ((img.z1 != null ? img.z1 : 1) - (img.z0 != null ? img.z0 : 0)));
    const view = img.views ? img.views[idx] : null;
    const opt = img.opt || {};
    img._series = series;
    let prims = ANAT[reg.anat](view || z, opt);
    if (img.flip) prims = prims.map(p => flipX(p));
    prims = prims.concat(lesionsFor(img, z, view));
    const buf = new Float32Array(SIZE * SIZE);
    const base = tv(T.air, series);
    buf.fill(base);
    const seed = (img.seed || 3) + idx * 17;
    for (const pr of prims) {
      const tt = pr.v ? Object.assign({}, T[pr.t] || {}, pr.v) : T[pr.t];
      if (!tt) continue;
      let val = tv(tt, series);
      const [bx0, by0, bx1, by1] = bbox(pr);
      const px0 = clamp(Math.floor((bx0 + 1) / 2 * SIZE), 0, SIZE - 1), px1 = clamp(Math.ceil((bx1 + 1) / 2 * SIZE), 0, SIZE - 1);
      const py0 = clamp(Math.floor((by0 + 1) / 2 * SIZE), 0, SIZE - 1), py1 = clamp(Math.ceil((by1 + 1) / 2 * SIZE), 0, SIZE - 1);
      const range = reg.xr ? 1 : (series.startsWith('ct') ? 100 : .25);
      for (let py = py0; py <= py1; py++) {
        const y = py / SIZE * 2 - 1 + 1 / SIZE;
        for (let px = px0; px <= px1; px++) {
          const x = px / SIZE * 2 - 1 + 1 / SIZE;
          let a = alphaAt(pr, x, y);
          if (a <= 0) continue;
          if (pr.mask) { const nv = vnoise(x * pr.mask.f + 11, y * pr.mask.f + 5, seed + 1); a *= clamp((nv - pr.mask.th) / .1, 0, 1); if (a <= 0) continue; }
          if (pr.op != null) a *= pr.op;
          const i = py * SIZE + px;
          if (pr.add != null && reg.xr) { buf[i] += a * (val * 0 + pr.add + (pr.t === 'bone' ? 0 : 0)); continue; }
          let v = val;
          if (pr.tex) v += (fbm(x * 6, y * 6, seed + 3) - .5) * pr.tex * range;
          buf[i] = buf[i] * (1 - a) + v * a;
        }
      }
    }
    // Rauschen
    const amp = reg.xr ? .012 : (series.startsWith('ct') ? 7 : .03);
    const r = rng(seed * 31 + 7);
    for (let i = 0; i < buf.length; i++) buf[i] += (r() + r() + r() - 1.5) * amp;
    return buf;
  }

  function flipX(p) {
    const c = Object.assign({}, p);
    if ('x' in c) c.x = -c.x;
    if ('x1' in c) { c.x1 = -c.x1; c.x2 = -c.x2; }
    if ('x2' in c && c.s === 'cres') c.x2 = -p.x2;
    if (c.a) c.a = -c.a;
    if (c.s === 'arc') { const a0 = 180 - p.a1, a1 = 180 - p.a0; c.a0 = a0; c.a1 = a1; }
    return c;
  }

  const WIN = {
    koro: [250, 900],
    hirn: [40, 80], subdural: [70, 220], weichteil: [50, 400], lunge: [-600, 1500], knochen: [500, 2000], leber: [70, 170], angio: [150, 700]
  };

  function toImageData(ctx, buf, series, xr, wl) {
    const id = ctx.createImageData(SIZE, SIZE);
    const d = id.data;
    const [c, w] = wl;
    const lo = c - w / 2;
    for (let i = 0; i < buf.length; i++) {
      let g = (buf[i] - lo) / w;
      g = g < 0 ? 0 : g > 1 ? 1 : g;
      const v = g * 255 | 0;
      d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    return id;
  }

  function defaultWL(img, series) {
    if (series.startsWith('ct')) return (WIN[img.win] || WIN.weichteil).slice();
    if (REG[img.reg].xr) return [.5, 1];
    return [.5, 1.05];
  }

  window.RTEngine = { T, REG, WIN, SIZE, renderValues, toImageData, defaultWL, E, S, A, R, C };
})();
