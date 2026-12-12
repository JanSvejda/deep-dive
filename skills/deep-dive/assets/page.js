// deep-dive house style: the page's own interactions, driven by markup only.
//  - pre-questions (.pq[data-pq]) with the answer in the matching .reveal[data-reveal][data-ok]
//  - step-through stories (.stepper with .st-step, .st-dot[data-go], .st-prev/.st-next/.st-all)
//  - step animations of small examples (figure.anim with data-show/-dim/-hot/-move)
// Pages write markup as in assets/template.html and need no script of their own.
(function () {
  // ---------- pre-questions: commit a guess, reveal inside the matching idea ----------
  var guesses = {};
  var key = 'dd-guesses:' + location.pathname;
  try { guesses = JSON.parse(sessionStorage.getItem(key) || '{}'); } catch (e) {}
  function renderReveal(q) {
    var box = document.querySelector('.reveal[data-reveal="' + q + '"]');
    if (!box) return;
    if (!box.hasAttribute('data-answer')) box.setAttribute('data-answer', box.innerHTML);
    var g = guesses[q], ok = box.getAttribute('data-ok');
    var head = g ? (g === ok ? '<b>Your guess was right.</b> ' : '<b>You guessed differently.</b> ')
                 : '<b>Guess ' + q.replace(/\D/g, '') + ':</b> ';
    box.innerHTML = head + box.getAttribute('data-answer');
    box.hidden = false;
  }
  document.querySelectorAll('.pq[data-pq]').forEach(function (pq) {
    var q = pq.getAttribute('data-pq');
    pq.querySelectorAll('.opt').forEach(function (b) {
      b.setAttribute('aria-pressed', guesses[q] === b.getAttribute('data-v') ? 'true' : 'false');
      b.addEventListener('click', function () {
        guesses[q] = b.getAttribute('data-v');
        pq.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        try { sessionStorage.setItem(key, JSON.stringify(guesses)); } catch (e) {}
        renderReveal(q);
      });
    });
    renderReveal(q);
  });

  // ---------- step-through stories ----------
  document.querySelectorAll('.stepper').forEach(function (st) {
    var steps = st.querySelectorAll('.st-step'), dots = st.querySelectorAll('.st-dot');
    var prev = st.querySelector('.st-prev'), next = st.querySelector('.st-next'), all = st.querySelector('.st-all');
    var cur = 0, showAll = false;
    if (!steps.length) return;
    function go(i) {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach(function (s, k) { s.hidden = !showAll && k !== cur; });
      dots.forEach(function (d, k) { if (k === cur && !showAll) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
      if (prev) prev.disabled = showAll || cur === 0;
      if (next) next.disabled = showAll || cur === steps.length - 1;
    }
    if (prev) prev.addEventListener('click', function () { go(cur - 1); });
    if (next) next.addEventListener('click', function () { go(cur + 1); });
    function setAll(v) {
      showAll = v; st.classList.toggle('all', v);
      if (all) { all.setAttribute('aria-pressed', String(v)); all.textContent = v ? 'One at a time' : 'Show all'; }
    }
    dots.forEach(function (d) { d.addEventListener('click', function () { setAll(false); go(+d.getAttribute('data-go')); }); });
    if (all) all.addEventListener('click', function () { setAll(!showAll); go(cur); });
    if (!st.hasAttribute('tabindex')) st.setAttribute('tabindex', '0');
    st.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight');
    st.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1);
    });
    go(0);
  });

  // ---------- step animations: the reader advances them, never autoplay ----------
  function rng(v, k) {           // "a" = from step a on, "a-b" = steps a up to b-1
    if (v == null) return null;
    var p = v.split('-'), a = +p[0], b = p.length > 1 ? +p[1] : Infinity;
    return k >= a && k < b;
  }
  document.querySelectorAll('figure.anim').forEach(function (fig) {
    var caps = fig.querySelectorAll('.anim-cap li'), last = caps.length - 1, k = 0, timer = null;
    var back = fig.querySelector('[data-a="back"]'), next = fig.querySelector('[data-a="next"]'),
        play = fig.querySelector('[data-a="play"]'), num = fig.querySelector('.anim-n');
    if (last < 0 || !back || !next || !play) return;
    function set(i) {
      k = Math.max(0, Math.min(last, i));
      fig.querySelectorAll('[data-show]').forEach(function (el) { el.classList.toggle('off', !rng(el.getAttribute('data-show'), k)); });
      fig.querySelectorAll('[data-dim]').forEach(function (el) { el.classList.toggle('dim', !!rng(el.getAttribute('data-dim'), k)); });
      fig.querySelectorAll('[data-hot]').forEach(function (el) { el.classList.toggle('hot', !!rng(el.getAttribute('data-hot'), k)); });
      fig.querySelectorAll('[data-move]').forEach(function (el) {
        var pos = '0,0';
        el.getAttribute('data-move').split(' ').forEach(function (m) { var q = m.split(':'); if (+q[0] <= k) pos = q[1]; });
        var xy = pos.split(',');
        el.style.transform = 'translate(' + xy[0] + 'px,' + xy[1] + 'px)';
      });
      caps.forEach(function (li, j) { li.hidden = j !== k; });
      if (num) num.textContent = 'step ' + (k + 1) + ' of ' + (last + 1);
      back.disabled = k === 0; next.disabled = k === last;
      if (!timer) play.textContent = k === last ? 'Replay' : 'Play';
    }
    function stop() { clearInterval(timer); timer = null; set(k); }
    play.addEventListener('click', function () {
      if (timer) { stop(); return; }
      if (k === last) set(0);
      play.textContent = 'Pause';
      timer = setInterval(function () { if (k >= last) stop(); else set(k + 1); }, 1800);
    });
    back.addEventListener('click', function () { if (timer) stop(); set(k - 1); });
    next.addEventListener('click', function () { if (timer) stop(); set(k + 1); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { if (timer) stop(); set(k + 1); }
      else if (e.key === 'ArrowLeft') { if (timer) stop(); set(k - 1); }
    });
    fig.classList.add('anim-init'); set(0);
    requestAnimationFrame(function () { requestAnimationFrame(function () { fig.classList.remove('anim-init'); }); });
  });
})();
