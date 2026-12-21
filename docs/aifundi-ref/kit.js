'use strict';
/* ====================================================================
   1. THE STUDIO
   One kit of rigid solids, one set of lights. Nothing is ever scaled or
   swapped: a scene is only a new position for the same parts.
   At rest, each picture is the average of many renders with the lights
   moved a little each time. That is what gives true soft shadows.
==================================================================== */

// The two swooping pieces of the logo, in its own drawing units.
const PEAK = [[217, 284], [245, 366, 300, 451, 415, 473], [388, 486, 378, 516, 384, 555], [352, 530, 336, 499, 312, 462],
  [296, 437, 274, 425, 249, 425], [215, 425, 191, 449, 188, 480], [186, 506, 180, 526, 171, 543], [172, 488, 140, 458, 83, 464],
  [114, 450, 141, 430, 156, 404], [178, 366, 196, 326, 217, 284]];
const LEAF = [[333, 298], [342, 298, 350, 303, 354, 312], [393, 394], [408, 425, 436, 450, 474, 464],
  [420, 461, 366, 450, 324, 424], [298, 407, 288, 382, 288, 353], [288, 324, 306, 300, 333, 298]];
const logoX = x => (x - 276.5) / 100, logoY = y => (590 - y) / 100; // the mark is 4.65 wide, 3.88 tall, standing on 0

