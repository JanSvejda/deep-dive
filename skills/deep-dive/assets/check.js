// deep-dive house style: the check layer. Commit-then-reveal questions with elaborated
// feedback (why the answer is right, and why the chosen wrong option is wrong), a
// self-explanation box whose model answer opens only after the reader wrote something,
// and a spaced re-check: when the reader comes back a day or more after answering, the
// page offers the same questions again, the ones missed last time first.
// State stays in this browser (localStorage); the page works the same without it.
(function () {
  var list = document.querySelector('.cq-list');
  var items = Array.prototype.slice.call(document.querySelectorAll('.cq'));
  var key = 'dd-check:' + location.pathname + ':' + document.title;
  var DAY = 864e5, MIN_GAP = 0.8 * DAY;
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
  items.forEach(function (cq, i) { if (!cq.dataset.id) cq.dataset.id = 'q' + (i + 1); });

  var answered = 0, correct = 0, res = {};
  var names = { '0': 'the whole picture' };
  function save() {
    try { localStorage.setItem(key, JSON.stringify({ last: Date.now(), res: res })); } catch (e) {}
  }
  items.forEach(function (cq) {
    var ok = cq.getAttribute('data-ok'), idea = cq.getAttribute('data-idea');
    cq.classList.add('i' + idea);
    cq.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (cq.dataset.done) return;
        cq.dataset.done = '1'; answered++;
        var v = b.getAttribute('data-v'), right = v === ok;
        if (right) correct++;
        res[cq.dataset.id] = right ? 1 : 0;
        cq.querySelectorAll('.opt').forEach(function (o) {
          o.disabled = true;
          if (o.getAttribute('data-v') === ok) o.classList.add('right');
          else if (o === b) o.classList.add('wrong');
        });
        var fb = cq.querySelector('.cq-fb');
        fb.querySelectorAll('.why-not').forEach(function (w) { w.hidden = w.getAttribute('data-v') !== v; });
        fb.insertAdjacentHTML('afterbegin', right ? '<b>Right.</b> ' : '<b>Not quite.</b> ');
        fb.hidden = false;
        if (answered === items.length) {
          save();
          var weak = items.filter(function (c) { return !res[c.dataset.id]; })
            .map(function (c) { var n = c.getAttribute('data-idea'); return names[n] || 'idea ' + n; })
            .filter(function (n, k, a) { return a.indexOf(n) === k; });
          var sc = document.getElementById('score');
          if (sc) {
            sc.textContent = correct + ' of ' + items.length + ' right.' +
              (weak.length ? ' Worth another look: ' + weak.join(', ') + '.' : '') +
              ' Open this page again in about a week: it will ask these questions once more, which keeps the ideas for longer than rereading.';
            sc.hidden = false;
          }
        }
      });
    });
  });

  // self-explanation: write first, then compare
  document.querySelectorAll('.selfx').forEach(function (box) {
    var ta = box.querySelector('textarea'), det = box.querySelector('details');
    if (!ta || !det) return;
    var sum = det.querySelector('summary'), label = sum.textContent;
    function lock() {
      var locked = ta.value.trim().length < 15;
      det.classList.toggle('locked', locked);
      sum.textContent = locked ? 'Write your answer first, then compare' : label;
      if (locked) det.open = false;
    }
    sum.addEventListener('click', function (e) { if (det.classList.contains('locked')) { e.preventDefault(); ta.focus(); } });
    ta.addEventListener('input', lock);
    lock();
  });

  // spaced re-check
  if (!saved || !saved.last || !list) return;
  var gap = Date.now() - saved.last;
  if (gap < MIN_GAP) return;
  var days = Math.max(1, Math.round(gap / DAY));
  var missed = items.filter(function (c) { return saved.res && saved.res[c.dataset.id] === 0; });
  var before = Object.keys(saved.res || {}).filter(function (k) { return saved.res[k]; }).length;
  var aside = document.createElement('aside');
  aside.className = 'revisit';
  aside.setAttribute('aria-label', 'Re-check');
  aside.innerHTML = '<p><b>You were here ' + (days === 1 ? 'a day' : days + ' days') + ' ago</b> and answered ' +
    before + ' of ' + items.length + ' check questions right. Answer them again before you reread anything: ' +
    'recalling after a gap of days is what keeps an idea for weeks.</p>' +
    '<p class="revisit-ctl"><button type="button" data-go>Answer again</button>' +
    '<button type="button" data-no>Not now</button></p>';
  var anchor = document.querySelector('.bluf') || document.querySelector('h1');
  if (anchor) anchor.insertAdjacentElement('afterend', aside);
  aside.querySelector('[data-no]').addEventListener('click', function () { aside.remove(); });
  aside.querySelector('[data-go]').addEventListener('click', function () {
    missed.slice().reverse().forEach(function (c) {
      list.insertBefore(c, list.firstChild);
      var q = c.querySelector('.pq-q');
      if (q && !c.querySelector('.missed')) q.insertAdjacentHTML('afterbegin', '<span class="missed">Missed last time</span> ');
    });
    aside.remove();
    var check = document.getElementById('check') || list;
    check.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var first = list.querySelector('.cq .opt');
    if (first) first.focus({ preventScroll: true });
  });
})();
