/* Two stories told with the same parts.
   TURN: columns stand like a chart, fall like a chart, and are rebuilt as steps. The mark never moves.
   COST: a heavy tangle, taken apart, thinned out, sorted, straightened and set running. */
const TURN_KIT = [
  ['base', 'slab', 'stone'], ['peak', 'peak', 'petrol'], ['leaf', 'leaf', 'teal'], ['left', 'discL', 'petrol'], ['right', 'discL', 'turned'], ['top', 'discS', 'turned'],
  ...Array.from({ length: 84 }, (_, i) => ['p' + i, 'plate', 'stone']), ...Array.from({ length: 10 }, (_, i) => ['g' + i, 'glass', 'glass'])
];
const chance = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const TURN_SCENES = (() => {
  const rnd = chance(23), X = c => -1.7 + c * 1.42, Z = -.9;
  const still = { base: [-3.5, .06, 1.7], ...theMark(-3.5, .12, 1.7) };
  const high = { ...still }, fallen = { ...still }, standing = Array.from({ length: 7 }, () => []), loose = [];
  const FELL = [12, 10, 7, 5, 3, 1, 0], RISE = [3, 5, 7, 10, 14, 20, 25], CORES = [0, 0, 0, 1, 2, 3, 4], layers = {};
  for (let i = 0; i < 84; i++) {
    const c = i % 7, k = i / 7 | 0, n = 'p' + i;
    high[n] = [X(c), .03 + k * .24, Z, 0, 90, 0];
    if (k < FELL[c]) { standing[c].push(n); fallen[n] = [X(c) + k * k * .006 * (c + 1), .03 + k * .17, Z, 0, 90 + k * c * 1.2, 0]; }
    else { const heap = Math.min(6, c + (k % 3 === 0 ? 1 : 0)), l = layers[heap] = (layers[heap] || 0) + 1; loose.push(n); fallen[n] = [X(heap) + .5 + (rnd() - .5) * 1.1, .03 + l * .066, 1.5 + (rnd() - .5) * 1.2, 0, rnd() * 180, (rnd() - .5) * 4]; }
  }
  for (let g = 0; g < 10; g++) { high['g' + g] = [X(g % 5), .64 + (g / 5 | 0) * 1.2, Z]; fallen['g' + g] = g < 2 ? [X(g), .62, Z] : [X(g - 2) + .8, .45, 3.0 + (g % 3) * .35, -90, 0, g * 37]; }
  const scenes = [], now = { ...fallen }, free = []; let core = 0;
  [[0, 1, 2], [3, 4], [5], [6]].forEach(cols => {
    for (const c of cols) free.push(...standing[c].splice(RISE[c]));
    for (const c of cols) {
      const own = standing[c];
      for (let k = 0; k < RISE[c]; k++) now[own[k] || free.shift() || loose.pop()] = [X(c), .03 + k * .2, Z, 0, 90, 0];
      for (let k = 0; k < CORES[c]; k++) now['g' + (core++)] = [X(c), .64 + k * 1.2, Z];
    }
    free.forEach((n, j) => now[n] = [.2, .03 + j * .0605, 1.7, 0, 0, 0]);
    if (core < 1) now.g0 = [.4, .45, 3.3, -90, 0, 50];
    if (core < 2) now.g1 = [1.9, .45, 2.9, -90, 0, 20];
    scenes.push({ ...now });
  });
  const shot = (x, y, w, h, az, el) => ({ x, y, z: 0, w: w * 1.07, h, az, el, d: 22 });
  return [
    { ground: 'slate', light: .85, env: .9, shot: shot(.9, 1.8, 12.6, 5.2, -22, 8), at: high },
    { ground: 'ink', light: .42, env: .7, shot: shot(.9, 1.3, 12.2, 4.6, -26, 11), at: fallen },
    { ground: 'ink', light: .62, env: .85, shot: shot(.9, 1.6, 12.2, 5, -25, 9), at: scenes[0] },
    { ground: 'slate', light: .85, env: 1, shot: shot(.9, 1.9, 12.4, 5.2, -24, 8), at: scenes[1] },
    { ground: 'silver', light: .95, env: 1, shot: shot(.9, 2.1, 12.6, 5.6, -23, 7), at: scenes[2] },
    { ground: 'mist', light: 1, env: 1, shot: shot(.9, 2.4, 12.8, 6, -22, 6), at: scenes[3] }
  ];
})();

