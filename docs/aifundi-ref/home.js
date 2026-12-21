'use strict';
/* ====================================================================
   3. THE TWO LIVE PICTURES
   Nothing is drawn while the picture is at rest and fully exposed, while
   it is off screen, or while the tab is hidden. Machines that cannot
   draw this smoothly, and visitors who prefer less motion, get stills.
==================================================================== */
const RAD = Math.PI / 180, RESTED = 96;

const hero = $('#hero'), heroStill = $('#hero-still'), fear = $('#why'), fearView = $('#fear-view'), closer = $('#closer');
const isNarrow = w => w <= 860;
const heroArea = (w, h) => {
  if (!isNarrow(w)) return { x: w * .4, y: h * .1, w: w * .59, h: h * .7 };
  const top = hero.getBoundingClientRect().top, y = $('.hero-copy').getBoundingClientRect().bottom - top, b = $('.dreams').getBoundingClientRect().top - top;
  return { x: w * .03, y, w: w * .94, h: b - y - 14 };
};
const fearArea = (w, h) => isNarrow(w) ? { x: w * .04, y: h * .63, w: w * .92, h: h * .33 } : { x: w * .5, y: h * .12, w: w * .48, h: h * .74 };

function makeLive(studio) {
  const { THREE } = studio, quat = r => new THREE.Quaternion().setFromEuler(new THREE.Euler((r[3] || 0) * RAD, (r[4] || 0) * RAD, (r[5] || 0) * RAD, 'YXZ'));
  const kit = studio.cast(KIT), alone = studio.cast(KIT.slice(-5)), places = DREAMS.map(d => Object.fromEntries(KIT.map(([n]) => [n, { p: d.at[n], q: quat(d.at[n]) }])));
  const casts = [kit, alone];
  const set = (cast, at) => { for (const n in cast.parts) { const a = at[n]; cast.parts[n].position.set(a[0], a[1], a[2]); cast.parts[n].quaternion.copy(quat(a)); } cast.settle(); };
  set(alone, theMark()); set(kit, DREAMS[0].at);

  let samples = 3, ratio = Math.min(devicePixelRatio || 1, 2), owner = null, exposed = 0, frame = 0, last = 0, slow = 0;
  const size = canvas => {
    const b = canvas.getBoundingClientRect(), cap = isNarrow(innerWidth) ? 1.1e6 : 3.2e6, k = Math.min(ratio, isNarrow(innerWidth) ? 1.5 : 2, Math.sqrt(cap / Math.max(1, b.width * b.height)));
    return { cw: b.width, ch: b.height, w: Math.max(2, Math.round(b.width * k)), h: Math.max(2, Math.round(b.height * k)), k };
  };
  const scaled = (a, k) => ({ x: a.x * k, y: a.y * k, w: a.w * k, h: a.h * k });
  function film(view, cast, shot, area, mood, moving) {
    const s = size(view.canvas);
    if (owner !== view || moving || view.canvas.width !== s.w || view.canvas.height !== s.h) exposed = 0;
    if (exposed >= RESTED) return false;
    owner = view;
    casts.forEach(c => c.show(c === cast));
    studio.aim(shot, s.w, s.h, scaled(area(s.cw, s.ch), s.k));
    exposed = studio.expose(s.w, s.h, exposed, samples, { ...mood, x: shot.x });
    if (view.canvas.width !== s.w || view.canvas.height !== s.h) { view.canvas.width = s.w; view.canvas.height = s.h; }
    const g = view.canvas.getContext('2d');
    g.clearRect(0, 0, s.w, s.h); g.drawImage(studio.renderer.domElement, 0, 0);
    return exposed < RESTED;
  }

  /* The hero: parts travel from one building to the next */
  const heroView = { canvas: $('#stage'), seen: true, scene: 0, from: null, start: 0, mx: 0, my: 0, tx: 0, ty: 0, shot: { ...DREAMS[0].shot }, mood: { ...DREAMS[0] } };
  function go(i, instant) {
    const v = heroView;
    v.scene = i;
    if (instant) { set(kit, DREAMS[i].at); v.shot = { ...DREAMS[i].shot }; v.mood = { light: DREAMS[i].light, glow: DREAMS[i].glow, env: DREAMS[i].env || 1 }; v.from = null; exposed = 0; }
    else {
      v.from = Object.fromEntries(KIT.map(([n]) => [n, { p: kit.parts[n].position.toArray(), q: kit.parts[n].quaternion.clone() }]));
      v.fromShot = { ...v.shot }; v.fromMood = { ...v.mood }; v.start = performance.now();
    }
    wake();
  }
  const SPAN = 1800, STAGGER = 800, TOTAL = SPAN + STAGGER;
  function moveHero(now) {
    const v = heroView, to = places[v.scene], d = DREAMS[v.scene], t = now - v.start, e = glide(clamp(t / TOTAL));
    KIT.forEach(([n], i) => {
      const a = v.from[n], b = to[n], o = kit.parts[n], u = clamp((t - (i * 29 % KIT.length) / KIT.length * STAGGER) / SPAN), m = glide(u);
      // out and up first, then down into place, so parts never push through the floor
      const far = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2], b.p[1] - a.p[1]), lift = Math.sin(Math.PI * m) * Math.min(1.7, far * .22);
      o.position.set(lerp(a.p[0], b.p[0], m), Math.max(lerp(a.p[1], b.p[1], m), Math.min(a.p[1], b.p[1])) + lift, lerp(a.p[2], b.p[2], m));
      o.quaternion.slerpQuaternions(a.q, b.q, m);
    });
    kit.settle();
    for (const k of ['x', 'y', 'z', 'w', 'h', 'az', 'el', 'd']) v.shot[k] = lerp(v.fromShot[k] || 0, d.shot[k] || 0, e);
    v.mood.light = lerp(v.fromMood.light, d.light, e); v.mood.glow = lerp(v.fromMood.glow, d.glow, e); v.mood.env = lerp(v.fromMood.env || 1, d.env || 1, e);
    if (t >= TOTAL) go(v.scene, true);
  }
  function drawHero(now) {
    const v = heroView;
    let moving = false;
    if (v.from) { moveHero(now); moving = true; }
    if (Math.abs(v.tx - v.mx) + Math.abs(v.ty - v.my) > .004) { v.mx += (v.tx - v.mx) * .06; v.my += (v.ty - v.my) * .06; moving = true; }
    const more = film(v, kit, { ...v.shot, az: v.shot.az + v.mx * 7, el: Math.max(2, v.shot.el + v.my * 3) }, heroArea, v.mood, moving);
    return more || moving;
  }

  /* The fear moment: one slow pull back, driven by the scroll */
  const fearStage = { canvas: $('#fear-stage'), seen: false, p: -1, goal: 0 };
  function drawFear() {
    const v = fearStage, first = v.p < 0;
    if (first) v.p = v.goal;
    let moving = first;
    if (Math.abs(v.goal - v.p) > .0008) { v.p += (v.goal - v.p) * .12; moving = true; }
    const e = glide(clamp((v.p - .06) / .74)), a = FEAR.near, b = FEAR.far, shot = {};
    for (const k of ['x', 'y', 'z', 'az', 'el']) shot[k] = lerp(a[k], b[k], e);
    for (const k of ['w', 'h', 'd']) shot[k] = a[k] * Math.pow(b[k] / a[k], e);
    const near = (w, h) => isNarrow(w) ? { x: 0, y: h * .45, w, h: h * .55 } : { x: w * .22, y: 0, w: w * .78, h };
    const area = (w, h) => { const n = near(w, h), f = fearArea(w, h); return { x: lerp(n.x, f.x, e), y: lerp(n.y, f.y, e), w: lerp(n.w, f.w, e), h: lerp(n.h, f.h, e) }; };
    const more = film(v, alone, shot, area, { light: lerp(.16, 1, e ** 1.4), env: lerp(.2, 1, e ** 1.2), glow: 0 }, moving);
    return more || moving;
  }

  /* The two long stories: scroll carries the parts from scene to scene */
  function makeStory(tale) {
    const cast = studio.cast(tale.kit), at = tale.scenes.map(s => Object.fromEntries(tale.kit.map(([n]) => [n, { p: s.at[n], q: quat(s.at[n]) }]))), n = tale.kit.length;
    const v = { canvas: tale.canvas, seen: false, p: -1, shot: {}, mood: {} };
    casts.push(cast);
    function pose() {
      const i = Math.min(at.length - 2, Math.floor(v.p)), f = clamp((v.p - i - .1) / .8), A = tale.scenes[i], B = tale.scenes[i + 1], e = glide(f);
      tale.kit.forEach(([name], k) => {
        const a = at[i][name], b = at[i + 1][name], o = cast.parts[name], falls = tale.falls && i === 0;
        // falling is gravity, column by column; building is slow and careful
        const m = falls ? clamp(f * 1.9 - (6 - (k + 1) % 7) / 7 * .9) ** 2.4 : glide(clamp(f * 1.5 - (k * 29 % n) / n * .5));
        const far = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]), lift = falls ? 0 : Math.sin(Math.PI * m) * Math.min(1.5, far * .25);
        o.position.set(lerp(a.p[0], b.p[0], m), lerp(a.p[1], b.p[1], m) + lift, lerp(a.p[2], b.p[2], m));
        o.quaternion.slerpQuaternions(a.q, b.q, m);
      });
      cast.settle();
      for (const k of ['x', 'y', 'z', 'w', 'h', 'az', 'el', 'd']) v.shot[k] = lerp(A.shot[k], B.shot[k], e);
      v.mood = { light: lerp(A.light, B.light, e), env: lerp(A.env, B.env, e), glow: 0 };
    }
    v.draw = () => {
      const goal = tale.at(), first = v.p < 0, moving = first || Math.abs(goal - v.p) > .0008;
      if (moving) { v.p = first ? goal : v.p + (goal - v.p) * .1; pose(); }
      return film(v, cast, v.shot, (w, h) => ({ x: w * .05, y: h * .08, w: w * .9, h: h * .68 }), v.mood, moving) || moving;
    };
    return v;
  }
  heroView.draw = drawHero; fearStage.draw = drawFear;
  const views = [heroView, ...STORIES.map(makeStory), fearStage];
  // Two pictures can share the screen: expose the one nearest the middle.
  const inFront = () => { const on = views.filter(v => v.seen); return on.find(v => { const r = v.canvas.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; }) || on[0]; };

  function tick(now) {
    frame = 0;
    const dt = now - last; last = now;
    const front = inFront(), more = front ? front.draw(now) : false;
    if (more && exposed <= samples && dt < 400) { // only judge speed while things are moving
      slow = lerp(slow, dt, .12);
      if (slow > 30 && (samples > 1 || ratio > .9)) { if (samples > 1) samples--; else ratio = Math.max(.85, Math.min(ratio, 2) * .85); slow = 16; }
    }
    if (more) wake();
  }
  function wake() { if (!frame && !document.hidden && live === api) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  views.forEach(v => new IntersectionObserver(([e]) => { v.seen = e.isIntersecting; wake(); }).observe(v.canvas));
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(() => { exposed = 0; wake(); }).observe(hero);

  // How long do two exposures really take on this machine?
  function timing() {
    const px = new Uint8Array(4), g = studio.renderer.getContext(), run = () => { go(heroView.scene, true); film(heroView, kit, heroView.shot, heroArea, heroView.mood, true); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); };
    run();
    const t = performance.now(); run();
    return (performance.now() - t) / samples;
  }
  const api = { go, wake, timing, heroView, fearStage };
  return api;
}
let live = null;

