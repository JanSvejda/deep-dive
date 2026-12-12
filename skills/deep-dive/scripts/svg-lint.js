// Geometry lint for inline SVG diagrams in an explainer page.
// Injected into the page by svg-lint.sh; runs in headless Chromium and writes a JSON
// report into <pre id="svg-lint-report">. Every step of every step animation
// (figure.anim) is checked, because a later step can move or reveal something into
// a place that was free before.
//
// Findings (all in SVG user units, so thresholds do not depend on screen size):
//   text-overlap      two labels overlap
//   text-on-edge      a label crosses the border of a box it is not inside
//   text-tight        a label is inside a box but closer than PAD to its border
//   text-on-line      a line or arrow runs through a label
//   line-crossing     two arrows/lines cross
//   box-overlap       two boxes overlap without one containing the other
//   too-close         two separate boxes are closer than GAP
//   clipped           something reaches outside the SVG's viewBox
//   text-small        a label renders below MIN_PX on screen at the checked width
//   text-on-gridline a label sits on a chart gridline without a halo
// An element (or group) marked data-lint-ok is skipped: use it only for overlaps that are
// the point of the picture, such as an arrow that crosses a "contract" boundary line.
// A label with a halo (paint-order: stroke and a stroke in the surface colour) may sit on
// gridlines.
// The lint waits for the page's web fonts: measured with a fallback font, a label can fit
// its box in the lint and overflow it in the browser.
function ddSvgLint() {
  var PAD = 4, GAP = 5, MIN_PX = 9;
  var out = [];

  function visible(el) {
    if (el.closest('[data-lint-ok]')) return false;
    for (var e = el; e && e.nodeType === 1; e = e.parentNode) {
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false;
      if (e.tagName === 'svg') break;
    }
    return true;
  }
  function inter(a, b) {
    var w = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1), h = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
    return w > 0 && h > 0 ? w * h : 0;
  }
  function contains(o, i, pad) {
    pad = pad || 0;
    return i.x1 >= o.x1 + pad && i.x2 <= o.x2 - pad && i.y1 >= o.y1 + pad && i.y2 <= o.y2 - pad;
  }
  function gap(a, b) {
    var dx = Math.max(0, Math.max(a.x1, b.x1) - Math.min(a.x2, b.x2));
    var dy = Math.max(0, Math.max(a.y1, b.y1) - Math.min(a.y2, b.y2));
    return Math.max(dx, dy);
  }
  function segBox(s, r) {  // Liang-Barsky: does segment s cross rect r?
    var t0 = 0, t1 = 1, dx = s.bx - s.ax, dy = s.by - s.ay;
    var p = [-dx, dx, -dy, dy], q = [s.ax - r.x1, r.x2 - s.ax, s.ay - r.y1, r.y2 - s.ay];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return false; }
      else { var t = q[i] / p[i]; if (p[i] < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 > t1) return false; }
    }
    return true;
  }
  function segSeg(a, b) {
    function o(px, py, qx, qy, rx, ry) { return (qx - px) * (ry - py) - (qy - py) * (rx - px); }
    var d1 = o(b.ax, b.ay, b.bx, b.by, a.ax, a.ay), d2 = o(b.ax, b.ay, b.bx, b.by, a.bx, a.by);
    var d3 = o(a.ax, a.ay, a.bx, a.by, b.ax, b.ay), d4 = o(a.ax, a.ay, a.bx, a.by, b.bx, b.by);
    return d1 * d2 < 0 && d3 * d4 < 0;
  }
  function near(a, b) {
    var pts = [[a.ax, a.ay], [a.bx, a.by]], qs = [[b.ax, b.ay], [b.bx, b.by]];
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++)
      if (Math.hypot(pts[i][0] - qs[j][0], pts[i][1] - qs[j][1]) < 4) return true;
    return false;
  }

  function lintSvg(svg, where) {
    var vb = svg.viewBox.baseVal, sr = svg.getBoundingClientRect();
    if (!vb || !vb.width || !sr.width) return;
    var k = vb.width / sr.width;   // screen px -> user units
    function box(el) {
      var r = el.getBoundingClientRect();
      return { x1: (r.left - sr.left) * k, y1: (r.top - sr.top) * k, x2: (r.right - sr.left) * k, y2: (r.bottom - sr.top) * k };
    }
    var texts = [], rects = [], segs = [];
    svg.querySelectorAll('text').forEach(function (t) {
      if (!visible(t) || !t.textContent.trim()) return;
      var b = box(t); var tcs = getComputedStyle(t);
      // measure the letters, not the font's line box: fonts differ a lot in ascent and descent,
      // and two stacked labels whose line boxes touch can still be far apart on screen
      var fsu = parseFloat(tcs.fontSize) * k, cy = (b.y1 + b.y2) / 2;
      if (b.y2 - b.y1 > fsu * 1.05) { b.y1 = cy - fsu * 0.52; b.y2 = cy + fsu * 0.52; } b.halo = /stroke/.test(tcs.paintOrder || '') && tcs.stroke !== 'none'; b.label = t.textContent.trim().slice(0, 40); b.px = parseFloat(getComputedStyle(t).fontSize) / k * (1 / 1);
      b.screenPx = parseFloat(getComputedStyle(t).fontSize) * (sr.width / vb.width);
      texts.push(b);
    });
    svg.querySelectorAll('rect, circle, ellipse').forEach(function (r) {
      if (!visible(r) || r.classList.contains('dbl')) return;  // inner rule of a doubled line
      var f = getComputedStyle(r).fill, s = getComputedStyle(r).stroke;
      if ((f === 'none' || f === 'transparent' || f === 'rgba(0, 0, 0, 0)') && (s === 'none')) return;  // hit areas
      var b = box(r); b.el = r; b.round = r.tagName !== 'rect';
      if (b.x2 - b.x1 < 3 || b.y2 - b.y1 < 3) return;  // stripes, ticks
      if (b.x2 - b.x1 > vb.width * 0.9 && b.y2 - b.y1 > vb.height * 0.9) return;  // full background
      b.label = r.tagName + ' ' + Math.round(b.x1) + ',' + Math.round(b.y1); b.fill = f === 'none' ? 'none' : f;
      rects.push(b);
    });
    svg.querySelectorAll('line').forEach(function (l) {
      if (!visible(l)) return;
      var m = l.getScreenCTM(), p = svg.createSVGPoint();
      p.x = l.x1.baseVal.value; p.y = l.y1.baseVal.value; var a = p.matrixTransform(m);
      p.x = l.x2.baseVal.value; p.y = l.y2.baseVal.value; var b = p.matrixTransform(m);
      var grid = /line|grid/.test(l.getAttribute('stroke') || '') && !l.closest('.edge');
      segs.push({ el: l, ax: (a.x - sr.left) * k, ay: (a.y - sr.top) * k, bx: (b.x - sr.left) * k, by: (b.y - sr.top) * k, grid: grid });
    });
    function add(kind, a, b) { out.push({ where: where, kind: kind, a: a, b: b || '' }); }

    texts.forEach(function (t, i) {
      if (t.screenPx < MIN_PX) add('text-small', t.label, t.screenPx.toFixed(1) + 'px on screen');
      if (t.x1 < -1 || t.y1 < -1 || t.x2 > vb.width + 1 || t.y2 > vb.height + 1) add('clipped', t.label);
      for (var j = i + 1; j < texts.length; j++) if (inter(t, texts[j]) > 2) add('text-overlap', t.label, texts[j].label);
      rects.forEach(function (r) {
        var a = inter(t, r);
        if (!a) return;
        var hl = r.fill === 'none' && (r.y2 - r.y1) <= (t.y2 - t.y1) + 10 && (r.x2 - r.x1) < (t.x2 - t.x1);
        if (hl) return;  // outline drawn around one word of the label
        if (contains(r, t)) { if (!r.round && !contains(r, t, PAD - 1) && (r.x2 - r.x1) < vb.width * 0.8) add('text-tight', t.label, r.label); }
        else if (!contains(t, r)) add('text-on-edge', t.label, r.label);
      });
      segs.forEach(function (s) {
        var r = { x1: t.x1 + 1, y1: t.y1 + 2, x2: t.x2 - 1, y2: t.y2 - 2 };
        // a filled shape drawn after the line and holding the label hides the line there
        var covered = rects.some(function (q) {
          return q.fill !== 'none' && contains(q, t) && (s.el.compareDocumentPosition(q.el) & Node.DOCUMENT_POSITION_FOLLOWING);
        });
        if (covered) return;
        if (segBox(s, r) && !(s.grid && t.halo)) add(s.grid ? 'text-on-gridline' : 'text-on-line', t.label);
      });
    });
    for (var i = 0; i < segs.length; i++) for (var j = i + 1; j < segs.length; j++) {
      if (segs[i].grid || segs[j].grid) continue;
      if (!near(segs[i], segs[j]) && segSeg(segs[i], segs[j])) add('line-crossing', 'segment ' + i, 'segment ' + j);
    }
    for (var a = 0; a < rects.length; a++) for (var b = a + 1; b < rects.length; b++) {
      var A = rects[a], B = rects[b];
      if (contains(A, B) || contains(B, A)) continue;
      if (inter(A, B) > 2) add('box-overlap', A.label, B.label);
      else { var g = gap(A, B); if (g > 0.5 && g < GAP - 0.01) add('too-close', A.label, B.label + ' (' + g.toFixed(1) + ')'); }
    }
  }

  function name(svg) { return (svg.getAttribute('aria-label') || svg.closest('[id]') && svg.closest('[id]').id || 'svg').slice(0, 60); }

  document.querySelectorAll('*').forEach(function (e) { e.style.transition = 'none'; });
  document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  document.querySelectorAll('svg').forEach(function (svg) {
    if (svg.closest('figure.anim') || svg.closest('button') || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width) return;
    if (svg.closest('[hidden]')) { var h = svg.closest('[hidden]'); h.hidden = false; lintSvg(svg, name(svg)); h.hidden = true; return; }
    lintSvg(svg, name(svg));
  });
  document.querySelectorAll('figure.anim').forEach(function (fig) {
    var svg = fig.querySelector('.anim-stage svg') || Array.prototype.filter.call(fig.querySelectorAll('svg'), function (x) { return !x.closest('button, .anim-ctl'); })[0], next = fig.querySelector('[data-a="next"]'), back = fig.querySelector('[data-a="back"]');
    if (!svg) return;
    var steps = fig.querySelectorAll('.anim-cap li').length;
    for (var i = 0; i < steps; i++) back && back.click();
    for (var s = 0; s < steps; s++) { lintSvg(svg, name(svg) + ' @ step ' + (s + 1)); next && next.click(); }
  });

  // one finding per (where-without-step, kind, a, b): report the first step it appears at
  var seen = {}, uniq = [];
  out.forEach(function (f) {
    var key = f.where.replace(/ @ step \d+$/, '') + '|' + f.kind + '|' + f.a + '|' + f.b;
    if (!seen[key]) { seen[key] = 1; uniq.push(f); }
  });
  var pre = document.createElement('pre'); pre.id = 'svg-lint-report';
  pre.textContent = JSON.stringify(uniq);
  document.body.appendChild(pre);
}
(function () {
  function go() {
    if (!document.fonts) return ddSvgLint();
    var fonts = [];
    document.fonts.forEach(function (f) { fonts.push(f.load().catch(function () {})); });
    Promise.all(fonts).then(function () { return document.fonts.ready; }).then(ddSvgLint, ddSvgLint);
  }
  // stylesheets (and with them the @font-face rules) are only all known after load
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