const COST_KIT = [
  ...Array.from({ length: 44 }, (_, i) => ['p' + i, 'plate', 'stone']), ...Array.from({ length: 28 }, (_, i) => ['f' + i, 'fin', 'steel']),
  ...Array.from({ length: 9 }, (_, i) => ['r' + i, 'rib', 'stone']), ...Array.from({ length: 7 }, (_, i) => ['g' + i, 'glass', 'glass']),
  ['d0', 'discL', 'petrol'], ['d1', 'discL', 'turned'], ['d2', 'discS', 'turned'], ['d3', 'discL', 'turned'], ['d4', 'discS', 'petrol']
];
const COST_SCENES = (() => {
  const rnd = chance(41), r = (a, b) => a + rnd() * (b - a), heap = {}, apart = {}, fewer = {}, sorted = {}, track = {}, running = {};
  const kept = n => ({ p: 12, f: 8, r: 5, g: 0, d: 3 })[n[0]] > +n.slice(1);
  COST_KIT.forEach(([n]) => {
    const k = n[0], i = +n.slice(1), t = r(0, 6.283);
    if (k === 'p') { const q = i / 44, s = 2.5 * (1 - q) + .15; heap[n] = [Math.cos(t) * s * r(.5, 1), .08 + q * 2.5, Math.sin(t) * s * .7, r(-13, 13), r(0, 180), r(-13, 13)]; }
    if (k === 'f') heap[n] = [r(-2, 2), r(.9, 1.9), r(-1, 1), r(-70, 70), r(0, 180), r(-70, 70)];
    if (k === 'r') heap[n] = [r(-2.4, 2.4), r(.1, 1.1), r(-.9, 1.1), r(-30, 30), r(0, 180), r(-50, 50)];
    if (k === 'g') heap[n] = [Math.cos(i * .9) * 2.5, .62, Math.sin(i * .9) * 1.6, 0, r(0, 90), 0];
    if (k === 'd') heap[n] = [[-2.9, 1.4, 2.9, -.3, .2][i], [.555, 1.7, .51, .555, 2.95][i], [1.6, 1.2, 1.4, 2.2, 0][i], 0, r(-60, 60), 0];
    const h = heap[n];
    apart[n] = [h[0] * 1.75, .35 + h[1] * 1.45, h[2] * 1.7, h[3] * .5, h[4], h[5] * .5];
    const away = [h[0] < 0 ? -26 - i * .3 : 26 + i * .3, Math.max(.6, h[1]), h[2] * 2 - 4, h[3], h[4] + 60, h[5]];
    if (!kept(n)) { fewer[n] = sorted[n] = track[n] = running[n] = away; return; }
    if (k === 'p') { fewer[n] = [-1.3 + (i % 3) * 1.3 + r(-.2, .2), .03 + (i / 3 | 0) * .064, r(-.5, .5), 0, r(0, 180), 0]; sorted[n] = [-3.2, .03 + i * .0605, 0, 0, 0, 0]; track[n] = running[n] = [-5 + (i % 6) * 2.003, 1.232 + (i / 6 | 0) * .0605, 0]; }
    if (k === 'f') { fewer[n] = [r(-.6, 2.2), .36 + i * .05, r(-.6, .6), 90, r(0, 180), 0]; sorted[n] = [-.7 + i * .2, .07, 0, 90, 0, 0]; track[n] = running[n] = [-4.5 + (i % 4) * 3.003, 1.347, i < 4 ? .2 : -.2, 0, 0, 90]; }
    if (k === 'r') { fewer[n] = [-2.6 + i * 1.3, 0, -1.6, 0, r(-40, 40), 0]; sorted[n] = [2.6, 0, .8 - i * .4]; track[n] = running[n] = [-4.8 + i * 2.4, 0, 0]; }
    if (k === 'd') { const y = i === 2 ? .51 : .555; fewer[n] = [[-2.8, 2.9, .2][i], y, [1.3, 1.1, 1.8][i], 0, [-20, 30, 5][i], 0]; sorted[n] = [4.7 + i * .0, y, 1.1 - i * 1.0, 0, 0, 0]; track[n] = [-5.3 + i * 1.25, 1.37 + y, 0]; running[n] = [[4.6, 1.2, -2.6][i], 1.37 + y, 0, 0, 0, -400]; }
  });
  const shot = (x, y, w, h, az, el) => ({ x, y, z: 0, w, h, az, el, d: 22 });
  return [
    { ground: 'slate', light: .8, env: .9, shot: shot(0, 1.6, 8.8, 5, -24, 12), at: heap },
    { ground: 'silver', light: .9, env: 1, shot: shot(0, 2.3, 12.6, 7, -30, 12), at: apart },
    { ground: 'silver', light: .95, env: 1, shot: shot(.1, .7, 8.6, 3.2, -24, 16), at: fewer },
    { ground: 'mist', light: 1, env: 1, shot: shot(.6, .7, 10.4, 3.4, -18, 17), at: sorted },
    { ground: 'mist', light: 1, env: 1, shot: shot(0, 1, 13, 3.4, -20, 9), at: track },
    { ground: 'white', light: 1, env: 1, shot: shot(0, 1.1, 12.6, 3.4, -24, 7), at: running }
  ];
})();