/* ====================================================================
   4. THE PAGE
==================================================================== */
/* Phones (and machines without the live kit) get filmed copies of the builds, see-through so the ground shows.
   Safari plays HEVC with alpha (.mov); everything else plays VP9 with alpha (.webm). */
const heroMove = $('#hero-move'), fearMove = $('#fear-move'), ua = navigator.userAgent;
const filmExt = /AppleWebKit/.test(ua) && !/Chrome\/|Android|Firefox\//.test(ua) ? 'mov' : 'webm';
const filmUrl = name => `/media/${name}.${filmExt}?v=3`;
const filmable = () => !live && !reduced.matches && isNarrow(innerWidth);
function playFilm(v, name, started, ended, failed) {
  const turn = v.turn = (v.turn || 0) + 1, url = filmUrl(name);
  if (!v.src.endsWith(url)) { v.src = url; v.load(); }
  v.onplaying = () => { if (turn === v.turn) { v.classList.add('is-on'); started(); } };
  v.onended = () => { if (turn !== v.turn) return; ended(); setTimeout(() => { if (turn === v.turn) v.classList.toggle('is-on', false); }, 1500); };
  v.currentTime = 0;
  const run = v.play();
  if (run) run.catch(() => { if (turn === v.turn) { v.classList.toggle('is-on', false); failed(); } });
}
function stopFilm(v) { v.turn = (v.turn || 0) + 1; v.classList.toggle('is-on', false); v.pause(); }
const warmed = new Set();
function warm(name) { if (filmable() && !warmed.has(name)) { warmed.add(name); fetch(filmUrl(name)).catch(() => {}); } }
function warmFilms() { // the first film early, so it starts at once; each later one while the one before plays
  if (!filmable()) return;
  warm('hero-move1');
}
const dreamList = $('#dream-list'), dreamButtons = $$('button', dreamList), pause = $('#pause'), stageCanvas = $('#stage');
let dream = 0, autoplay = !reduced.matches, timer = 0;
function showDream(i, instant) {
  const was = dream;
  dream = i;
  const d = DREAMS[i];
  setTone(hero, d.ground);
  stageCanvas.setAttribute('aria-label', d.name);
  dreamButtons.forEach((b, k) => b.setAttribute('aria-pressed', k === i - 1));
  const on = dreamButtons[i - 1];
  if (on && dreamList.scrollWidth > dreamList.clientWidth + 4) dreamList.scrollTo({ left: on.offsetLeft - dreamButtons[0].offsetLeft, behavior: reduced.matches ? 'auto' : 'smooth' });
  if (live) live.go(i, instant);
  else {
    const src = `/media/a-dream${i}.webp`, small = `/media/a-dream${i}-m.webp`, next = new Image();
    next.onload = () => { if (dream === i) { heroStill.previousElementSibling.srcset = small; heroStill.src = src; heroStill.classList.add('is-on'); } };
    const fade = () => { stopFilm(heroMove); heroStill.classList.toggle('is-on', false); setTimeout(() => { next.src = isNarrow(innerWidth) ? small : src; }, 900); };
    if (i < 5) warm(`hero-move${i + 1}`); else warm('fear-move');
    if (instant) next.src = isNarrow(innerWidth) ? small : src;
    else if (i === was + 1 && filmable()) playFilm(heroMove, `hero-move${i}`, () => heroStill.classList.toggle('is-on', false), () => { next.src = small; }, fade);
    else fade();
  }
  paintHeader();
}
function schedule(wait) {
  clearTimeout(timer);
  if (deck) return; // in the slide show, the slide's clock turns the dreams
  if (autoplay) timer = setTimeout(() => {
    if (!document.hidden && hero.getBoundingClientRect().bottom > 200) showDream(dream % 5 + 1);
    schedule(3900); // build (2.6s) then a short beat before the next dream
  }, wait);
}
function setAutoplay(on) { autoplay = on; pause.textContent = on ? 'Pause' : 'Play'; schedule(600); }
dreamButtons.forEach((b, i) => b.addEventListener('click', () => { if (deck) { deck.hold(true); deck.go(0, i + 1); } else { setAutoplay(false); showDream(i + 1); } }));
pause.addEventListener('click', () => setAutoplay(!autoplay));
hero.addEventListener('pointermove', e => {
  if (!live || e.pointerType === 'touch') return;
  live.heroView.tx = e.clientX / innerWidth - .5; live.heroView.ty = e.clientY / innerHeight - .5; live.wake();
});

