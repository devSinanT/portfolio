/* =========================================================
   Portfolio – Animationen & Interaktionen
   ========================================================= */

/* ---------- Einstellungen (hier später deine Daten eintragen) ---------- */
const CONFIG = {
  firstName: 'Sinan',
  lastName: 'Tokkaya',
  terminal: 'whoami',             // Befehl, der im Hero getippt wird (nach dem $-Prompt)
  // E-Mail als Einzelteile (rückwärts), damit sie nicht im Klartext im Quelltext steht (Spam-Schutz)
  emailParts: ['de', 'sintokkaya', 'contact'],
  skewText: 'Business × Technology · Security × Innovation · Curiosity × Ambition ·',
  portraitColor: 'assets/img/CV_Foto_Farbe.png',
  accent: [29, 78, 216],                   // RGB von --acc (#1d4ed8)
  heroDot: [72, 86, 110],                   // Punktfarbe im Hero
  focusY: 0.4,                             // vertikaler Bildfokus des Porträts (0 = oben, 1 = unten)
  faceY: 0.5,                              // Gesichtsmitte im Foto (Anteil der Bildhöhe) – dort keine Punkte
};

(function () {
  'use strict';

  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const $ = (id) => document.getElementById(id);

  // Auf Touch-Geräten feuert "resize" beim Ein-/Ausblenden der Adressleiste.
  // Wir reagieren nur auf Breitenänderungen, damit nichts ruckelt.
  let lastW = window.innerWidth;
  const onWidthResize = (fn) => {
    window.addEventListener('resize', () => {
      if (touch && window.innerWidth === lastW) return;
      fn();
    });
  };
  window.addEventListener('resize', () => { lastW = window.innerWidth; });
  const stableH = () => (touch ? (window.__stableH || (window.__stableH = window.innerHeight)) : window.innerHeight);

  /* ---------- Dynamische Inhalte (Marquees) ---------- */
  function buildMarquees() {
    const tracks = document.querySelectorAll('#name-marquee .track');
    tracks.forEach((t, row) => {
      let html = '';
      for (let i = 0; i < 4; i++) {
        const a = row === 0 ? '' : 'outline', b = row === 0 ? 'outline' : '';
        html += '<span class="' + a + '">' + CONFIG.firstName + '&nbsp;</span>';
        html += '<span class="' + b + '">' + CONFIG.lastName + '&nbsp;·&nbsp;</span>';
      }
      t.innerHTML = html;
    });
    const sk = $('skew-track');
    if (sk) sk.innerHTML = new Array(16).fill('<span>' + CONFIG.skewText + '&nbsp;</span>').join('');
  }

  /* ---------- Abschnittsnummern als 4-Bit-Binärindex: 0000, 0001, … ---------- */
  function numberSections() {
    const bin = (n) => n.toString(2).padStart(4, '0');
    // Kapitelüberschriften + zusätzliche Kapitel ohne Nav-Eintrag (.sec-idx), in Seitenreihenfolge
    const heads = [...document.querySelectorAll('.sec-head, .sec-idx')];
    heads.forEach((el, i) => { el.dataset.idx = bin(i); if (el.classList.contains('sec-idx')) el.textContent = bin(i) + ' /'; });
    const k = document.querySelector('.c-kicker .sec-bin');
    if (k) k.textContent = bin(heads.length); // Kontakt folgt als letzter Abschnitt
  }

  /* ---------- E-Mail-Links: kopieren + mailto ---------- */
  function bindEmail() {
    // Adresse erst im Browser zusammensetzen; den mailto-Link erst setzen, wenn jemand den Link anfasst
    const [tld, domain, user] = CONFIG.emailParts;
    const email = () => user + String.fromCharCode(64) + domain + '.' + tld;
    document.querySelectorAll('.js-email').forEach((el) => {
      if (el.classList.contains('js-email-text')) el.textContent = email();
      const arm = () => el.setAttribute('href', 'mailto:' + email());
      ['pointerenter', 'focus', 'touchstart'].forEach((ev) => el.addEventListener(ev, arm, { passive: true }));
      el.addEventListener('click', (ev) => {
        ev.preventDefault();
        try { navigator.clipboard && navigator.clipboard.writeText(email()); } catch (e) {}
        window.location.href = 'mailto:' + email();
        if (el.textContent.trim().length < 20 && !el.dataset.copied) {
          const prev = el.textContent;
          el.dataset.copied = '1';
          el.textContent = window.I18N ? window.I18N.t('email.copied') : 'E-Mail kopiert';
          setTimeout(() => { el.textContent = prev; delete el.dataset.copied; }, 1800);
        }
      });
    });
  }

  /* ---------- Header ---------- */
  function bindHeader() {
    const h = $('site-header');
    const cta = $('nav-cta');
    const heroCta = $('hero-cta');
    const st = $('statement');
    const apply = () => {
      h.classList.toggle('scrolled', window.scrollY > 40);
      // Header übernimmt die Hero-Farben, solange man im grauen Bereich ist
      h.classList.toggle('hero-zone', !!st && window.scrollY < st.offsetTop + st.offsetHeight * 0.45 - h.offsetHeight);
      // CTA im Header einblenden, sobald die Hero-Buttons weg sind
      const r = heroCta.getBoundingClientRect();
      const show = r.bottom < h.offsetHeight;
      const narrow = window.innerWidth < 600;
      const em = $('nav-cta-email'); em.style.display = narrow ? 'none' : 'inline-flex';
      if (show && cta.style.display !== 'flex') { cta.style.display = 'flex'; requestAnimationFrame(() => { cta.style.opacity = '1'; }); }
      else if (!show && cta.style.display === 'flex') { cta.style.opacity = '0'; cta.style.display = 'none'; }
    };
    apply();
    window.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);
  }

  /* ---------- Mobile Navigation + aktiver Link ---------- */
  function bindNav() {
    const links = $('nav-links'), toggle = $('nav-toggle'), panel = $('nav-panel');
    [...links.children].forEach((a) => {
      const c = a.cloneNode(true);
      c.addEventListener('click', () => setOpen(false));
      panel.appendChild(c);
    });
    const setOpen = (open) => {
      panel.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = window.I18N ? window.I18N.t(open ? 'nav.close' : 'nav.menu') : (open ? 'Schließen' : 'Menü');
    };
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1040) setOpen(false); });
    window.__setNavOpen = setOpen;

    const all = [...document.querySelectorAll('#nav-links a, #nav-panel a')];
    const ids = [...new Set(all.map((a) => a.getAttribute('href').slice(1)))];
    let cur = null;
    const update = () => {
      const y = window.innerHeight * 0.4;
      let id = null;
      ids.forEach((s) => { const el = $(s); if (el && el.getBoundingClientRect().top <= y) id = s; });
      if (id === cur) return;
      cur = id;
      all.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      if (!hovering) placeGlass(links.querySelector('a.active'));
    };

    /* Liquid-Glass: Rechteck gleitet hinter den gehoverten Link, sonst zum aktiven */
    const glass = document.createElement('span');
    glass.className = 'nav-glass'; glass.setAttribute('aria-hidden', 'true');
    links.prepend(glass);
    let hovering = false, glassOn = null;
    function placeGlass(a) {
      glassOn = a;
      if (!a || !links.offsetParent) { glass.style.opacity = '0'; return; }
      const lr = links.getBoundingClientRect(), r = a.getBoundingClientRect();
      const first = glass.style.opacity !== '1';
      if (first) glass.classList.add('no-anim'); // beim Einblenden nicht von links "anfliegen"
      glass.style.width = (r.width + 18) + 'px';
      glass.style.height = (r.height + 10) + 'px';
      // clientLeft/Top = Rahmenbreite der Pille; das Glas wird relativ zur Innenkante positioniert
      const x = r.left - lr.left - links.clientLeft - 9, y = r.top - lr.top - links.clientTop - 5;
      glass.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      glass.style.opacity = '1';
      if (first) requestAnimationFrame(() => requestAnimationFrame(() => glass.classList.remove('no-anim')));
    }
    links.addEventListener('mouseover', (e) => { const a = e.target.closest('a'); if (a) { hovering = true; placeGlass(a); } });
    links.addEventListener('mouseleave', () => { hovering = false; placeGlass(links.querySelector('a.active')); });
    window.addEventListener('resize', () => placeGlass(glassOn));
    if (window.I18N && window.I18N.onChange) window.I18N.onChange(() => requestAnimationFrame(() => placeGlass(glassOn)));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeGlass(glassOn));

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Horizontal scrollende Erfahrung ---------- */
  function bindHScroll(speed) {
    const sec = $('experience'), track = $('exp-track'), bar = $('exp-progress');
    const pin = track.parentElement;
    let shift = 0, ticking = false, swipe = null;
    const update = () => {
      ticking = false;
      if (swipe) return;
      const top = sec.getBoundingClientRect().top;
      const p = clamp01(-top / Math.max(1, shift / speed));
      track.style.transform = 'translate3d(' + (-p * shift) + 'px,0,0)';
      bar.style.width = (p * 100).toFixed(2) + '%';
    };
    const onSwipe = () => {
      if (!swipe) return;
      const m = Math.max(1, track.scrollWidth - track.clientWidth);
      bar.style.width = (Math.min(1, track.scrollLeft / m) * 100).toFixed(2) + '%';
    };
    // Smartphones: normale Wisch-Reihe statt Scroll-Pinning
    const setMode = (m) => {
      if (m === swipe) return;
      swipe = m;
      if (m) {
        sec.style.height = 'auto';
        Object.assign(pin.style, { position: 'relative', height: 'auto', overflow: 'visible', paddingBlock: '1rem' });
        Object.assign(track.style, { transform: 'none', width: 'auto', overflowX: 'auto', overflowY: 'hidden', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', scrollPaddingInline: '1.2rem', overscrollBehaviorX: 'contain', paddingTop: '1rem' });
        [...track.children].forEach((c) => { c.style.scrollSnapAlign = 'start'; });
        track.dataset.swipe = '1';
      } else {
        Object.assign(pin.style, { position: 'sticky', height: '100vh', overflow: 'hidden', paddingBlock: '' });
        Object.assign(track.style, { width: 'max-content', overflowX: '', overflowY: '', scrollSnapType: '', scrollbarWidth: '', scrollPaddingInline: '', overscrollBehaviorX: '', paddingTop: '' });
        track.scrollLeft = 0;
        delete track.dataset.swipe;
        [...track.children].forEach((c) => { c.style.scrollSnapAlign = ''; });
      }
    };
    const measure = () => {
      setMode(window.innerWidth < 720);
      if (swipe) { onSwipe(); return; }
      const last = track.lastElementChild;
      const edge = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      shift = last ? Math.max(0, last.offsetLeft + last.offsetWidth + edge - window.innerWidth) : 0;
      sec.style.height = Math.round(stableH() + shift / speed) + 'px';
      update();
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    onWidthResize(measure);
    track.addEventListener('scroll', onSwipe, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(() => { if (!swipe) measure(); }).observe(track);
    measure();
  }

  /* ---------- Videos: Endlosschleife, nur abspielen wenn sichtbar ---------- */
  function bindVideos() {
    document.querySelectorAll('video.js-autoplay').forEach((v) => {
      v.muted = true; v.loop = true; v.playsInline = true;
      const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
      if (!window.IntersectionObserver) { play(); return; }
      new IntersectionObserver((en) => {
        if (en[en.length - 1].isIntersecting) play(); else v.pause();
      }, { rootMargin: '200px' }).observe(v);
    });
  }

  /* ---------- Sticker auf kleinen Screens umpositionieren ---------- */
  const STICKER_POS_MOBILE = [
    { top: '22%', left: '4%' }, { top: '30%', right: '4%' }, { top: '44%', left: '3%' },
    { top: '57%', right: '5%' }, { top: '68%', left: '5%' }, { top: '14%', right: '4%' },
  ];
  function applyMobileStickers() {
    const small = window.innerWidth < 720;
    document.querySelectorAll('.sticker').forEach((el, i) => {
      if (el.dataset.ot === undefined) { el.dataset.ot = el.style.top; el.dataset.ol = el.style.left; el.dataset.or = el.style.right; }
      const p = small && STICKER_POS_MOBILE[i];
      el.style.top = p ? p.top : el.dataset.ot;
      el.style.left = p ? (p.left || '') : el.dataset.ol;
      el.style.right = p ? (p.right || '') : el.dataset.or;
      el.style.scale = small ? '0.86' : '';
      el.style.transformOrigin = small ? (p && p.right ? 'right center' : 'left center') : '';
    });
  }

  /* =========================================================
     HERO: Spotlight, Punkteraster, Sticker, Scroll-Animation
     ========================================================= */
  function setupHero() {
    const portrait = $('portrait');
    const colorCanvas = $('portrait-color-canvas');
    const canvas = $('bg-canvas');
    const hero = $('home');
    const nameMarquee = $('name-marquee');
    const signature = $('signature');
    const stickersWrap = $('stickers');
    const ctx = canvas.getContext('2d');
    const [ar, ag, ab] = CONFIG.accent;

    /* --- 1. Farb-Spotlight mit verblassender Spur --- */
    let tX = 0, tY = 0, tR = 0, cX = 0, cY = 0, cR = 0;
    const SPOT = 150;
    const EASE_P = reducedMotion ? 1 : 0.16;
    const EASE_R = reducedMotion ? 1 : 0.08;
    const cctx = colorCanvas.getContext('2d');
    const trail = document.createElement('canvas');
    const tctx = trail.getContext('2d');
    const colImg = new Image();
    colImg.src = CONFIG.portraitColor;
    const layer = $('portrait-layer');
    const portraitImg = layer.querySelector('img');
    portraitImg.style.objectPosition = 'center ' + CONFIG.focusY * 100 + '%';
    const geo = { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight, k: 1, ox: 0, oy: 0 };
    const local = (e) => {
      const b = portrait.getBoundingClientRect();
      return { x: (e.clientX - b.left - geo.ox) / geo.k, y: (e.clientY - b.top - geo.oy) / geo.k };
    };
    portrait.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      const p = local(e); cX = tX = p.x; cY = tY = p.y; tR = SPOT / geo.k;
    });
    portrait.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const p = local(e); tX = p.x; tY = p.y; tR = SPOT / geo.k;
    });
    let tapT;
    portrait.addEventListener('click', (e) => {
      if (!touch) return;
      const p = local(e); cX = tX = p.x; cY = tY = p.y; tR = SPOT / geo.k;
      clearTimeout(tapT); tapT = setTimeout(() => { tR = 0; }, 900);
    });
    portrait.addEventListener('pointerleave', () => { tR = 0; });
    let colCover = null, spotIdle = 0;
    const updateSpotlight = () => {
      if (tR === 0 && cR < 1) { if (spotIdle > 240) return; spotIdle++; } else spotIdle = 0;
      const w = Math.round(layer.offsetWidth), h = Math.round(layer.offsetHeight);
      if (!w || !h) return;
      if (colorCanvas.width !== w || colorCanvas.height !== h) {
        colorCanvas.width = w; colorCanvas.height = h;
        trail.width = w; trail.height = h;
        colCover = null;
      }
      cX = lerp(cX, tX, EASE_P);
      cY = lerp(cY, tY, EASE_P);
      cR = lerp(cR, tR, EASE_R);
      // Spur löst sich langsam auf …
      tctx.globalCompositeOperation = 'destination-out';
      tctx.fillStyle = 'rgba(0, 0, 0, 0.035)';
      tctx.fillRect(0, 0, w, h);
      // … während der Pinsel an der Cursor-Position weitermalt
      if (cR > 2) {
        tctx.globalCompositeOperation = 'source-over';
        const g = tctx.createRadialGradient(cX, cY, 0, cX, cY, cR);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(0.55, 'rgba(255,255,255,0.55)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        tctx.fillStyle = g;
        tctx.beginPath(); tctx.arc(cX, cY, cR, 0, Math.PI * 2); tctx.fill();
      }
      cctx.clearRect(0, 0, w, h);
      if (colImg.complete && colImg.naturalWidth) {
        if (!colCover) {
          colCover = document.createElement('canvas'); colCover.width = w; colCover.height = h;
          const iw = colImg.naturalWidth, ih = colImg.naturalHeight;
          const s = Math.max(w / iw, h / ih), dw = iw * s, dh = ih * s;
          colCover.getContext('2d').drawImage(colImg, (w - dw) / 2, (h - dh) * CONFIG.focusY, dw, dh);
        }
        cctx.drawImage(colCover, 0, 0);
        cctx.globalCompositeOperation = 'destination-in';
        cctx.drawImage(trail, 0, 0);
        cctx.globalCompositeOperation = 'source-over';
      }
    };

    /* --- 2. Punkteraster + wandernde "Streaks" --- */
    const SPACING = 26;
    let dots = [], dpr = 1;
    let mouseX = -9999, mouseY = -9999, easedX = -9999, easedY = -9999;
    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, touch ? 1 : 2);
      const W = window.innerWidth, H = stableH();
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      dots = [];
      for (let y = SPACING / 2; y < H; y += SPACING)
        for (let x = SPACING / 2; x < W; x += SPACING)
          dots.push({ x, y, ph: Math.random() * Math.PI * 2, ph2: Math.random() * Math.PI * 2, amp: 4 + Math.random() * 10, spd: 0.18 + Math.random() * 0.5 });
    };
    buildGrid();
    onWidthResize(() => { buildGrid(); applyMobileStickers(); });
    window.addEventListener('pointermove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });

    const streaks = [];
    const spawn = (s, onScreen) => {
      const w = window.innerWidth, h = window.innerHeight;
      if (onScreen) {
        s.x = Math.random() * w; s.y = Math.random() * h; s.angle = Math.random() * Math.PI * 2;
      } else {
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) { s.x = -150; s.y = Math.random() * h; s.angle = 0; }
        if (edge === 1) { s.x = w + 150; s.y = Math.random() * h; s.angle = Math.PI; }
        if (edge === 2) { s.x = Math.random() * w; s.y = -150; s.angle = Math.PI / 2; }
        if (edge === 3) { s.x = Math.random() * w; s.y = h + 150; s.angle = -Math.PI / 2; }
        s.angle += (Math.random() - 0.5) * (Math.PI / 2.2);
      }
      s.speed = 0.6 + Math.random() * 1.0;
      s.curve = (Math.random() - 0.5) * 0.012;
      s.radius = 110 + Math.random() * 70;
    };
    for (let i = 0; i < 6; i++) { const s = {}; spawn(s, true); streaks.push(s); }
    const updateStreaks = () => {
      const w = window.innerWidth, h = window.innerHeight;
      for (const s of streaks) {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.angle += s.curve;
        if (s.x < -300 || s.x > w + 300 || s.y < -300 || s.y > h + 300) spawn(s);
      }
    };
    const drawDots = () => {
      const W = window.innerWidth, H = stableH();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      easedX = lerp(easedX, mouseX, 0.15);
      easedY = lerp(easedY, mouseY, 0.15);
      // Alles in Koordinaten der Punkte-Fläche umrechnen: Sobald der Hero
      // nach oben wegscrollt, liegt die Fläche nicht mehr deckungsgleich mit dem Bildschirm.
      const cr = canvas.getBoundingClientRect();
      const points = reducedMotion ? [] : [{ x: easedX - cr.left, y: easedY - cr.top, radius: 190 }, ...streaks];
      const pr0 = portrait.getBoundingClientRect();
      const pl = pr0.left - cr.left, pt = pr0.top - cr.top;
      const prect = { left: pl + geo.x, top: pt + geo.y, width: geo.w, height: geo.h, right: pl + geo.x + geo.w, bottom: pt + geo.y + geo.h };
      // Gesichtsbereich (Ellipse) frei lassen
      const photoW = Math.max(prect.width, prect.height * 2 / 3);
      const photoH = photoW * 1.5;
      const offY = CONFIG.focusY * (photoH - prect.height);
      const ecx = prect.left + prect.width / 2;
      const ecy = prect.top + photoH * CONFIG.faceY - offY;
      const erx = Math.max(1, photoW * 0.24);
      const ery = Math.max(1, photoH * 0.17);
      const now = performance.now() / 1000;
      const D = CONFIG.heroDot;
      for (const dot of dots) {
        const bx = dot.x + Math.cos(now * dot.spd + dot.ph) * dot.amp;
        const by = dot.y + Math.sin(now * dot.spd * 0.8 + dot.ph2) * dot.amp;
        const exn = (bx - ecx) / erx, eyn = (by - ecy) / ery;
        if (exn * exn + eyn * eyn < 1) continue;
        if (prect.width < W * 0.97 && bx > prect.left - 6 && bx < prect.right + 6 && by > prect.top - 6 && by < prect.bottom + 6) continue;
        let t = 0, px = 0, py = 0, pd = 1;
        for (const p of points) {
          const dx = bx - p.x, dy = by - p.y;
          const dist = Math.hypot(dx, dy);
          const ti = Math.max(0, 1 - dist / p.radius);
          if (ti > t) { t = ti; px = dx; py = dy; pd = dist; }
        }
        const push = t * t * 16;
        const x = bx + (pd > 0 ? (px / pd) * push : 0);
        const y = by + (pd > 0 ? (py / pd) * push : 0);
        const r = Math.round(D[0] + (ar - D[0]) * t);
        const g = Math.round(D[1] + (ag - D[1]) * t);
        const b = Math.round(D[2] + (ab - D[2]) * t);
        ctx.beginPath();
        ctx.arc(x, y, 1 + t * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.28 + t * 0.6) + ')';
        ctx.fill();
      }
    };

    /* --- 3. Sticker-Parallax zur Maus --- */
    const stickers = [...document.querySelectorAll('.sticker')].map((el) => ({ el, depth: parseFloat(el.dataset.depth) || 0.08, x: 0, y: 0 }));
    applyMobileStickers();
    let normX = 0, normY = 0;
    window.addEventListener('pointermove', (e) => {
      normX = e.clientX / window.innerWidth - 0.5;
      normY = e.clientY / window.innerHeight - 0.5;
    });
    const updateStickers = () => {
      if (reducedMotion) return;
      for (const s of stickers) {
        const nx = lerp(s.x, normX * s.depth * 700, 0.06), ny = lerp(s.y, normY * s.depth * 500, 0.06);
        if (Math.abs(nx - s.x) < 0.02 && Math.abs(ny - s.y) < 0.02 && s._w) continue;
        s.x = nx; s.y = ny; s._w = 1;
        s.el.style.translate = s.x.toFixed(2) + 'px ' + s.y.toFixed(2) + 'px';
      }
    };

    /* --- 4. Gepinnter Hero: Portrait schrumpft zur Karte --- */
    let heroKey = '';
    if (portraitImg && !portraitImg.complete) portraitImg.addEventListener('load', () => { heroKey = ''; }, { once: true });
    const updateHeroScroll = () => {
      if (reducedMotion) {
        signature.style.opacity = '1';
        setTyped(1);
        nameMarquee.style.opacity = '1';
        return;
      }
      const vw2 = window.innerWidth, vh2 = stableH();
      const total = hero.offsetHeight - vh2;
      const p = clamp01(window.scrollY / total);
      const key = p.toFixed(4) + '|' + vw2 + '|' + vh2;
      if (key === heroKey) return;
      heroKey = key;
      const S = Math.min(vh2 * 0.52, vw2 * 0.8);
      const shrink = clamp01(p / 0.95);
      const eased = 1 - Math.pow(1 - shrink, 3);
      const bw = vw2 + (S - vw2) * eased, bh = vh2 + (S - vh2) * eased, bb = ((vh2 - S) / 2) * eased;
      const bx = (vw2 - bw) / 2, by = vh2 - bb - bh;
      const iw = (portraitImg && portraitImg.naturalWidth) || 2, ih = (portraitImg && portraitImg.naturalHeight) || 3;
      const s0 = Math.max(vw2 / iw, vh2 / ih), sb = Math.max(bw / iw, bh / ih), k = sb / s0;
      const o0x = (vw2 - iw * s0) * 0.5, o0y = (vh2 - ih * s0) * CONFIG.focusY;
      const obx = bx + (bw - iw * sb) * 0.5, oby = by + (bh - ih * sb) * CONFIG.focusY;
      geo.x = bx; geo.y = by; geo.w = bw; geo.h = bh; geo.k = k; geo.ox = obx; geo.oy = oby;
      const lw = iw * s0, lh = ih * s0, lkey = [lw, lh, o0x, o0y].map((v) => v.toFixed(1)).join(',');
      if (layer._lk !== lkey) { layer._lk = lkey; Object.assign(layer.style, { inset: 'auto', left: o0x + 'px', top: o0y + 'px', width: lw + 'px', height: lh + 'px' }); }
      const rad = Math.min(28, S * 0.09) * eased;
      portrait.style.clipPath = eased > 0 ? 'inset(' + by.toFixed(1) + 'px ' + bx.toFixed(1) + 'px ' + bb.toFixed(1) + 'px ' + bx.toFixed(1) + 'px round ' + rad.toFixed(1) + 'px)' : '';
      layer.style.transform = eased > 0 ? 'translate3d(' + (obx - o0x).toFixed(2) + 'px,' + (oby - o0y).toFixed(2) + 'px,0) scale(' + k.toFixed(5) + ')' : '';
      nameMarquee.style.opacity = String(clamp01((p - 0.1) / 0.2));
      stickersWrap.style.opacity = String(1 - clamp01(p / 0.25));
      const sig = clamp01((p - 0.38) / 0.6);
      signature.style.opacity = sig > 0 ? '1' : '0';
      setTyped(sig);
      signature.style.transform = 'translate(-50%, -50%) scale(' + (0.88 + sig * 0.27) + ')';
    };

    /* --- Terminal-Schriftzug: Buchstaben erscheinen mit dem Scrollen --- */
    const termText = signature.querySelector('.term-text');
    let typed = -1;
    const setTyped = (sig) => {
      const len = CONFIG.terminal.length;
      // bis 85 % des Scrollwegs ist das Wort komplett getippt
      const n = reducedMotion ? len : Math.min(len, Math.floor((sig / 0.85) * (len + 1)));
      if (n === typed) return;
      typed = n;
      termText.textContent = CONFIG.terminal.slice(0, n);
    };

    /* --- Eine gemeinsame Animationsschleife --- */
    let heroOn = true;
    if (window.IntersectionObserver) {
      new IntersectionObserver((en) => {
        heroOn = en[en.length - 1].isIntersecting;
        if (!heroOn) { heroKey = ''; updateHeroScroll(); }
      }).observe(hero);
    }
    const tick = () => {
      if (heroOn) {
        updateSpotlight();
        updateStreaks();
        drawDots();
        updateStickers();
        updateHeroScroll();
      }
      scrollFx();
      requestAnimationFrame(tick);
    };

    /* --- Scroll-Fortschritt, Laufband-Neigung, Überschriften-Parallax --- */
    const progressBar = $('scroll-progress');
    const skewEls = [...document.querySelectorAll('[data-skew]')];
    const parallaxEls = [...document.querySelectorAll('[data-parallax]')].map((el) => ({ el, top: 0, h: 0, sp: parseFloat(el.dataset.parallax) || 0.06 }));
    let maxScroll = 1;
    const measureFx = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      for (const p of parallaxEls) {
        p.el.style.translate = '';
        const r = p.el.getBoundingClientRect();
        p.top = r.top + window.scrollY; p.h = r.height;
      }
    };
    measureFx();
    setTimeout(measureFx, 1200);
    window.addEventListener('resize', measureFx);
    window.addEventListener('load', measureFx);
    let lastY = window.scrollY, skew = 0, lastFxY = -1;
    const scrollFx = () => {
      if (reducedMotion) return;
      const y = window.scrollY;
      const vel = y - lastY; lastY = y;
      skew = lerp(skew, Math.max(-10, Math.min(10, vel * 0.35)), 0.12);
      if (Math.abs(skew) < 0.05) skew = 0;
      if (y === lastFxY && skew === 0) return;
      lastFxY = y;
      progressBar.style.transform = 'scaleX(' + clamp01(y / maxScroll) + ')';
      for (const el of skewEls) el.style.transform = 'skewX(' + skew.toFixed(2) + 'deg)';
      const vh3 = window.innerHeight;
      for (const p of parallaxEls) {
        const rel = (p.top - y + p.h / 2) / vh3 - 0.5;
        if (rel < -1 || rel > 1.5) continue;
        p.el.style.translate = '0 ' + (rel * p.sp * -300).toFixed(1) + 'px';
      }
    };

    requestAnimationFrame(tick);
  }

  /* ---------- Scroll-Reveals ---------- */
  function setupReveals() {
    if (reducedMotion || !window.IntersectionObserver) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'none';
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // schon sichtbar – nicht verstecken
      const kind = el.dataset.reveal;
      el.style.opacity = '0';
      if (kind === 'left') el.style.transform = 'translateX(-70px)';
      else if (kind === 'right') el.style.transform = 'translateX(70px) rotate(2deg)';
      else if (kind === 'scale') el.style.transform = 'translateY(30px) scale(0.92)';
      else el.style.transform = 'translateY(45px)';
      const delay = (i % 3) * 0.12 + 's';
      el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) ' + delay + ', transform 0.9s cubic-bezier(0.16,1,0.3,1) ' + delay;
      io.observe(el);
    });
  }

  /* ---------- 3D-Objekt (three.js) zwischen Projekten und Erfahrung ---------- */
  function setup3D() {
    const holder = $('model3d');
    const init = () => {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !touch, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
      holder.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 7;
      const [r, g, b] = CONFIG.accent;
      const accHex = (r << 16) | (g << 8) | b;
      /* --- Vorhängeschloss im Drahtgitter-Stil --- */
      const group = new THREE.Group();
      const lineMat = new THREE.LineBasicMaterial({ color: 0x2a2b30, transparent: true, opacity: 0.45 });
      const dotMat = new THREE.PointsMaterial({ color: accHex, size: 0.11 });
      const BODY_W = 2.3, BODY_H = 1.75, BODY_D = 0.8, BODY_Y = -0.55;
      // Korpus: Kanten + Raster aus Knotenpunkten + leicht getönte Füllung
      const bodyGeo = new THREE.BoxGeometry(BODY_W, BODY_H, BODY_D, 3, 2, 1);
      const body = new THREE.Group();
      body.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BODY_W, BODY_H, BODY_D)), lineMat));
      // feines Raster auf Vorder- und Rückseite (ohne Dreiecks-Diagonalen)
      const grid = [];
      [-1, 1].forEach((side) => {
        const z = side * BODY_D / 2;
        for (let i = 1; i < 3; i++) { const x = -BODY_W / 2 + (BODY_W * i) / 3; grid.push(x, -BODY_H / 2, z, x, BODY_H / 2, z); }
        const y = 0; grid.push(-BODY_W / 2, y, z, BODY_W / 2, y, z);
      });
      const gridGeo = new THREE.BufferGeometry(); gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(grid, 3));
      body.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: 0x2a2b30, transparent: true, opacity: 0.22 })));
      body.add(new THREE.Points(bodyGeo, dotMat));
      body.add(new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0x17171a, metalness: 0.85, roughness: 0.35, transparent: true, opacity: 0.12 })));
      // Schlüsselloch vorne, leuchtet im Akzentblau (nur von vorne sichtbar)
      const key = new THREE.Shape();
      key.absarc(0, 0.14, 0.22, -Math.PI * 0.3, Math.PI * 1.3, false);
      key.lineTo(-0.14, -0.45); key.lineTo(0.14, -0.45); key.closePath();
      const keyMat = new THREE.MeshBasicMaterial({ color: accHex, side: THREE.FrontSide });
      const keyFront = new THREE.Mesh(new THREE.ShapeGeometry(key, 24), keyMat); keyFront.position.z = BODY_D / 2 + 0.01;
      body.add(keyFront);
      body.position.y = BODY_Y;
      group.add(body);
      // Bügel: zwei Schenkel + Halbkreis als Röhre
      const R = 0.68, LEG = 0.55, pts = [];
      for (let i = 0; i <= 6; i++) pts.push(new THREE.Vector3(-R, (LEG * i) / 6, 0));
      for (let i = 1; i < 24; i++) { const a = Math.PI - (Math.PI * i) / 24; pts.push(new THREE.Vector3(Math.cos(a) * R, LEG + Math.sin(a) * R, 0)); }
      for (let i = 6; i >= 0; i--) pts.push(new THREE.Vector3(R, (LEG * i) / 6, 0));
      const curve = new THREE.CatmullRomCurve3(pts);
      // Drehpunkt = linker Schenkel (wie bei einem echten Schloss)
      const shackle = new THREE.Group(), shackleInner = new THREE.Group();
      shackleInner.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.TubeGeometry(curve, 24, 0.12, 4)), lineMat));
      shackleInner.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(curve.getSpacedPoints(12)), dotMat));
      shackleInner.position.x = R;
      shackle.add(shackleInner);
      const SHACKLE_Y = BODY_Y + BODY_H / 2 - 0.25; // Schenkel stecken im geschlossenen Zustand im Korpus
      shackle.position.set(-R, SHACKLE_Y, 0);
      group.add(shackle);
      scene.add(group);
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const accLight = new THREE.PointLight(accHex, 1.6, 30); accLight.position.set(3, 2, 4); scene.add(accLight);
      const fill = new THREE.PointLight(0xf4f3ef, 0.7, 30); fill.position.set(-4, -2, 3); scene.add(fill);
      onWidthResize(() => {
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      });
      const about = $('projects'), exp = $('experience');
      const loop = () => {
        requestAnimationFrame(loop);
        if (window.innerWidth < 720) { if (holder.style.opacity !== '0') holder.style.opacity = '0'; return; }
        const vh = window.innerHeight;
        const start = about.getBoundingClientRect().bottom - vh * 0.2;
        const end = exp.getBoundingClientRect().bottom - vh * 0.3;
        if (end <= start) { holder.style.opacity = '0'; return; }
        const p = clamp01(-start / (end - start));
        const fade = Math.min(p / 0.07, 1) * 0.55;
        const o = String(Math.max(0, fade)); if (holder.style.opacity !== o) holder.style.opacity = o;
        // nach dem Bereich bleibt das Modell stehen und scrollt mit der Seite weg
        const tf = 'translateY(' + Math.min(0, end) + 'px)'; if (holder.style.transform !== tf) holder.style.transform = tf;
        if (fade <= 0) return;
        const t = performance.now() / 1000;
        const halfH = Math.tan((45 / 2) * Math.PI / 180) * camera.position.z;
        const halfW = halfH * camera.aspect;
        group.position.x = Math.cos(p * Math.PI * 2) * halfW * 0.74;
        group.position.y = Math.sin(p * Math.PI * 2) * halfH * 0.22 + Math.sin(t * 0.8) * 0.06;
        group.scale.setScalar(0.42);
        group.rotation.y = p * Math.PI * 3 + t * 0.12;
        group.rotation.x = 0.35 * Math.sin(p * Math.PI * 2) + 0.1;
        // Bügel ist anfangs offen und rastet bis ~35 % des Weges ein
        const close = 1 - Math.pow(1 - Math.min(p / 0.35, 1), 3);
        shackle.position.y = SHACKLE_Y + 0.55 * (1 - close);
        shackle.rotation.y = 0.9 * (1 - close);
        renderer.render(scene, camera);
      };
      requestAnimationFrame(loop);
    };
    // three.js erst nach dem load-Event nachladen, damit nichts blockiert
    const inject = () => {
      const s = document.createElement('script');
      s.src = 'assets/vendor/three.min.js';
      s.onload = () => { try { init(); } catch (e) { console.warn('3D deaktiviert:', e); } };
      document.head.appendChild(s);
    };
    if (document.readyState === 'complete') inject(); else window.addEventListener('load', inject);
  }

  /* ---------- Start ---------- */
  buildMarquees();
  numberSections();
  bindEmail();
  bindHeader();
  bindNav();
  bindHScroll(3.2);
  bindVideos();
  setupHero();
  setupReveals();
  setup3D();
  if (window.I18N) window.I18N.init();
})();
