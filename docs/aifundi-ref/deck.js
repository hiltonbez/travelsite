/* The story pages play as a slide show: each section is one slide.
   A slide builds, stays long enough to read, then the next one slides in
   from the right. The right arrow moves on sooner; Pause holds it.
   Slides can have beats (data-beats): steps inside one slide, such as the
   building blocks on How it works. Pages without JavaScript just scroll. */
'use strict';
const deck = (() => {
  const main = $('main[data-deck]');
  if (!main) return null;
  const slides = $$(':scope > section', main), N = slides.length;
  const words = el => (el.textContent.trim().match(/\S+/g) || []).length;
  const narrow = matchMedia('(max-width: 860px)');
  const BUILD = 1100, MOVE = 1000;
  let at = -1, beat = 0, elapsed = 0, last = 0, held = reduced.matches, frame = 0, moving = false, footOpen = false;

  /* Each slide: what it is called, its beats, and the parts that build in */
  const info = slides.map((s, i) => {
    const b = s.dataset.beats, list = b && isNaN(b) ? $$(b, s) : null, n = list ? list.length : +b || 1;
    const name = ($('h1, h2', s) || {}).textContent || s.getAttribute('aria-label') || `Part ${i + 1}`;
    const parts = [];
    $$('h1, h2, h3, .lead, p, li, dl, .btn, .svc-head, details, .dreams, .hero-actions, .watch', s).forEach(el => {
      if (el.closest('[data-b]') || el.closest('.site-view, .dream-list, .shade') || el.closest('[data-beat-skip]')) return;
      el.dataset.b = ''; el.style.setProperty('--i', Math.min(parts.length, 9)); parts.push(el);
    });
    s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'slide'); s.setAttribute('aria-label', `${i + 1} of ${N}: ${name.trim()}`);
    s.classList.add('slide');
    return { list, n, name: name.trim() };
  });
  /* A slide with more than fits one screen is split into pages: its list
     (questions, service rows, steps) shows as many items as fit, then the rest.
     If one item alone still does not fit, the pictures shrink first. */
  // Fits when every word, button and picture ends above the bar; decoration may spill and is clipped
  const fits = s => {
    const floor = s.getBoundingClientRect().bottom + 2;
    return !$$('h1, h2, h3, h4, p, li, dt, dd, summary, .btn, .text-link, img, video', s).some(e => {
      if (!e.getClientRects().length || e.closest('.pic-fill, .shade, .site-view, .tower, [aria-hidden="true"]')) return false;
      const r = e.getBoundingClientRect(), pad = parseFloat(getComputedStyle(e).paddingBottom) || 0;
      return r.height > 0 && r.bottom - pad > floor;
    });
  };
  function listsOf(s) { // every list on the slide with two or more items: questions, rows, steps
    const lists = [];
    $$('ul, ol, dl, .group-copy', s).forEach(c => {
      if (c.closest('.site-view, .dream-list, details, .steps')) return;
      const kids = [...c.children].filter(k => k.matches('li, details, dl > div, article'));
      if (kids.length > 1 && !lists.some(l => l.includes(c) || c.contains(l[0]))) lists.push(kids);
    });
    return lists.length ? lists : null;
  }
  function split(s, lists) { // the fewest pages that each fit; lists on one slide turn their pages together
    const items = lists.flat(), show = page => items.forEach(el => el.classList.toggle('is-paged-out', !page.includes(el)));
    const longest = Math.max(...lists.map(l => l.length));
    for (let P = 2; P <= longest; P++) {
      const pages = Array.from({ length: P }, (_, k) => lists.flatMap(l => { const per = Math.ceil(l.length / P); return l.slice(k * per, k * per + per); }));
      if (pages.some(p => !p.length)) continue;
      if (pages.every(p => (show(p), fits(s)))) { show(pages[0]); return { pages, items, ok: true }; }
    }
    const pages = Array.from({ length: longest }, (_, k) => lists.flatMap(l => l[k] ? [l[k]] : []));
    show(pages[0]);
    return { pages, items, ok: false };
  }
  function showPage(f, k) {
    f.pages.forEach((p, j) => p.forEach(el => { el.classList.toggle('is-paged-out', !f.pages[k].includes(el)); }));
    const page = f.pages[k];
    f.items.forEach(el => { if (page.part && page.includes(el)) el.dataset.part = page.part; else delete el.dataset.part; });
  }
  function paginate(i) {
    const s = slides[i], f = info[i];
    if (f.list || +s.dataset.beats) return;
    if (f.items) f.items.forEach(el => { el.classList.remove('is-paged-out', 'is-page-in'); delete el.dataset.part; });
    s.classList.remove('can-scroll');
    $$('details', s).forEach(d => { d.open = true; });
    f.items = f.pages = null; f.n = 1;
    for (const level of [0, 1, 2]) { // as it is, then smaller pictures, then smaller type
      s.classList.toggle('is-tight', level > 0); s.classList.toggle('is-tighter', level > 1);
      if (fits(s)) return;
      const lists = listsOf(s);
      if (!lists) continue;
      const { pages, items, ok } = split(s, lists);
      if (!ok && level < 2) { items.forEach(el => el.classList.remove('is-paged-out')); continue; }
      f.items = items; f.pages = pages; f.n = pages.length;
      if (!ok && items.every(el => el.matches('details'))) { // a long service row: its story first, then what you get
        f.pages = items.flatMap(d => [[d, 1], [d, 2]].map(([el, part]) => Object.assign([el], { part })));
        f.n = f.pages.length;
      }
      f.spill = f.pages.some((p, k) => (showPage(f, k), !fits(s)));
      s.classList.toggle('can-scroll', f.spill); // a very small screen: this one slide may scroll
      showPage(f, 0);
      return;
    }
    const rows = $$('details', s); // one long row on its own: its story first, then what you get
    if (rows.length === 1) { f.items = rows; f.pages = [1, 2].map(part => Object.assign([rows[0]], { part })); f.n = 2; }
    s.classList.toggle('can-scroll', f.pages ? f.pages.some((p, k) => (showPage(f, k), !fits(s))) : !fits(s));
    if (f.pages) showPage(f, 0);
  }
  const paginateAll = () => {
    slides.forEach((s, i) => paginate(i));
    if (at >= 0) setBeat(Math.min(beat, info[at].n - 1), true);
  };
  const dwell = (i, k) => {
    const s = slides[i], f = info[i], fixed = +s.dataset.dwell, part = f.list ? f.list[k] : null;
    if (fixed) return fixed / f.n;
    const inPages = f.pages ? f.items.reduce((t, el) => t + words(el), 0) : 0;
    const w = part ? words(part) : f.pages ? f.pages[k].reduce((t, el) => t + words(el), 0) / (f.pages[k].part ? 2 : 1) + (k ? 0 : words(s) - inPages) : words(s) / f.n;
    return clamp(2600 + w * 230, 6000, 17000) + (k === 0 ? BUILD : 0);
  };

  /* The bar: where you are, how long until the next slide, and the arrows */
  const bar = document.createElement('div');
  bar.className = 'deck-bar';
  bar.innerHTML = `<nav class="deck-track" aria-label="Slides">${slides.map((s, i) => `<button type="button"><b></b><span>${info[i].name}</span></button>`).join('')}</nav>
    <p class="deck-where" aria-live="polite"></p>
    <div class="deck-keys">
      <button type="button" class="deck-hold" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M9 6v12M15 6v12"/><path class="i-play" d="M8 5.5v13l11-6.5z"/></svg><span>Pause</span></button>
      <button type="button" class="deck-prev" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button type="button" class="deck-next" aria-label="Next"><svg class="deck-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" pathLength="100"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>
    </div>`;
  main.append(bar);
  const ring = $('.deck-ring circle', bar), fills = $$('.deck-track b', bar), segs = $$('.deck-track button', bar), where = $('.deck-where', bar), holdBtn = $('.deck-hold', bar), prevBtn = $('.deck-prev', bar), nextBtn = $('.deck-next', bar);
  segs.forEach((seg, i) => { seg.setAttribute('aria-label', `${i + 1}: ${info[i].name}`); seg.addEventListener('click', () => { takeOver(); go(i); }); });

  root.classList.add('has-deck');
  main.classList.add('deck');

  let tone = '';
  function paint() {
    const t = slideTone(slides[at]);
    if (t !== tone) { tone = t; setTone(bar, t); paintHeader(); main.style.backgroundColor = getComputedStyle(slides[at]).backgroundColor; } // the strip under the slide wears its colour
    const n = info[at].n, d = dwell(at, beat), p = held && !elapsed ? 0 : clamp(elapsed / d);
    fills.forEach((f, i) => f.style.transform = `scaleX(${i < at ? 1 : i > at ? 0 : (beat + p) / n})`);
    ring.style.strokeDashoffset = 100 - 100 * (at === N - 1 && beat === n - 1 ? 0 : p); // time until the next step
    bar.classList.toggle('is-first', at === 0);
  }
  function lock() { // the page itself only scrolls on the last slide, down to the footer
    const end = at === N - 1;
    root.classList.toggle('deck-lock', !end);
    if (!end && scrollY) scrollTo(0, 0);
  }
  function setBeat(k, quietly) {
    beat = k; if (!quietly) elapsed = 0;
    const s = slides[at], { list, pages } = info[at];
    s.dataset.beat = k;
    if (list) list.forEach((el, j) => { el.classList.toggle('is-beat', j === k); el.classList.toggle('is-past', j < k); });
    if (pages) {
      showPage(info[at], k);
      pages[k].forEach(el => { el.classList.remove('is-page-in'); if (!quietly) { el.getBoundingClientRect(); el.classList.add('is-page-in'); } });
      s.scrollTop = 0;
    }
    document.dispatchEvent(new CustomEvent('deck:beat', { detail: { slide: s, index: at, beat: k } }));
  }
  function go(i, k = 0, instant) {
    i = clamp(i, 0, N - 1);
    if (i === at) { if (k !== beat) setBeat(k); return; }
    const from = slides[at], to = slides[i], back = i < at;
    at = i;
    to.style.visibility = 'visible'; to.inert = false;
    to.classList.remove('is-built'); to.scrollTop = 0;
    if (from) from.classList.remove('is-on');
    if (from && !instant && !reduced.matches) {
      moving = true;
      to.classList.add(back ? 'from-left' : 'from-right'); from.classList.add(back ? 'to-right' : 'to-left');
      to.getBoundingClientRect(); // start from the side
      to.classList.add('is-moving'); from.classList.add('is-moving');
      to.classList.remove('from-left', 'from-right');
      setTimeout(() => {
        from.classList.remove('is-moving', 'to-left', 'to-right', 'is-on', 'is-built');
        if (slides[at] !== from) { from.style.visibility = 'hidden'; from.inert = true; }
        to.classList.remove('is-moving'); moving = false;
      }, MOVE);
    } else if (from) { from.classList.remove('is-on', 'is-built'); from.style.visibility = 'hidden'; from.inert = true; }
    to.classList.add('is-on');
    to.getBoundingClientRect(); setTimeout(() => { root.classList.add('deck-ready'); setTimeout(() => slides[at] === to && to.classList.add('is-built'), 40); }, 20);
    tone = ''; head.classList.remove('is-away');
    where.textContent = `${i + 1} / ${N} ${info[i].name}`;
    prevBtn.disabled = i === 0;
    nextBtn.setAttribute('aria-label', i === N - 1 ? 'Back to the start' : `Next: ${info[i + 1].name}`);
    nextBtn.classList.toggle('is-again', i === N - 1);
    segs.forEach((seg, j) => { seg.classList.toggle('is-now', j === i); seg.toggleAttribute('aria-current', j === i); });
    const id = to.id;
    history.replaceState(null, '', id && i ? '#' + id : location.pathname + location.search);
    lock();
    setBeat(k);
    wakeFilms(to); if (slides[i + 1]) wakeFilms(slides[i + 1]);
    slides.forEach(s => $$('video', s).forEach(v => { if (s !== to) v.pause(); else if (v.inView && !v.held) v.play().catch(() => {}); }));
    document.dispatchEvent(new CustomEvent('deck:slide', { detail: { slide: to, index: i } }));
    paint();
  }
  const next = () => beat < info[at].n - 1 ? setBeat(beat + 1) : at < N - 1 ? go(at + 1) : (setHold(true), go(0));
  const step = () => slides[at].hasAttribute('data-beats-auto') ? (at < N - 1 ? go(at + 1) : go(0)) : next();
  const prev = () => beat > 0 ? setBeat(beat - 1) : at > 0 && go(at - 1);

  /* The clock only runs while the page is in view, the menu is shut and nobody is typing */
  function quiet() {
    const a = document.activeElement;
    return held || document.hidden || root.classList.contains('menu-open') || moving || footOpen ||
      (a && a.matches('input, textarea, select')) || !!$('.afc-panel.is-open, .afc-open');
  }
  function tick(now) {
    const dt = Math.min(100, now - last); last = now;
    if (!quiet()) {
      elapsed += dt;
      if (elapsed >= dwell(at, beat) && !(at === N - 1 && beat === info[at].n - 1)) next();
    }
    paint();
    frame = requestAnimationFrame(tick);
  }
  let led = false; // has the visitor taken the wheel?
  function takeOver() { if (!led) { led = true; setHold(true); } }
  function setHold(on) {
    held = on; holdBtn.setAttribute('aria-pressed', on); bar.classList.toggle('is-held', on); $('span', holdBtn).textContent = on ? 'Play' : 'Pause';
    holdBtn.setAttribute('aria-label', on ? 'Play the slides' : 'Pause the slides');
  }
  setHold(held);
  holdBtn.addEventListener('click', () => setHold(!held));
  nextBtn.addEventListener('click', () => { takeOver(); if (at === N - 1 && beat === info[at].n - 1) return go(0); step(); });
  prevBtn.addEventListener('click', () => { takeOver(); if (footOpen) scrollTo({ top: 0, behavior: 'smooth' }); prev(); });

  /* Reading, clicking or typing on a slide restarts its clock */
  main.addEventListener('pointerdown', e => { if (!bar.contains(e.target)) elapsed = 0; });
  slides.forEach(s => s.addEventListener('scroll', () => { elapsed = Math.min(elapsed, 1500); if (s === slides[at]) paintHeader(); }, { passive: true }));

  /* Keys, wheel and swipe all move along; a slide with more to read scrolls first */
  const canScroll = (s, down) => down ? s.scrollTop + s.clientHeight < s.scrollHeight - 2 : s.scrollTop > 2;
  addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || root.classList.contains('menu-open')) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable], .afc-panel')) return;
    const fwd = ['ArrowRight', 'PageDown'].includes(e.key), bwd = ['ArrowLeft', 'PageUp'].includes(e.key);
    if (fwd || bwd || e.key === 'Home' || e.key === 'End') takeOver();
    if (fwd) { e.preventDefault(); step(); } else if (bwd) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); } else if (e.key === 'End') { e.preventDefault(); go(N - 1); }
  });
  let wheelAt = 0, wheelSum = 0, spent = false;
  addEventListener('wheel', e => {
    if (root.classList.contains('menu-open') || e.target.closest('.afc-panel')) return;
    const s = slides[at], down = e.deltaY > 0, dx = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (footOpen && (down || scrollY > 4)) return; // the footer scrolls as a page
    if (!dx && s.contains(e.target) && canScroll(s, down)) return;
    if (at === N - 1 && down && !dx) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelAt > 260) { wheelSum = 0; spent = false; } // a new gesture
    wheelAt = now; wheelSum += dx ? e.deltaX : e.deltaY;
    if (!spent && !moving && Math.abs(wheelSum) > 40) { spent = true; takeOver(); wheelSum > 0 ? step() : prev(); }
  }, { passive: false });
  let touch = null;
  main.addEventListener('touchstart', e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY, top: slides[at].scrollTop }; }, { passive: true });
  main.addEventListener('touchend', e => {
    if (!touch || bar.contains(e.target)) return;
    const t = e.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y, s = slides[at];
    const sideways = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3;
    const upright = Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.3 && Math.abs(s.scrollTop - touch.top) < 2 && !canScroll(s, dy < 0);
    if (e.target.closest('.dream-list') && sideways) return; // the dreams row scrolls sideways
    if (sideways || upright) takeOver();
    if (sideways) dx < 0 ? step() : prev();
    else if (upright && !(at === N - 1 && dy < 0)) dy < 0 ? step() : prev();
    touch = null;
  }, { passive: true });

  /* Links to a part of this page open its slide */
  const slideOf = el => slides.findIndex(s => s === el || s.contains(el));
  function openHash(hash, smooth) {
    const el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    const i = el ? slideOf(el) : -1;
    if (i < 0) return false;
    const f = info[i], has = b => b === el || b.contains(el);
    const k = f.list ? Math.max(0, f.list.findIndex(has)) : f.pages ? Math.max(0, f.pages.findIndex(p => p.some(has))) : 0;
    go(i, k, !smooth);
    return true;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname !== location.pathname || !u.hash) return;
    if (openHash(u.hash, true)) e.preventDefault();
  });

  /* The footer sits under the last slide */
  const foot = $('.foot');
  if (foot) new IntersectionObserver(([e]) => { footOpen = e.isIntersecting; }, { threshold: .05 }).observe(foot);
  addEventListener('resize', paint);

  slides.forEach(s => { s.style.visibility = 'hidden'; s.inert = true; });
  paginateAll();
  let again = 0;
  const repage = () => { clearTimeout(again); again = setTimeout(paginateAll, 200); };
  addEventListener('resize', repage);
  document.fonts.ready.then(repage);
  addEventListener('load', repage);
  if (!openHash(location.hash, false)) go(0, 0, true);
  last = performance.now(); frame = requestAnimationFrame(tick);
  reduced.addEventListener('change', () => setHold(reduced.matches || held));

  return { go, next, prev, get index() { return at; }, get beat() { return beat; }, get beats() { return info[at].n; }, fits: () => fits(slides[at]), get slide() { return slides[at]; }, hold: setHold };
})();