/* Tough times: a market falls, and a small business is built from what is left */
const crash = $('#thrive'), turn = $('.turn'), cost = $('.cost'), points = $$('.turn-words li'), costSteps = $$('.cost-steps li');
const through = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
function alongTurn() { // the fall comes first, then each of the four points rebuilds a part
  const view = isNarrow(innerWidth) ? innerHeight * .88 : innerHeight * .62, top = turn.getBoundingClientRect().top;
  const marks = [top + innerHeight * .1, top + innerHeight * .62, ...points.map(p => { const r = p.getBoundingClientRect(); return r.top + 70 - view; })];
  for (let i = 0; i < marks.length - 1; i++) { if (i === 0 && marks[0] > 0) return 0; if (marks[i + 1] > 0) return i + clamp(-marks[i] / Math.max(1, marks[i + 1] - marks[i])); }
  return marks.length - 1;
}
const STORIES = [
  { section: turn, kit: TURN_KIT, scenes: TURN_SCENES, canvas: $('#turn-stage'), at: alongTurn, falls: true },
  { section: cost, kit: COST_KIT, scenes: COST_SCENES, canvas: $('#cost-stage'), at: () => clamp(through(cost) * 1.08 - .03) * 5 }
].filter(s => s.section && s.canvas); // a story runs only where its section is on the page
let told = [];
function tellStories() {
  if (reduced.matches) return; // the finished pictures stand still
  if (!deck) crash.classList.toggle('is-turned', through(crash) > .42);
  STORIES.forEach((s, i) => {
    const n = Math.round(s.at());
    if (told[i] === n) return;
    told[i] = n; setTone(s.section, s.scenes[n].ground);
    $$('.still', s.section).forEach((img, k) => { if (Math.abs(k - n) < 2) img.loading = 'eager'; img.classList.toggle('is-on', k === n); });
    if (s.section === cost) cost.classList.toggle('is-finished', n === 5);
    if (s.section === cost) costSteps.forEach((li, k) => { li.classList.toggle('is-done', k < n); li.classList.toggle('is-now', k === n - 1); });
  });
  if (live) live.wake();
}
if (!reduced.matches) [crash, turn, cost].filter(Boolean).forEach(s => s.classList.add('is-rolling')); else crash.classList.add('is-turned');
addEventListener('scroll', tellStories, { passive: true }); addEventListener('resize', tellStories);

