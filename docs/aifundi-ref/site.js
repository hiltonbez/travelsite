/* Shared by every page: header, phone menu, film, fold-out rows. */
'use strict';
const $ = (q, root = document) => root.querySelector(q), $$ = (q, root = document) => [...root.querySelectorAll(q)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;
const TONES = ['mist', 'white', 'silver', 'slate', 'ink'];
const setTone = (el, name) => TONES.forEach(t => el.classList.toggle('t-' + t, t === name));
const toneOf = el => TONES.find(t => el.classList.contains('t-' + t));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const slideTone = s => (s.matches('.fear') ? null : toneOf(s)) || toneOf($('[class*="t-"]', s) || s) || 'ink';
const glide = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; // slow away, slow home

/* Header: takes the tone of whatever it is over, steps aside while you read on */
const head = $('#top'), toggle = $('.menu-toggle');
if (toggle && !/^\/contact/.test(location.pathname)) toggle.insertAdjacentHTML('beforebegin', '<a class="head-talk" href="/contact">Talk to us</a>');
let lastY = scrollY;
function paintHeader() {
  const open = root.classList.contains('menu-open');
  if (root.classList.contains('has-deck')) {
    const s = $('main .slide.is-on'), t = s && slideTone(s);
    if (t) setTone(head, t);
    head.classList.toggle('is-clear', !open && !!s && s.scrollTop < 30 && (!s.previousElementSibling || s.matches('.fear')));
    return;
  }
  const under = $$('main .hero, main .fear-view, main .tone, .foot').find(el => { const r = el.getBoundingClientRect(); return r.top <= 38 && r.bottom > 38; });
  if (under) setTone(head, toneOf(under));
  head.classList.toggle('is-clear', !open && (scrollY < 30 || !!under && under.matches('.fear-view')));
}
addEventListener('scroll', () => {
  const y = scrollY;
  lastY = y;
  paintHeader();
}, { passive: true });
head.addEventListener('focusin', () => head.classList.remove('is-away'));
addEventListener('resize', paintHeader);

function setMenu(open) {
  root.classList.toggle('menu-open', open); head.classList.toggle('menu-on', open);
  toggle.setAttribute('aria-expanded', open); $('.menu-word', toggle).textContent = open ? 'Close' : 'Menu';
  $('#main').inert = open; $('.foot').inert = open;
  paintHeader();
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
$$('.menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); toggle.focus(); } });
matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));
addEventListener('pageshow', () => setMenu(false));

/* The 3D library is large: it is fetched only on screens that will use it */
const loadThree = () => window.THREE ? Promise.resolve(true) : new Promise(done => {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload = () => done(true); s.onerror = () => done(false);
  document.head.append(s);
});

/* Films and their posters load only when they are about to be seen (posters wait in data-poster) */
const wakeFilms = scope => $$('video[data-poster]', scope).forEach(v => { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); });
if (!$('main[data-deck]')) wakeFilms(document);

/* Film plays only while it can be seen, and each picture has one way to stop it */
const ICON = '<svg class="stop" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/></svg><svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l9 6-9 6z"/></svg>';
const films = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => { v.inView = isIntersecting; runFilm(v); }), { threshold: .15 });
const runFilm = v => { const off = v.closest('.slide:not(.is-on)'); if (v.inView && !v.held && !off) v.play().catch(() => {}); else v.pause(); };
new Set($$('video:not(.film-player)').map(v => v.closest('.pic-fill') ? v.closest('section') : v.closest('.pic'))).forEach(frame => {
  const reel = $$('video', frame), b = document.createElement('button');
  reel.forEach(v => { v.muted = true; v.held = reduced.matches; films.observe(v); });
  b.type = 'button'; b.className = 'hold'; b.innerHTML = ICON; b.setAttribute('aria-label', 'Pause the film'); b.setAttribute('aria-pressed', reduced.matches);
  b.addEventListener('click', () => { const held = !reel[0].held; reel.forEach(v => { v.held = held; runFilm(v); }); b.setAttribute('aria-pressed', held); });
  ($('.crash-view', frame) || frame).append(b);
});

/* Fold-out rows; a link straight to a row opens it */
$$('.group summary').forEach(s => s.insertAdjacentHTML('beforeend', '<svg class="knob" viewBox="0 0 20 20" aria-hidden="true"><path d="M0 10H20"/><path d="M10 0V20"/></svg>'));
function openRow() {
  const row = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (row && row.matches('details')) { row.open = true; row.scrollIntoView(); }
}
addEventListener('hashchange', openRow); openRow();
paintHeader();

/* Scroll cue: shows there is more below the opening screen, gone once you start */
(() => {
  const first = $('main > section, main > div'), next = first && first.nextElementSibling;
  if (!next || $('main[data-deck]')) return; // the slide show has its own arrow
  const cue = document.createElement('a');
  cue.className = 'scroll-cue'; cue.href = '#' + (next.id || (next.id = 'more'));
  cue.innerHTML = '<span class="cue-word">Scroll</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8.5l5 5 5-5"/></svg>';
  cue.setAttribute('aria-label', 'Scroll down to see more');
  const slot = $('.dreams-head', first);
  if (slot && matchMedia('(min-width: 861px)').matches) { cue.classList.add('in-row'); slot.append(cue); } else document.body.append(cue);
  const fade = () => cue.classList.toggle('is-gone', scrollY > 80);
  addEventListener('scroll', fade, { passive: true }); fade();
})();