function makeStudio() {
  const THREE = window.THREE;
  if (!THREE) return null;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (e) { return null; }
  if (!renderer.capabilities.isWebGL2 || !renderer.extensions.get('EXT_color_buffer_float')) return null;
  renderer.setPixelRatio(1);
  renderer.autoClear = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  /* ---------------------------------------------------------- shapes */
  // Smooth the curves but keep the machined edges crisp.
  function crease(geometry, limit = 0.62) {
    const pos = geometry.attributes.position, count = pos.count, faces = [], at = new Map();
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const key = i => `${Math.round(pos.getX(i) * 5e3)},${Math.round(pos.getY(i) * 5e3)},${Math.round(pos.getZ(i) * 5e3)}`;
    for (let i = 0; i < count; i += 3) {
      a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
      const n = b.clone().sub(a).cross(c.clone().sub(a)); // length carries the area
      faces.push(n);
      for (let k = 0; k < 3; k++) { const id = key(i + k); at.has(id) ? at.get(id).push(n) : at.set(id, [n]); }
    }
    const normals = new Float32Array(count * 3), cos = Math.cos(limit), sum = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const own = faces[Math.floor(i / 3)], l = own.length() || 1;
      sum.set(0, 0, 0);
      for (const n of at.get(key(i))) if (n.dot(own) >= cos * l * n.length()) sum.add(n);
      sum.normalize().toArray(normals, i * 3);
    }
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    return geometry;
  }
  function solid(shape, depth, bevel = .022, curveSegments = 40) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments });
    g.translate(0, 0, -depth / 2 + bevel);
    return crease(g.index ? g.toNonIndexed() : g);
  }
  function outline(points, cx, cy) {
    const s = new THREE.Shape(), X = x => (x - cx) / 100, Y = y => (cy - y) / 100;
    points.forEach((p, i) => i === 0 ? s.moveTo(X(p[0]), Y(p[1])) : p.length === 2 ? s.lineTo(X(p[0]), Y(p[1]))
      : s.bezierCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), X(p[4]), Y(p[5])));
    return s;
  }
  const round = radius => new THREE.Shape(Array.from({ length: 144 }, (_, i) => new THREE.Vector2(Math.cos(i / 72 * Math.PI) * radius, Math.sin(i / 72 * Math.PI) * radius)));
  function rect(w, h, r = .02) {
    const s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    return s;
  }
  function ribShape(outer, inner) {
    const s = new THREE.Shape();
    s.moveTo(outer, 0); s.absarc(0, 0, outer, 0, Math.PI, false); s.lineTo(-inner, 0); s.absarc(0, 0, inner, Math.PI, 0, true); s.lineTo(outer, 0);
    return s;
  }
  const DEEP = .62; // thickness of the mark
  const FORMS = {
    peak: solid(outline(PEAK, 249, 555), DEEP, .02),          // stands on its feet
    leaf: solid(outline(LEAF, 381, 464), DEEP, .02),          // stands on its tip
    discS: solid(round(.51), DEEP, .03, 64),
    discL: solid(round(.555), DEEP, .03, 64),
    glass: solid(rect(.9, 1.2, .01), .9, .012),
    plate: solid(rect(2, .058, .008), 1.2, .008),
    fin: solid(rect(.045, 3, .008), .12, .008),
    slab: solid(rect(3.4, .12, .012), 2.7, .012),
    rib: solid(ribShape(1.2, 1.07), .16, .01, 64)
  };

  /* ------------------------------------------------------- materials */
  function texture(size, paint, rx, ry) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    paint(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    return t;
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const brushed = texture(512, (g, n) => {
    g.fillStyle = '#909090'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 5200; i++) { const v = 90 + rnd() * 110 | 0, x = rnd() * n, l = 60 + rnd() * 400; g.fillStyle = `rgba(${v},${v},${v},.16)`; const y = rnd() * n; g.fillRect(x, y, l, 1); g.fillRect(x - n, y, l, 1); }
  }, .5, .5);
  const honed = texture(512, (g, n) => {
    g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 900; i++) { const r = 8 + rnd() * 60, x = rnd() * n, y = rnd() * n, v = rnd() > .5 ? 255 : 205, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${v},${v},${v},.10)`); q.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 9000; i++) { const v = rnd() > .5 ? 255 : 170; g.fillStyle = `rgba(${v},${v},${v},.22)`; g.fillRect(rnd() * n, rnd() * n, 1, 1); }
  }, .45, .45);
  // A face turned on a lathe: fine rings, with the light fanning out from the centre.
  const turned = texture(1024, (g, n) => {
    const fan = g.createConicGradient(.5, n / 2, n / 2);
    [[0, 150], [.09, 246], [.2, 140], [.33, 214], [.46, 128], [.59, 250], [.71, 146], [.84, 206], [1, 150]].forEach(([a, v]) => fan.addColorStop(a, `rgb(${v},${v},${v})`));
    g.fillStyle = fan; g.fillRect(0, 0, n, n);
    for (let d = 2; d < n * .72; d += 1.5) { const v = rnd() > .5 ? 255 : 0; g.strokeStyle = `rgba(${v},${v},${v},${(.02 + rnd() * .07).toFixed(3)})`; g.beginPath(); g.arc(n / 2, n / 2, d, 0, 7); g.stroke(); }
  }, .86, .86);
  turned.offset.set(.5, .5); turned.encoding = THREE.sRGBEncoding;
  const col = hex => new THREE.Color(hex).convertSRGBToLinear();
  const MATTER = {
    stone: new THREE.MeshStandardMaterial({ color: col('#E2E7E6'), map: honed, roughness: .78, metalness: 0, envMapIntensity: .36 }),
    petrol: new THREE.MeshPhysicalMaterial({ color: col('#0C3A47'), roughness: .42, metalness: .25, clearcoat: .25, clearcoatRoughness: .35, envMapIntensity: .75 }),
    metal: new THREE.MeshStandardMaterial({ color: col('#C6CFD1'), roughness: .46, roughnessMap: brushed, bumpMap: brushed, bumpScale: .0012, metalness: 1, envMapIntensity: 1.05 }),
    steel: new THREE.MeshStandardMaterial({ color: col('#BFC9CC'), roughness: .4, metalness: 1, envMapIntensity: 1 }),
    turned: new THREE.MeshStandardMaterial({ color: col('#DCE3E4'), map: turned, roughness: .4, metalness: 1, envMapIntensity: 1.15 }),
    glass: new THREE.MeshPhysicalMaterial({ color: col('#041C25'), roughness: .05, metalness: 0, reflectivity: .9, clearcoat: 1, clearcoatRoughness: .03, transparent: true, opacity: .88, envMapIntensity: 1.1, emissive: col('#D5EEF4'), emissiveIntensity: 0 }),
    teal: new THREE.MeshPhysicalMaterial({ color: col('#0B4B59'), roughness: .07, metalness: .05, reflectivity: .85, clearcoat: 1, clearcoatRoughness: .04, transparent: true, opacity: .94, envMapIntensity: .8 })
  };

  // Daylight from a tall window, upper left: every surface falls gently away from it.
  const daylight = { value: 0 };
  Object.values(MATTER).forEach(m => m.userData.env = m.envMapIntensity);
  Object.values(MATTER).forEach(m => m.onBeforeCompile = shader => {
    shader.uniforms.daylight = daylight;
    shader.fragmentShader = 'uniform float daylight;\n' + shader.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      vec3 here = (inverse(viewMatrix) * vec4(-vViewPosition, 1.)).xyz;
      float fall = mix(.5, 1.3, smoothstep(-.1, 1.1, .34 + here.y * .105 - (here.x - daylight) * .075));
      reflectedLight.directDiffuse *= fall; reflectedLight.indirectDiffuse *= fall; reflectedLight.indirectSpecular *= mix(1., fall, .7); reflectedLight.directSpecular *= fall;`);
  });

  /* ---------------------------------------------- environment: a photo studio */
  function photoStudio() {
    const s = new THREE.Scene(), box = new THREE.BoxGeometry(1, 1, 1);
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide,
      vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec3 p; void main(){ float h = p.y; vec3 low = vec3(.13,.17,.19), mid = vec3(.30,.37,.41), top = vec3(.55,.63,.67); gl_FragColor = vec4(h < 0. ? mix(mid, low, min(1., -h * 2.4)) : mix(mid, top, h), 1.);\n#include <encodings_fragment>\n }' })));
    const lamp = (x, y, z, w, h, power) => {
      const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(power * .97, power, power * 1.02) }));
      m.position.set(x, y, z); m.scale.set(w, h, .2); m.lookAt(0, 0, 0); s.add(m);
    };
    lamp(-9, 9, 7, 9, 7, 5);       // key softbox
    lamp(0, 14, -1, 12, 6, 3);     // overhead
    lamp(13, 3, 3, 1.4, 11, 6);    // strip, right
    lamp(-13, 2, -5, 1.2, 10, 4);  // strip, left rear
    lamp(4, 4, -14, 14, 3, 2);     // low horizon behind
    lamp(3, 1, 13, 9, 9, .14);     // black flag behind the camera, so glass stays dark
    const maker = new THREE.PMREMGenerator(renderer), map = maker.fromScene(s, .025).texture;
    maker.dispose();
    return map;
  }

  const stage = new THREE.Scene(), solids = new THREE.Group(), mirror = new THREE.Group();
  stage.environment = photoStudio();
  stage.add(solids, mirror);
  mirror.scale.y = -1;

  // The floor is invisible: it only takes shadows and a faint reflection, so the page itself is the backdrop.
  const plane = new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2);
  const polish = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
    blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.SrcAlphaFactor,
    uniforms: { strength: { value: .17 } },
    vertexShader: 'varying vec3 p; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying vec3 p; uniform float strength; void main(){ vec3 v = normalize(cameraPosition - p); gl_FragColor = vec4(0., 0., 0., strength * (.35 + .65 * pow(1. - abs(v.y), 3.))); }'
  }));
  polish.renderOrder = -2;
  const floor = new THREE.Mesh(plane, new THREE.ShadowMaterial({ color: col('#04222F'), opacity: .62 }));
  floor.receiveShadow = true; floor.renderOrder = -1;
  stage.add(polish, floor);

  const key = new THREE.DirectionalLight(0xffffff, 1.9), dome = new THREE.DirectionalLight(0xeaf4f8, .85);
  [key, dome].forEach((l, i) => {
    l.castShadow = true;
    l.shadow.mapSize.set(i ? 1024 : 2048, i ? 1024 : 2048);
    Object.assign(l.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 70 });
    l.shadow.bias = -.0006; l.shadow.normalBias = .022; l.shadow.radius = i ? 5 : 2.5;
    stage.add(l, l.target);
  });

  /* Parts are grouped by form and material and drawn in one go each. A part is a
     plain Object3D you can move; `settle` copies every position to the graphics card. */
  function cast(list) {
    const sets = new Map(), parts = {}, real = new THREE.Group(), twin = new THREE.Group();
    solids.add(real); mirror.add(twin);
    for (const [name, form, matter] of list) {
      const id = form + matter;
      if (!sets.has(id)) sets.set(id, { form, matter, items: [] });
      const o = new THREE.Object3D(); o.rotation.order = 'YXZ';
      parts[name] = o; sets.get(id).items.push(o);
    }
    for (const set of sets.values()) {
      const n = set.items.length, m = new THREE.InstancedMesh(FORMS[set.form], MATTER[set.matter], n), r = new THREE.InstancedMesh(FORMS[set.form], MATTER[set.matter], n);
      r.instanceMatrix = m.instanceMatrix;
      m.castShadow = m.receiveShadow = true; m.frustumCulled = r.frustumCulled = false;
      if (MATTER[set.matter].transparent) r.renderOrder = -3;
      real.add(m); twin.add(r); set.mesh = m;
    }
    const settle = () => { for (const set of sets.values()) { set.items.forEach((o, i) => { o.updateMatrix(); set.mesh.setMatrixAt(i, o.matrix); }); set.mesh.instanceMatrix.needsUpdate = true; } };
    return { parts, settle, show: on => { real.visible = twin.visible = on; } };
  }

  /* ------------------------------------------------------- the camera's film */
  const film = { w: 0, h: 0 }, flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); quad.frustumCulled = false; sheet.add(quad);
  const VERT = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const layer = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.SrcAlphaFactor, uniforms: { t: { value: null } }, vertexShader: VERT,
    fragmentShader: 'varying vec2 u; uniform sampler2D t; void main(){ gl_FragColor = min(texture2D(t, u), vec4(12.)); }' });
  layer.blendSrc = THREE.OneFactor; layer.blendDst = THREE.OneFactor; layer.blendSrcAlpha = THREE.OneFactor; layer.blendDstAlpha = THREE.OneFactor;
  const develop = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { t: { value: null }, n: { value: 1 }, exposure: { value: .92 } }, vertexShader: VERT,
    fragmentShader: `varying vec2 u; uniform sampler2D t; uniform float n, exposure;
      vec3 aces(vec3 c){ // the ACES filmic fit by Stephen Hill
        mat3 a = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
        c = a * c * exposure / .6; c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081); return clamp(b * c, 0., 1.); }
      void main(){ vec4 s = texture2D(t, u) / n; float k = clamp(s.a, 0., 1.); vec3 c = aces(k > .0005 ? s.rgb / k : vec3(0.));
        c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); gl_FragColor = vec4(c * k, k); }` });
  function resizeFilm(w, h) {
    if (film.w === w && film.h === h) return;
    film.one && film.one.dispose(); film.sum && film.sum.dispose();
    const opts = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    film.one = new THREE.WebGLRenderTarget(w, h, opts);
    film.sum = new THREE.WebGLRenderTarget(w, h, { ...opts, type: renderer.extensions.get('OES_texture_float_linear') ? THREE.FloatType : THREE.HalfFloatType, depthBuffer: false });
    film.w = w; film.h = h; film.n = 0;
    renderer.setSize(w, h, false);
  }
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const camera = new THREE.PerspectiveCamera(20, 1, .3, 120);

  /* Point the camera. `shot` says how many world units must fit in the given
     part of the canvas, so every scene is framed the same way on every screen. */
  function aim(shot, w, h, area) {
    const ppu = Math.min(area.w / shot.w, area.h / shot.h), az = shot.az * Math.PI / 180, el = shot.el * Math.PI / 180, d = shot.d || 24;
    camera.fov = 2 * Math.atan(h / ppu / 2 / d) * 180 / Math.PI;
    camera.aspect = w / h;
    camera.position.set(shot.x + Math.sin(az) * Math.cos(el) * d, shot.y + Math.sin(el) * d, (shot.z || 0) + Math.cos(az) * Math.cos(el) * d);
    camera.lookAt(shot.x, shot.y, shot.z || 0);
    film.ox = w / 2 - (area.x + area.w / 2); film.oy = h / 2 - (area.y + area.h / 2);
  }

  // Take `count` exposures, starting from exposure number n, and add them to the film.
  function expose(w, h, n, count, mood, jitterSet = 0) {
    resizeFilm(w, h);
    const light = mood.light;
    for (let k = 0; k < count; k++) {
      const i = n + k + 1 + jitterSet, a = halton(i, 2), b = halton(i, 3), c = halton(i, 5), e = halton(i, 7);
      camera.setViewOffset(w, h, film.ox + a - .5, film.oy + b - .5, w, h);
      camera.updateProjectionMatrix();
      key.intensity = 2.5 * light; dome.intensity = .62 * light;
      mirror.rotation.set((c - .5) * .03, 0, (e - .5) * .03); // a honed floor blurs what it reflects
      const t = mood.x || 0;
      daylight.value = t;
      for (const m of Object.values(MATTER)) m.envMapIntensity = m.userData.env * (mood.env === undefined ? 1 : mood.env);
      MATTER.glass.emissiveIntensity = mood.glow || 0;
      key.target.position.set(t, 0, 0); dome.target.position.set(t, 0, 0);
      key.position.set(t - 15 + (c - .5) * 7, 21 + (e - .5) * 6, 13 + (a - .5) * 7);
      const r = Math.sqrt(b) * .97, p = c * Math.PI * 2;
      dome.position.set(t + r * Math.cos(p) * 30, Math.sqrt(1 - r * r) * 30 + .5, r * Math.sin(p) * 30);
      renderer.setRenderTarget(film.one); renderer.clear(); renderer.render(stage, camera);
      quad.material = layer; layer.uniforms.t.value = film.one.texture;
      renderer.setRenderTarget(film.sum); if (n + k === 0) renderer.clear();
      const auto = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
      renderer.render(sheet, flat);
      renderer.shadowMap.enabled = auto;
    }
    quad.material = develop; develop.uniforms.t.value = film.sum.texture; develop.uniforms.n.value = n + count;
    renderer.setRenderTarget(null); renderer.clear(); renderer.render(sheet, flat);
    return n + count;
  }

  return { film, THREE, renderer, stage, solids, mirror, MATTER, cast, aim, expose, key, floor, polish, develop };
}