/* Fear */
const fearStills = $$('[data-fear]');
function lightFear(far) {
  setTone(fearView, far ? 'mist' : 'ink');
  closer.textContent = far ? 'Look closer again' : 'Step back and look';
  $('#fear-stage').setAttribute('aria-label', far ? 'The AiFundi mark standing calmly in daylight' : 'A dark mass, seen too close to make out');
  fearStills.forEach(s => s.classList.toggle('is-on', !live && +s.dataset.fear === +far));
}
addEventListener('scroll', trackFear, { passive: true }); addEventListener('resize', trackFear);
function trackFear() {
  if (!live || deck) return;
  const r = fear.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight));
  if (Math.abs(p - live.fearStage.goal) > .0005) { live.fearStage.goal = p; if (live.fearStage.seen) live.wake(); }
  const far = p > .4;
  if (far !== (toneOf(fearView) === 'mist')) lightFear(far);
}
closer.addEventListener('click', () => {
  const far = toneOf(fearView) === 'mist';
  if (deck) return deck.go(deck.index, far ? 0 : 1);
  if (!live) return lightFear(!far);
  const top = fear.getBoundingClientRect().top + scrollY;
  scrollTo({ top: far ? top : top + (fear.offsetHeight - innerHeight) * .9, behavior: 'smooth' });
});

