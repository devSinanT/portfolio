/* =========================================================
   Interaktives Venn-Diagramm „Auf einen Blick“
   Inhalte: SETS / REGIONS / UI unten – jeweils { de, en }.
   ========================================================= */
(function () {
  'use strict';
  const root = document.getElementById('venn');
  if (!root) return;

  const L = () => (window.I18N && window.I18N.lang === 'en' ? 'en' : 'de');
  const tr = (o) => (o == null ? '' : typeof o === 'string' ? o : o[L()]);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- Die drei Kreise ---------- */
  const R = 150;
  const SETS = {
    t: { cx: 240, cy: 185, c: '#5cc8ff', t: { de: 'Technologie', en: 'Technology' } },
    s: { cx: 400, cy: 185, c: '#6d8dff', t: 'Security' },
    b: { cx: 320, cy: 320, c: '#c9a0ff', t: 'Business' },
  };

  /* ---------- Bereiche (Kreise, Schnittmengen, Mitte) ----------
     x/y = Position der Beschriftung im Diagramm, lab = Beschriftung im Diagramm */
  const REGIONS = {
    t: { sets: ['t'], x: 162, y: 150,
      lab: { de: ['Technologie'], en: ['Technology'] }, sub: 'Software · Infra',
      k: { de: 'Bereich', en: 'Area' }, h: { de: 'Software & Infrastruktur', en: 'Software & Infrastructure' },
      d: { de: 'Von der Full-Stack-Web-App bis zur virtualisierten Infrastruktur im eigenen Homelab: Ich verstehe Technik am besten, indem ich sie selbst baue.',
           en: 'From full-stack web apps to virtualized infrastructure in my own homelab: I understand technology best by building it myself.' },
      chips: ['Software Engineering', 'Homelab', 'Virtualization', 'Networking'] },
    s: { sets: ['s'], x: 478, y: 150,
      lab: { de: ['Security'], en: ['Security'] }, sub: 'Cyber Defense',
      k: { de: 'Bereich', en: 'Area' }, h: 'Cybersecurity',
      d: { de: 'Was mich am meisten antreibt? Systeme verstehen, Annahmen hinterfragen und sie sicherer machen – egal ob im Studium, im Job oder im eigenen Lab.',
           en: 'What drives me most? Understanding systems, questioning assumptions and making them more secure – whether at university, at work or in my own lab.' },
      chips: ['Cyber Defense', 'SIEM & SOC', 'Network Segmentation', 'Security Lab'] },
    b: { sets: ['b'], x: 320, y: 410,
      lab: { de: ['Business'], en: ['Business'] }, sub: 'Strategy · Products',
      k: { de: 'Bereich', en: 'Area' }, h: { de: 'Business & Strategie', en: 'Business & Strategy' },
      d: { de: 'Als Wirtschaftsinformatiker denke ich Technik immer im Zusammenhang mit Prozessen, Produkten und ihrer Wirkung.',
           en: 'As a business informatics student, I always think of technology in the context of processes, products and their impact.' },
      chips: ['Business Informatics', 'Entrepreneurship', 'Market Strategy', 'Digital Products'] },
    ts: { sets: ['t', 's'], x: 320, y: 98,
      lab: { de: ['Sichere', 'Infrastruktur'], en: ['Secure', 'Infrastructure'] },
      k: { de: 'Technologie ∩ Security', en: 'Technology ∩ Security' }, h: { de: 'Sichere Infrastruktur', en: 'Secure Infrastructure' },
      d: { de: 'Segmentierte Netze, kontrollierte Zugriffe, isolierte Dienste: In meinem Homelab kommen Technik und Sicherheit zusammen.',
           en: 'Segmented networks, controlled access, isolated services: my homelab is where technology and security come together.' },
      chips: ['Homelab', 'Default Deny', 'Least Privilege'] },
    sb: { sets: ['s', 'b'], x: 404, y: 296,
      lab: { de: ['IT-Governance', '& Risiko'], en: ['IT Governance', '& Risk'] },
      k: { de: 'Security ∩ Business', en: 'Security ∩ Business' }, h: { de: 'IT-Governance & Risiko', en: 'IT Governance & Risk' },
      d: { de: 'Bei der LBBW habe ich gelernt, dass Sicherheit auch eine Frage von Steuerung, Risiko und Verantwortung ist.',
           en: 'At LBBW I learned that security is also a matter of governance, risk and accountability.' },
      chips: ['IT Governance', 'ICT Risk', 'Compliance'] },
    tb: { sets: ['t', 'b'], x: 236, y: 296,
      lab: { de: ['Digitale', 'Produkte'], en: ['Digital', 'Products'] },
      k: { de: 'Technologie ∩ Business', en: 'Technology ∩ Business' }, h: { de: 'Digitale Produkte', en: 'Digital Products' },
      d: { de: 'Software, die ein echtes Problem löst – und eine Strategie, wie sie ankommt. So bei EasyCart und bei Student2Startup.',
           en: 'Software that solves a real problem – and a strategy for how it reaches people. As with EasyCart and Student2Startup.' },
      chips: ['EasyCart', 'Student2Startup', 'Product Thinking'] },
    tsb: { sets: ['t', 's', 'b'], x: 320, y: 228, core: true,
      k: { de: 'Technologie ∩ Security ∩ Business', en: 'Technology ∩ Security ∩ Business' }, h: 'Sinan Tokkaya',
      d: { de: 'Wo alles zusammenkommt: Ich verbinde Technik, Sicherheit und Business – und bleibe dabei neugierig, ambitioniert und in Bewegung.',
           en: 'Where it all comes together: I connect technology, security and business – and stay curious, ambitious and always on the move.' },
      chips: ['Systems Thinker', 'Curious', 'Ambitious'] },
  };

  const UI = {
    bar: 'profile · intersection',
    status: { de: '3 Bereiche · 1 Schnittmenge', en: '3 areas · 1 intersection' },
    hintK: { de: 'Auf einen Blick', en: 'At a glance' },
    hintT: { de: 'Wo Technik, Sicherheit und Business zusammenkommen', en: 'Where technology, security and business meet' },
    hintD: { de: 'Fahre über die Bereiche oder tippe sie an, um zu sehen, was hinter jeder Schnittmenge steckt.',
             en: 'Hover over the areas or tap them to see what is behind each intersection.' },
    close: { de: 'Schließen', en: 'Close' },
  };

  let hover = null, sel = null;

  /* ---------- Zeichnen ---------- */
  function svg() {
    let s = '<svg class="vn-svg" viewBox="70 20 500 470" role="group" aria-label="' + esc(tr(UI.hintK)) + '">' +
      '<defs><filter id="vn-glow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#5cc8ff" flood-opacity=".45"/></filter></defs>';
    Object.keys(SETS).forEach((k, i) => {
      const c = SETS[k];
      s += '<g class="vn-set" data-set="' + k + '" style="--c:' + c.c + ';animation-delay:' + (-i * 3) + 's"><circle cx="' + c.cx + '" cy="' + c.cy + '" r="' + R + '"/></g>';
    });
    Object.keys(REGIONS).forEach((k) => {
      const r = REGIONS[k];
      s += '<g class="vn-lbl' + (r.core ? ' vn-core' : '') + '" data-region="' + k + '" tabindex="0" role="button" aria-label="' + esc(tr(r.h)) + '">';
      if (r.core) {
        s += '<circle class="vn-pulse" cx="' + r.x + '" cy="' + r.y + '" r="30"/>' +
          '<circle class="vn-core-dot" cx="' + r.x + '" cy="' + r.y + '" r="30"/>' +
          '<text class="vn-core-k" text-anchor="middle" x="' + r.x + '" y="' + (r.y - 3) + '">$ whoami</text>' +
          '<text class="vn-core-n" text-anchor="middle" x="' + r.x + '" y="' + (r.y + 11) + '">Sinan</text>';
      } else if (r.sets.length === 1) {
        s += '<text class="vn-big" text-anchor="middle" x="' + r.x + '" y="' + r.y + '">' + esc(r.lab[L()][0]) + '</text>' +
          '<text class="vn-sub" text-anchor="middle" x="' + r.x + '" y="' + (r.y + 17) + '">' + esc(r.sub) + '</text>';
      } else {
        r.lab[L()].forEach((line, i) => { s += '<text class="vn-pair" text-anchor="middle" x="' + r.x + '" y="' + (r.y + i * 13) + '">' + esc(line) + '</text>'; });
      }
      s += '</g>';
    });
    return s + '</svg>';
  }

  function panel(key) {
    let h;
    if (!key) {
      h = '<span class="nm-kicker">' + esc(tr(UI.hintK)) + '</span><h4>' + esc(tr(UI.hintT)) + '</h4><p>' + esc(tr(UI.hintD)) + '</p>';
    } else {
      const r = REGIONS[key];
      const chips = '<div class="nm-chips">' + r.chips.map((c, i) => '<span class="nm-chip" style="--c:' + SETS[r.sets[i % r.sets.length]].c + '">' + esc(c) + '</span>').join('') + '</div>';
      h = '<span class="nm-kicker">' + esc(tr(r.k)) + '</span><h4>' + esc(tr(r.h)) + '</h4><p>' + esc(tr(r.d)) + '</p>' + chips;
    }
    const close = sel ? '<button type="button" class="nm-close" aria-label="' + esc(tr(UI.close)) + '">×</button>' : '';
    return close + '<div class="nm-fade">' + h + '</div>';
  }

  let shown;
  function update() {
    const key = hover || sel;
    const svgEl = root.querySelector('.vn-svg');
    svgEl.classList.toggle('has-sel', !!key);
    const on = key ? REGIONS[key].sets : [];
    svgEl.querySelectorAll('.vn-set').forEach((g) => g.classList.toggle('on', on.includes(g.dataset.set)));
    svgEl.querySelectorAll('.vn-lbl').forEach((g) => g.classList.toggle('on', g.dataset.region === key));
    if (key !== shown) { shown = key; root.querySelector('.nm-panel').innerHTML = panel(key); }
  }

  function render() {
    root.innerHTML =
      '<div class="nm-bar"><span class="nm-dots"><span></span><span></span><span></span></span><span class="nm-title">' + UI.bar + '</span>' +
      '<span class="nm-status"><i></i>' + esc(tr(UI.status)) + '</span></div>' +
      '<div class="vn-body"><div class="nm-stage vn-stage">' + svg() + '</div><div class="nm-panel" aria-live="polite"></div></div>';
    shown = undefined;
    update();
  }

  /* Welcher Bereich liegt unter dem Mauszeiger? */
  function regionAt(e) {
    const svgEl = root.querySelector('.vn-svg');
    const pt = svgEl.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svgEl.getScreenCTM().inverse());
    const inside = Object.keys(SETS).filter((k) => Math.hypot(p.x - SETS[k].cx, p.y - SETS[k].cy) <= R);
    if (!inside.length) return null;
    const key = inside.join('');
    return REGIONS[key] ? key : null;
  }

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || !e.target.closest('.vn-svg')) return;
    const lbl = e.target.closest('.vn-lbl');
    const k = lbl ? lbl.dataset.region : regionAt(e);
    if (k !== hover) { hover = k; update(); }
  });
  root.addEventListener('pointerleave', () => { if (hover) { hover = null; update(); } });
  root.addEventListener('click', (e) => {
    if (e.target.closest('.nm-close')) { sel = null; hover = null; update(); return; }
    if (!e.target.closest('.vn-svg')) return;
    const lbl = e.target.closest('.vn-lbl');
    const k = lbl ? lbl.dataset.region : regionAt(e);
    sel = k && k !== sel ? k : null;
    hover = null;
    update();
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sel) { sel = null; update(); return; }
    const lbl = e.target.closest && e.target.closest('.vn-lbl');
    if (lbl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel = lbl.dataset.region === sel ? null : lbl.dataset.region; update(); }
  });

  render();
  if (window.I18N && window.I18N.onChange) window.I18N.onChange(render);
})();