/* ====================================================================
   2. THE KIT, AND WHAT IT BECOMES
==================================================================== */
const KIT = [
  ...Array.from({ length: 36 }, (_, i) => ['plate' + i, 'plate', 'stone']),
  ...Array.from({ length: 36 }, (_, i) => ['fin' + i, 'fin', 'steel']),
  ...Array.from({ length: 8 }, (_, i) => ['rib' + i, 'rib', 'stone']),
  ...Array.from({ length: 6 }, (_, i) => ['glass' + i, 'glass', 'glass']),
  ...Array.from({ length: 4 }, (_, i) => ['slab' + i, 'slab', 'stone']),
  ['peak', 'peak', 'petrol'], ['leaf', 'leaf', 'teal'], ['top', 'discS', 'turned'], ['left', 'discL', 'petrol'], ['right', 'discL', 'turned']
];

// A position is [x, y, z, turn about x, turn about y, turn about z], in metres and degrees.
const many = (name, n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => [name + i, f(i)]));
// The mark itself, standing with its feet at height y, turned about its own centre.
function theMark(x = 0, y = 0, z = 0, turn = 0) {
  const c = Math.cos(turn * Math.PI / 180), s = Math.sin(turn * Math.PI / 180), at = (px, py) => [x + px * c, y + py, z - px * s, 0, turn, 0];
  return { peak: at(logoX(249), logoY(555)), leaf: at(logoX(381), logoY(464)), top: at(logoX(281), logoY(253)), left: at(logoX(99.5), .555), right: at(logoX(453.5), .555) };
}
const mod = (a, n) => a % n, div = (a, n) => Math.floor(a / n);

