// deep-dive house style: keyboard navigation.
// Shortcuts (ignored while typing or with Ctrl/Alt/Cmd):
//   j / ]  next section     k / [  previous section     1-9  go to section N
//   t      back to the top  e      open or close all reference parts
//   d      dark / light theme    ?  list of shortcuts
// Inside a step animation: Left/Right step, Space play/pause, Home/End first/last step.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // ---------- theme ----------
  var theme = store.get('dd-theme');
  if (theme) doc.setAttribute('data-theme', theme);
  function toggleTheme() {
    var dark = doc.getAttribute('data-theme') ? doc.getAttribute('data-theme') === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    doc.setAttribute('data-theme', next); store.set('dd-theme', next);
    announce(next === 'dark' ? 'Dark theme' : 'Light theme');
  }

  // ---------- sheets in reading order ----------
  function sheets() {
    return Array.prototype.slice.call(document.querySelectorAll('.wrap > header, .wrap > section, #ideas > .idea-block'));
  }
  var railTargets = Array.prototype.map.call(document.querySelectorAll('nav.dd-rail a[href^="#"]'), function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  }).filter(Boolean);

  function heading(el) { return el.querySelector('h1, h2, h3') || el; }
  function goTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    var h = heading(el);
    if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }
  function currentIndex(list) {
    var y = window.innerHeight * 0.25, cur = 0;
    list.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) cur = i; });
    return cur;
  }

  // ---------- live region for short announcements ----------
  var live = document.createElement('div');
  live.className = 'dd-sr'; live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  function announce(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  // ---------- shortcuts dialog ----------
  var keys = [
    ['j', ']'], 'Next section', ['k', '['], 'Previous section', ['1', '…', '9'], 'Go to section 1 to 9 (numbers as in the rail)',
    ['t'], 'Back to the top', ['e'], 'Open or close all reference parts', ['d'], 'Dark or light theme', ['?'], 'This list',
    ['←', '→'], 'In a step animation or the story: previous or next step', ['Space'], 'In a step animation: play or pause',
    ['Home', 'End'], 'In a step animation: first or last step', ['Esc'], 'Close this list'
  ];
  var rows = '';
  for (var i = 0; i < keys.length; i += 2) {
    rows += '<tr><td>' + keys[i].map(function (k) { return k === '…' ? '…' : '<kbd>' + k + '</kbd>'; }).join(' ') + '</td><td>' + keys[i + 1] + '</td></tr>';
  }
  var dlg = document.createElement('dialog');
  dlg.className = 'dd-keys'; dlg.setAttribute('aria-labelledby', 'dd-keys-h');
  dlg.innerHTML = '<h2 id="dd-keys-h">Keyboard shortcuts</h2><table><tbody>' + rows + '</tbody></table>' +
    '<p>Shortcuts are off while you type in a text box. Tab moves through every button and link; Enter or Space activates it.</p>' +
    '<form method="dialog"><button type="submit">Close</button></form>';
  document.body.appendChild(dlg);
  var opener = null;
  function openKeys() {
    if (dlg.open) return;
    opener = document.activeElement;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.querySelector('button').focus();
  }
  dlg.addEventListener('close', function () { if (opener && opener.focus) opener.focus(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  var rail = document.querySelector('nav.dd-rail');
  if (rail) {
    var kb = document.createElement('button');
    kb.type = 'button'; kb.className = 'dd-keys-btn';
    kb.innerHTML = 'Shortcuts <kbd>?</kbd>';
    kb.setAttribute('aria-haspopup', 'dialog');
    kb.addEventListener('click', openKeys);
    rail.appendChild(kb);
  }

  // ---------- reference: open / close all ----------
  function toggleRefs() {
    var refs = document.querySelectorAll('#reference details.ref');
    if (!refs.length) return;
    var allOpen = Array.prototype.every.call(refs, function (d) { return d.open; });
    refs.forEach(function (d) { d.open = !allOpen; });
    announce(allOpen ? 'Reference closed' : 'Reference opened');
  }

  // ---------- step animations and the story: focusable, full keyboard ----------
  document.querySelectorAll('figure.anim').forEach(function (fig) {
    if (!fig.hasAttribute('tabindex')) fig.setAttribute('tabindex', '0');
    fig.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Space Home End');
    var btn = function (a) { return fig.querySelector('[data-a="' + a + '"]'); };
    fig.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return; // the button handles it
      var back = btn('back'), next = btn('next'), play = btn('play'), n = 0;
      if (e.key === ' ' && play) { e.preventDefault(); play.click(); }
      else if (e.key === 'Home' && back) { e.preventDefault(); while (!back.disabled && n++ < 20) back.click(); }
      else if (e.key === 'End' && next) { e.preventDefault(); while (!next.disabled && n++ < 20) next.click(); }
    });
  });
  var stepper = document.getElementById('stepper');
  if (stepper && !stepper.hasAttribute('tabindex')) {
    stepper.setAttribute('tabindex', '0');
    stepper.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight');
  }

  // ---------- global shortcuts ----------
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (dlg.open && e.key !== '?') return;
    var list = sheets(), k = e.key;
    if (k === 'j' || k === ']') { e.preventDefault(); goTo(list[Math.min(list.length - 1, currentIndex(list) + 1)]); }
    else if (k === 'k' || k === '[') { e.preventDefault(); goTo(list[Math.max(0, currentIndex(list) - 1)]); }
    else if (/^[1-9]$/.test(k) && railTargets[+k - 1]) { e.preventDefault(); goTo(railTargets[+k - 1]); }
    else if (k === 't') { e.preventDefault(); goTo(list[0]); }
    else if (k === 'e') { e.preventDefault(); toggleRefs(); }
    else if (k === 'd') { e.preventDefault(); toggleTheme(); }
    else if (k === '?') { e.preventDefault(); dlg.open ? dlg.close() : openKeys(); }
  });

})();
