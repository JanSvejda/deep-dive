// deep-dive house style: the section menu. Marks the section in view (aria-current), scrolls the
// phone menu to it, sizes step-animation drawings for the screen, adds the reference open/close
// button, and remembers where the reader stopped (browser storage only) to mark it on return.
(function () {
  var rail = document.querySelector('nav.dd-rail');
  if (!rail) return;
  var links = Array.prototype.slice.call(rail.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var key = 'dd-stopped:' + location.pathname + ':' + document.title;
  var stopped = null;
  try { stopped = localStorage.getItem(key); } catch (e) {}
  var note = rail.querySelector('.stopped-note');
  if (stopped && stopped !== targets[0].id) {
    links.forEach(function (a) { if (a.getAttribute('href') === '#' + stopped) a.classList.add('stopped'); });
    if (note) note.hidden = false;
  }
  function current() {
    if (window.scrollY < 40) return 0;
    var y = window.innerHeight * 0.3, cur = 0;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top <= y) cur = i; });
    return cur;
  }
  var last = -1, saveTimer = null;
  function update() {
    var c = current();
    if (c !== last) {
      links.forEach(function (a, i) { a.setAttribute('aria-current', i === c ? 'true' : 'false'); });
      if (window.innerWidth <= 1279) {
        var a = links[c];
        var left = a.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft - 16;
        rail.scrollTo({ left: Math.max(0, left), behavior: last === -1 ? 'auto' : 'smooth' });
      }
      last = c;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { try { localStorage.setItem(key, targets[c].id); } catch (e) {} }, 1500);
    }
    var mid = window.innerHeight * 0.45;
    document.querySelectorAll('.idea-block').forEach(function (b) {
      var r = b.getBoundingClientRect();
      b.classList.toggle('current', r.top < mid && r.bottom > mid);
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  // phones: a drawing shrinks to fit the screen, but only as far as its smallest label stays
  // at 9px or more; below that it keeps that width and scrolls sideways
  function smallestFont(svg) {
    var min = Infinity;
    svg.querySelectorAll('text').forEach(function (t) {
      var f = parseFloat(getComputedStyle(t).fontSize);
      if (f > 0 && f < min) min = f;
    });
    return min === Infinity ? 12 : min;
  }
  function sizeDrawings() {
    var narrow = window.innerWidth <= 560;
    document.querySelectorAll('figure.anim .anim-stage svg').forEach(function (svg) {
      var vb = svg.viewBox && svg.viewBox.baseVal;
      svg.style.minWidth = narrow && vb && vb.width ? Math.ceil(vb.width * 9 / smallestFont(svg)) + 'px' : '';
      // and on wide screens it grows at most a little past its drawn size
      svg.style.maxWidth = !narrow && vb && vb.width ? Math.round(vb.width * 1.9) + 'px' : '';
    });
  }
  sizeDrawings();
  window.addEventListener('resize', sizeDrawings);

  // reference: one button to open or close every part
  var refs = document.querySelectorAll('#reference details.ref');
  var intro = document.querySelector('#reference > p');
  if (refs.length >= 4 && intro) {
    var tools = document.createElement('div');
    tools.className = 'ref-tools';
    intro.parentNode.insertBefore(tools, intro);
    tools.appendChild(intro);
    var btn = document.createElement('button');
    btn.type = 'button';
    tools.appendChild(btn);
    function label() {
      var allOpen = Array.prototype.every.call(refs, function (d) { return d.open; });
      btn.textContent = allOpen ? 'Close all' : 'Open all';
      return allOpen;
    }
    btn.addEventListener('click', function () {
      var close = label();
      refs.forEach(function (d) { d.open = !close; });
      label();
    });
    refs.forEach(function (d) { d.addEventListener('toggle', label); });
    label();
  }
})();
