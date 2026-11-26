/* =========================================================
   Mini-Terminal mit Easter Egg zur binären Kapitelnummerierung
   Texte: TXT unten – jeweils { de, en }.
   ========================================================= */
(function () {
  'use strict';
  const root = document.getElementById('egg-term');
  if (!root) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => (window.I18N && window.I18N.lang === 'en' ? 'en' : 'de');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const TXT = {
    q: { de: 'Aufgefallen, wie die Kapitel beschriftet sind?', en: 'Noticed how the chapters are labeled?' },
    btn: { de: 'Lösung anzeigen', en: 'Reveal solution' },
    again: { de: 'nochmal', en: 'again' },
    out: {
      de: [
        'Alle Kapitel sind binär nummeriert. 4 Bit.',
        'Gezählt wird ab 0000, wie bei einem Array.',
        '0000 → 1000 = 0 → 8, also 9 Kapitel.',
        'Und dieses Fenster? Kapitel 0101.',
      ],
      en: [
        'All chapters are numbered in binary. 4 bits.',
        'Counting starts at 0000, just like an array.',
        '0000 → 1000 = 0 → 8, so 9 chapters.',
        'And this window? Chapter 0101.',
      ],
    },
    joke: { de: 'Es gibt 10 Arten von Menschen: die, die Binär verstehen, und die anderen.', en: 'There are 10 types of people: those who understand binary and those who don’t.' },
  };

  let solved = false, timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function render() {
    clear();
    const l = L();
    root.innerHTML =
      '<div class="nm-bar"><span class="nm-dots"><span></span><span></span><span></span></span><span class="nm-title">~/easter-egg</span></div>' +
      '<div class="eg-body">' +
        '<p class="eg-q"># ' + esc(TXT.q[l]) + '</p>' +
        '<p class="eg-line"><span class="eg-p">$</span> <span class="eg-cmd"></span><span class="eg-cur"></span></p>' +
        '<div class="eg-out"></div>' +
        '<button type="button" class="eg-btn">▸ ' + esc(TXT.btn[l]) + '</button>' +
      '</div>';
    if (solved) show(true);
  }

  function show(instant) {
    const l = L();
    const cmdEl = root.querySelector('.eg-cmd'), out = root.querySelector('.eg-out'), btn = root.querySelector('.eg-btn');
    const cmd = 'cat solution.txt';
    btn.textContent = '↺ ' + TXT.again[l];
    btn.classList.add('eg-again');
    const lines = TXT.out[l].map((t) => '<p class="eg-o">' + esc(t) + '</p>').join('') + '<p class="eg-joke">// ' + esc(TXT.joke[l]) + '</p>';
    if (instant || reduced) { cmdEl.textContent = cmd; out.innerHTML = lines; return; }
    out.innerHTML = '';
    let i = 0;
    const type = () => { cmdEl.textContent = cmd.slice(0, ++i); if (i < cmd.length) later(type, 45 + Math.random() * 40); else later(print, 250); };
    const rows = [...TXT.out[l], null];
    let r = 0;
    const print = () => {
      const t = rows[r++];
      out.insertAdjacentHTML('beforeend', t === null ? '<p class="eg-joke">// ' + esc(TXT.joke[l]) + '</p>' : '<p class="eg-o">' + esc(t) + '</p>');
      if (r < rows.length) later(print, 280);
    };
    type();
  }

  root.addEventListener('click', (e) => {
    if (!e.target.closest('.eg-btn')) return;
    if (solved) { solved = false; render(); return; }
    solved = true;
    show(false);
  });

  render();
  if (window.I18N && window.I18N.onChange) window.I18N.onChange(render);
})();