/* In the slide show, time does what the scroll did: the market falls, then the
   workshop lights up; the dark mass is seen close, then the view pulls back */
let pull = 0;
function stepFear() {
  if (!deck || deck.slide !== fear) return;
  const far = deck.beat > 0;
  if (!live) {
    if (!far || !filmable()) { stopFilm(fearMove); return lightFear(far); }
    let toned = 0;
    return playFilm(fearMove, 'fear-move', () => { fearStills.forEach(x => x.classList.toggle('is-on', false)); fearMove.classList.add('is-dim'); requestAnimationFrame(() => fearMove.classList.toggle('is-dim', false)); toned = setTimeout(() => setTone(fearView, 'mist'), 1300); },
      () => { clearTimeout(toned); lightFear(true); }, () => lightFear(true));
  }
  cancelAnimationFrame(pull);
  const from = live.fearStage.goal, to = far ? 1 : 0, start = performance.now(), span = far ? 3400 : 900;
  if (!far) { live.fearStage.goal = 0; lightFear(false); live.wake(); return; }
  const run = now => {
    const t = clamp((now - start) / span), g = lerp(from, to, glide(t));
    live.fearStage.goal = g; live.wake();
    if ((g > .4) !== (toneOf(fearView) === 'mist')) lightFear(g > .4);
    if (t < 1) pull = requestAnimationFrame(run);
  };
  pull = requestAnimationFrame(run);
}
if (deck) document.addEventListener('deck:beat', ({ detail: { slide, beat } }) => {
  if (slide === crash) crash.classList.toggle('is-turned', beat > 0 || reduced.matches);
  if (slide === fear) stepFear();
  if (slide === hero && !reduced.matches && beat !== dream) showDream(beat);
});

/* Begin with stills, then hand over to the live kit if this machine is up to it */
function useStills() { live = null; fear.classList.add('is-still'); stageCanvas.style.visibility = $('#fear-stage').style.visibility = 'hidden'; heroStill.classList.add('is-on'); lightFear(false); }
pause.hidden = reduced.matches || !!deck; // the slide bar has its own Pause
showDream(reduced.matches ? 1 : 0, true);
useStills();
tellStories();
async function begin() {
  const forced = /[?&]live/.test(location.search); // ?live skips the speed check
  const small = isNarrow(innerWidth) || (navigator.connection && navigator.connection.saveData);
  const studio = (reduced.matches || small) && !forced ? null : (await loadThree()) && makeStudio();
  if (studio) {
    const api = makeLive(studio);
    if (forced || api.timing() < 160) {
      live = api;
      stageCanvas.style.visibility = $('#fear-stage').style.visibility = '';
      fear.classList.remove('is-still'); heroStill.classList.remove('is-on'); turn?.classList.add('is-live'); cost?.classList.add('is-live');
      live.go(dream, true); lightFear(false); trackFear();
      if (deck) stepFear(); else if (location.hash === '#why' || location.hash === '#thrive') $(location.hash).scrollIntoView();
    }
  }
  schedule(live ? 3200 : 4200);
}
document.fonts.ready.then(() => setTimeout(begin, 60));
addEventListener('load', () => setTimeout(warmFilms, 1200));
reduced.addEventListener('change', () => location.reload());