const DREAMS = [
  { name: 'The AiFundi mark as a sculpture of petrol, glass and brushed metal on a stone plinth',
    ground: 'mist', light: 1, glow: 0, shot: { x: 0, y: 2.8, w: 7.6, h: 6.3, az: -24, el: 6, d: 20 },
    at: {
      ...many('rib', 8, i => [i % 2 ? 1.21 : -1.21, 0, -1.2 + div(i, 2) * .8]),
      ...many('glass', 6, i => [i % 2 ? 2.9 : -2.9, .6, -.9 + div(i, 2) * .905]),
      ...many('slab', 4, i => [i % 2 ? 1.705 : -1.705, 1.26 + div(i, 2) * .125, 0]),
      ...many('fin', 36, i => [i % 2 ? 1.505 : -1.505, 1.47, -1.11 + div(i, 2) * .13, 0, 0, 90]),
      ...many('plate', 36, i => [-2.01 + mod(i, 3) * 2.01, 1.53 + div(i, 6) * .06, div(i, 3) % 2 ? .603 : -.603]),
      ...theMark(0, 1.87)
    } },
  { name: 'A slim tower at night, lit from within, its floors turning as they rise', // A company that never sleeps
    ground: 'ink', light: .5, env: .8, glow: 1.05, shot: { x: 1.2, y: 4.05, w: 8.2, h: 9, az: -28, el: 5, d: 22 },
    at: {
      ...many('slab', 4, i => [-.2 + (i % 2) * 3.41, .06, i < 2 ? 1.35 : -1.355]),
      ...many('fin', 36, i => [Math.sin(i / 18 * Math.PI) * 1.02, 1.62, Math.cos(i / 18 * Math.PI) * 1.02, 0, i * 10, 0]),
      ...many('glass', 6, i => [0, i ? 3.72 + (i - 1) * .98 : .72, 0, 0, i * 17, 0]),
      ...many('plate', 36, i => [0, 3.16 + i * .142, 0, 0, i * 2.6, 0]),
      ...many('rib', 8, i => [2.0 + i * .42, .12, -1.5, 0, 90, 0]),
      ...theMark(3.3, .12, 1.0, -8)
    } },
  { name: 'A long curved viaduct on slender piers, with the logo arch as its gateway', // Customers on every continent
    ground: 'silver', light: 1, glow: 0, shot: { x: .6, y: 4.1, z: 0, w: 9, h: 9.4, az: 44, el: 4, d: 17 },
    at: (() => {
      const R = 26, road = u => { const a = u / R; return [R * Math.sin(a), R - R * Math.cos(a), a * 180 / Math.PI]; };
      const on = (u, y, off = 0) => { const [x, z, t] = road(u), k = t * Math.PI / 180; return [x - Math.sin(k) * off, y, -z + Math.cos(k) * off, 0, t, 0]; };
      const mark = theMark(0, 4.4, 0);
      return {
        ...many('fin', 36, i => on(-9.6 + div(i, 4) * 2.45 + (i % 2 ? .11 : -.11), 1.5, mod(i, 4) < 2 ? .34 : -.34)),
        ...many('rib', 8, i => on(-8.37 + i * 2.45, 3)),
        ...many('plate', 36, i => on(-9.2 + mod(i, 12) * 2.003, 4.24 + div(i, 12) * .06)),
        ...many('glass', 6, i => on([-9.6, -7.15, -4.7, 5.1, 7.55, 10.0][i], .6)),
        ...many('slab', 4, i => on(-12.2, 3.6 + i * .12)),
        ...mark
      };
    })() },
  { name: 'A quiet campus of floating stone roofs, slender columns and glass', // A team with time to think
    ground: 'white', light: 1, glow: 0, shot: { x: .9, y: 1.9, w: 10.4, h: 6, az: -34, el: 9, d: 20 },
    at: {
      ...many('plate', 36, i => { const step = div(i, 6); return [1.1 + mod(i, 3) * 2.01, .03 + step * .06, (div(i, 3) % 2 ? .603 : -.603) + 1.0 - step * .2]; }),
      ...many('fin', 36, i => i < 20 ? [.2 + i * .3, 1.86, -.95] : [.0 + (i - 20) % 8 * .86, 1.86, i < 28 ? .95 : .72]),
      slab0: [1.4, 3.42, 0], slab1: [4.81, 3.42, 0], slab2: [6.6, 1.27, -3.2], slab3: [3.19, 1.27, -3.2],
      ...many('glass', 6, i => [.6 + i * 1.1, i < 3 ? .97 : .97, -.2]),
      ...many('rib', 8, i => [8.2, 0, -1.6 + i * .42]),
      ...theMark(-2.9, 0, 1.2, 6)
    } },
  { name: 'A harbour crane reaching over a quay stacked with containers', // A new line of business
    ground: 'slate', light: .96, glow: 0, shot: { x: .2, y: 3.75, w: 13, h: 9.4, az: -32, el: 6, d: 20 },
    at: {
      ...many('slab', 4, i => [-5.1 + i * 3.41, .06, 0]),
      ...many('glass', 4, i => [i % 2 ? 1.4 : -1.4, .72, i < 2 ? .85 : -.85]), glass4: [-.1, 3.7, 0], glass5: [3.7, 1.67, .03, 0, 0, 90],
      ...many('fin', 12, i => [(mod(i, 4) % 2 ? 1.4 : -1.4) + (div(i, 4) - 1) * .16, 2.82, mod(i, 4) < 2 ? .85 : -.85]),
      ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['fin' + (12 + i), [-4.6 + mod(i, 3) * 3.0, 4.38 + (i > 5 ? .42 : 0), div(i, 3) % 2 ? .5 : -.5, 0, 0, 90]])),
      fin24: [0, 2.8, .85, 0, 0, 62], fin25: [0, 2.8, .85, 0, 0, -62], fin26: [0, 2.8, -.85, 0, 0, 62], fin27: [0, 2.8, -.85, 0, 0, -62],
      fin28: [-5.0, 3.1, .12], fin29: [-5.0, 3.1, -.12],
      ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => ['fin' + (30 + i), [-4.5 + mod(i, 3) * 3.0, .15, i < 3 ? 1.22 : -1.22, 0, 0, 90]])),
      ...many('plate', 36, i => { const s = div(i, 9); return [[3.7, 3.7, 5.75, 5.75][s], .15 + mod(i, 9) * .06 + [0, .56, 0, 0][s], [0, .06, .66, -.6][s], 0, 0, 0]; }),
      ...many('rib', 8, i => [-5.2 + i * .42, .0, -2.9, 0, 90, 0]),
      peak: [.1, 4.83, 0], leaf: [1.42, 5.74, 0], top: [-5.0, 1.12, 0], left: [2.35, 5.38, 0], right: [-5.0, 4.6, 0]
    } },
  { name: 'A skyline whose towers rise in even steps', // Numbers you can trust
    ground: 'mist', light: 1, glow: 0, shot: { x: 1.15, y: 2.9, w: 11.9, h: 7.2, az: -30, el: 8, d: 20 },
    at: {
      ...many('slab', 4, i => [-4.4 + i * 3.41, .06, 0]),
      ...many('plate', 36, i => { let t = 0, k = i; const n = [3, 5, 7, 9, 12]; while (k >= n[t]) { k -= n[t]; t++; } return [-5.2 + t * 1.62, .15 + k * .3, 0, 0, 90, 0]; }),
      glass0: [-5.2, .14, 0], glass1: [-3.58, .74, 0], glass2: [-1.96, .74, 0], glass3: [-.34, 1.25, 0], glass4: [1.28, .74, 0], glass5: [1.28, 1.95, 0],
      ...many('fin', 36, i => { const s = mod(i, 18), side = s < 5 ? [-.5 + s * .25, .75] : s < 10 ? [-.5 + (s - 5) * .25, -.75] : [s < 14 ? .5 : -.5, -.45 + mod(s - 10, 4) * .3]; return [2.9 + side[0], 1.62 + div(i, 18) * 3.01, side[1], 0, 0, 0]; }),
      ...many('rib', 8, i => [6.9, .0, -2.6 + i * .42]),
      ...theMark(5.9, .12, .5, 0)
    } }
];

/* The fear moment: far too close in the dark, then simply the mark, in daylight. */
const FEAR = {
  near: { x: -.75, y: 1.75, z: .3, w: 1.35, h: 1.25, az: -60, el: -7, d: 4.2 },
  far: { x: 0, y: 1.8, z: 0, w: 6.2, h: 5.4, az: -22, el: 6, d: 20 }
};
