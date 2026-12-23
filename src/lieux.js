import * as THREE from 'three';
import { decorCabine } from './siege.js';
import { petit, regler, NETTETE } from './appareil.js';
import { rythmer } from './rythme.js';
// La promenade : des photos reconstruites en relief, le tour du car, puis la cabine 3D. Tout dépend d'une seule valeur, le défilement.
const B = (v, a, b) => Math.min(b, Math.max(a, v)), doux = t => { t = B(t, 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k;
// Coordonnées en part de la photo (0 à 1). fuite : point de fuite ; mur : mur du fond (gauche, haut, droite, bas) à la distance « loin ».
// plans : silhouettes posées devant ou derrière, [distance] ou [u1, distance1, u2, distance2]. de et vers : cadrage ; cible : point vers lequel on marche ; pas : part du chemin parcourue.
export const PHOTOS = {
  'gare-facade': { fuite: [.5, .66], mur: [-9, -9, 9, .735], loin: 10, t: .42, plans: [[[[.392, .505], [.566, .505], [.566, .715], [.392, .715]], [17]], [[[.6, .505], [.775, .505], [.785, .715], [.6, .715]], [17]], [[[.375, .64], [.415, .64], [.415, .74], [.375, .74]], [9]], [[[.69, .64], [.725, .64], [.725, .74], [.69, .74]], [9]]], de: [.5, .52], vers: [.48, .6], mob: [[.3, .5], [.48, .6]], cible: [.482, .6], pas: .5 },
  'gare-quai': { fuite: [.38, .35], mur: [.2, .13, .545, .47], loin: 10, t: .46, plans: [[[[.505, .42], [.52, .34], [.74, .39], [.83, .39], [.825, .6], [.74, .665], [.62, .6], [.5, .48]], [.5, 9, .72, 4.3]], [[[.305, .5], [.33, .38], [.45, .37], [.5, .47], [.505, .74], [.35, .8], [.32, .76]], [3]]], de: [.36, .5], vers: [.66, .46], mob: [[.3, .5], [.68, .5]], cible: [.6, .47], pas: .2 },
  'salle-attente': { fuite: [.34, .33], mur: [.245, .215, .655, .55], loin: 8, t: .45, plans: [[[[.92, -.2], [1.2, -.2], [1.2, 1.2], [.89, 1.2]], [2.5]], [[[.885, .39], [.96, .38], [.95, .64], [.905, .63]], [2.4]], [[[.35, .5], [.4, .48], [.43, .56], [.52, .72], [.58, .88], [.55, .93], [.44, .86], [.34, .76]], [3]]], de: [.58, .5], vers: [.45, .38], mob: [[.72, .5], [.47, .4]], cible: [.47, .4], pas: .33 },
  guichet: { fuite: [.45, .42], mur: [-9, -9, 9, 9], loin: 3.4, t: .4, plans: [[[[.245, .3], [.3, .28], [.35, .4], [.37, .62], [.42, .72], [.25, .74]], [4.4]], [[[.27, .8], [.76, .76], [.76, .9], [.3, .9]], [2.7]], [[[.74, .2], [.8, .1], [.94, .14], [1.2, .3], [1.2, 1.2], [.74, 1.2], [.76, .75], [.5, .77], [.5, .69], [.74, .69], [.76, .5]], [2.1]]], de: [.62, .5], vers: [.46, .52], mob: [[.86, .5], [.36, .5]], cible: [.42, .55], pas: .3, cote: -.32 },
  depart: { fuite: [.86, .42], mur: [-9, -9, 9, .56], loin: 12, t: .42, plans: [[[[.32, .72], [.33, .4], [.38, .18], [.6, .09], [.72, .1], [1.2, .32], [1.2, .56], [.76, .72], [.6, .8]], [.4, 4.6, 1, 10]], [[[.07, .7], [.1, .4], [.18, .26], [.36, .22], [.34, .7]], [6.4]], [[[.1, .83], [.19, .55], [.23, .5], [.26, .56], [.28, .8], [.14, .86]], [4.5]]], de: [.42, .5], vers: [.6, .42], mob: [[.24, .5], [.62, .45]], cible: [.62, .4], pas: .46 },
  hotesses: { fuite: [.6, .32], mur: [-9, -9, 9, .66], loin: 6, t: .4, plans: [[[[.51, .01], [.69, .01], [.69, .72], [.52, .7]], [8.5]], [[[.02, .5], [.05, .28], [.24, .24], [.44, .24], [.45, .4], [.44, .86], [.4, .92], [.28, .88], [.05, .8]], [.05, 5, .42, 3.4]], [[[.6, .55], [.63, .27], [.74, .25], [.9, .24], [.92, .5], [.86, 1], [.6, .94]], [.62, 3.5, .88, 3.1]]], de: [.46, .5], vers: [.6, .36], mob: [[.22, .5], [.7, .4]], cible: [.585, .36], pas: .3 },
  interieur: { fuite: [.552, .478], mur: [.495, .42, .605, .57], loin: 14, t: .5, plans: [[[[-.2, .62], [.18, .6], [.27, .7], [.28, 1.2], [-.2, 1.2]], [1.35]], [[[.24, .54], [.45, .52], [.46, .72], [.4, 1.1], [.24, 1.1]], [2.3]], [[[.64, .53], [.84, .52], [.84, 1.1], [.68, 1.1]], [2.3]], [[[.77, .62], [1.2, .58], [1.2, 1.2], [.77, 1.2]], [1.35]]], de: [.5, .52], vers: [.55, .5], mob: [[.5, .5], [.55, .5]], cible: [.552, .5], pas: .085 }
};
const dedans = (u, v, P) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > v !== P[j][1] > v && u < (P[j][0] - P[i][0]) * (v - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; return d; };
async function relief(f, r, tour) { // maillage de la photo, chaque point posé à sa distance
  const NX = petit ? 132 : 220, NY = petit ? 90 : 150, bord = .1, pos = new Float32Array((NX + 1) * (NY + 1) * 3), uv = new Float32Array((NX + 1) * (NY + 1) * 2), idx = [], [vu, vv] = f.fuite, [u0, v0, u1, v1] = f.mur, L = f.loin;
  f.dist = (u, v) => { let z = Math.min(L, u > vu ? L * (u1 - vu) / (u - vu) : L * (u0 - vu) / (u - vu || -1e-6), v > vv ? L * (v1 - vv) / (v - vv) : L * (v0 - vv) / (v - vv || -1e-6)); for (const [P, d] of f.plans) if (dedans(u, v, P)) z = d.length === 1 ? d[0] : mix(d[1], d[3], B((u - d[0]) / (d[2] - d[0]), 0, 1)); return z; };
  f.point = (u, v, z = f.dist(u, v)) => [(u - vu) * 2 * f.t * r * z, (vv - v) * 2 * f.t * z, -z];
  for (let j = 0, k = 0; j <= NY; j++) { if (j % 12 === 11) await tour(); for (let i = 0; i <= NX; i++, k++) { const u = -bord + i / NX * (1 + 2 * bord), v = -bord + j / NY * (1 + 2 * bord); pos.set(f.point(u, v), k * 3); uv.set([B(u, .004, .996), B(v, .006, .99)], k * 2); if (i < NX && j < NY) idx.push(k, k + NX + 1, k + 1, k + 1, k + NX + 1, k + NX + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
const PLEIN = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export async function creerPromenade(canvas, { souffler, redessiner }) {
  rythmer(souffler);
  const rendu = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); rendu.setClearColor('#1f0d07'); rendu.debug.checkShaderErrors = false; rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.08;
  let W = 1, H = 1, regard = [0, 0], temps = 0;
  const qualite = regler('visite', () => api.taille(W, H)), PART = petit ? .62 : 1; // les passages, flous, se calculent en plus petit
  const finesse = Math.min(NETTETE * 2, 8, rendu.capabilities.getMaxAnisotropy()), poser = (t, im) => { t.image = im; t.needsUpdate = true; }, texture = () => { const t = new THREE.Texture(); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = finesse; return t; };

  // Photos en relief
  const lieux = {}; for (const [nom, f] of Object.entries(PHOTOS)) lieux[nom] = { f, scene: null, cam: new THREE.PerspectiveCamera(), large: 0 };
  // Décodage hors du fil principal : le défilement ne s'arrête pas quand une photo arrive
  const local = location.protocol === 'file:' || !window.createImageBitmap, prendre = src => fetch(src).then(r => { if (!r.ok) throw new Error('réseau'); return r.blob(); }), image = src => local ? balise(src) : prendre(src).then(b => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
  const balise = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => (i.decode?.() ?? Promise.resolve()).catch(() => {}).then(() => ok(i)); i.onerror = () => ko(new Error('réseau')); i.src = src; });
  // Une seule tâche lourde à la fois, et seulement quand la page respire
  let file = Promise.resolve(); const tour = pause => file = file.then(() => souffler(pause));
  async function photo(nom, fin) { const l = lieux[nom], im = await image(`img/${nom}${fin ? '' : '-640'}.webp`); await tour(petit && fin); if (im.width <= l.large) return; if (!l.scene) { l.r = im.width / im.height; l.tex = texture(); const forme = await relief(l.f, l.r, tour), s = new THREE.Scene(); s.add(new THREE.Mesh(forme, new THREE.MeshBasicMaterial({ map: l.tex, toneMapped: false, side: THREE.DoubleSide }))); poser(l.tex, im); rendu.initTexture(l.tex); l.large = im.width; l.scene = s; return; }
    else { l.tex.dispose(); } l.large = im.width; poser(l.tex, im); rendu.initTexture(l.tex); }
  function voirPhoto(nom, q) {
    const l = lieux[nom]; if (!l.scene) return false; const { f, cam, r } = l, A = W / H, haut = A < .9, [d, v] = haut ? f.mob : [f.de, f.vers], k = doux(q), marche = Math.pow(B(q, 0, 1.15), 1.7) * f.pas;
    const z = 1.05 + .06 * k, hu = (A > r ? 1 : A / r) / z, hv = (A > r ? r / A : 1) / z, cu = B(mix(d[0], v[0], k) + regard[0] * .22, hu / 2 + .006, 1 - hu / 2 - .006), cv = B(mix(d[1], v[1], k) + regard[1] * .18, hv / 2 + .008, 1 - hv / 2 - .012);
    const n = .05, tx = 2 * f.t * r * n, ty = 2 * f.t * n, [vu, vv] = f.fuite; cam.projectionMatrix.makePerspective((cu - hu / 2 - vu) * tx, (cu + hu / 2 - vu) * tx, (vv - cv + hv / 2) * ty, (vv - cv - hv / 2) * ty, n, 60); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    const c = f.point(...f.cible); cam.position.set(c[0] * marche + (f.cote || 0) * (k - .5) + regard[0] * .5, c[1] * marche - regard[1] * .15, c[2] * marche); cam.updateMatrixWorld(); rendu.render(l.scene, cam); return true;
  }

  // Tour du car : image nette au centre, prolongée par son propre flou
  const vues = [], VUES = 60, colis = [], encours = new Set(), film = texture(); film.generateMipmaps = false; film.minFilter = THREE.LinearFilter; const cf = document.createElement('canvas'); cf.width = 20; cf.height = 24; const gf = cf.getContext('2d'), flou = new THREE.CanvasTexture(cf); flou.colorSpace = THREE.SRGBColorSpace; let montre = -1;
  const tourU = { film: { value: film }, flou: { value: flou }, cadre: { value: new THREE.Vector4() }, fondu: { value: 0 } }, quad = new THREE.PlaneGeometry(2, 2), camQ = new THREE.OrthographicCamera(), sceneTour = new THREE.Scene(); const mT = new THREE.Mesh(quad, new THREE.ShaderMaterial({ uniforms: tourU, vertexShader: PLEIN, depthTest: false, toneMapped: false, fragmentShader: 'uniform sampler2D film, flou; uniform vec4 cadre; uniform float fondu; varying vec2 vUv; void main(){ vec2 p = (vUv - cadre.xy) / cadre.zw; vec3 b = texture2D(flou, vUv * vec2(.9, .74) + vec2(.05, .1)).rgb * .52; vec3 f = texture2D(film, clamp(vec2(p.x, 1. - p.y), .002, .998)).rgb; float m = mix(smoothstep(0., .14, p.y) * smoothstep(1., .9, p.y), smoothstep(0., .16, p.x) * smoothstep(1., .86, p.x) * step(0., p.y) * step(p.y, 1.), fondu); gl_FragColor = vec4(mix(b, f, m), 1.); #include <colorspace_fragment>\n }'.replace(' #include', '\n#include') })); mT.frustumCulled = false; sceneTour.add(mT);
  // Seules les vues proches restent décodées : la mémoire d'un téléphone n'en tiendrait pas soixante
  const decoder = i => { if (!colis[i] || vues[i] || encours.has(i)) return; encours.add(i); return createImageBitmap(colis[i]).then(b => { vues[i] = b; }, () => {}).finally(() => { encours.delete(i); redessiner(); }); };
  function fenetre(but) { for (let d = 0; d <= 9 && encours.size < 4; d++) { decoder(but + d); decoder(but - d); } vues.forEach((v, i) => { if (v && colis[i] && i !== montre && i % 6 && i < VUES - 1 && Math.abs(i - but) > 14) { v.close(); delete vues[i]; } }); }
  function voirTour(q) {
    const but = Math.round(B(q, 0, 1) * (VUES - 1)); fenetre(but); let i = -1; for (let k = 0; k < VUES && i < 0; k++) i = vues[but - k] ? but - k : vues[but + k] ? but + k : -1; if (i < 0) return false;
    if (i !== montre) { montre = i; poser(film, vues[i]); gf.drawImage(vues[i], 0, 0, 20, 24); flou.needsUpdate = true; }
    const r = vues[i].width / vues[i].height, z = 1.02 + .1 * Math.sin(B(q, 0, 1) * Math.PI) + regard[1] * .1, large = W > H * 1.05; let w, h, x, y; if (large) { w = Math.min(W * .62, Math.max(H * r, W * .54)) * z; h = w / r; x = W * .67 - w / 2 - regard[0] * W * .1; y = (H - h) * .92; } else { w = W * 1.32 * z; h = w / r; x = B((W - w) / 2 - regard[0] * W * .3, W - w, 0); y = H * .34 - h / 2; }
    tourU.fondu.value = large ? 1 : 0; tourU.cadre.value.set(x / W, 1 - (y + h) / H, w / W, h / H); rendu.render(sceneTour, camQ); return true;
  }
  async function chargerTour(saut, vivant) { const f = [], la = i => vues[i] || colis[i]; for (let i = 0; i < VUES; i += saut) if (!la(i)) f.push(i); if (!la(VUES - 1)) f.push(VUES - 1); await Promise.all([0, 1, 2, 3].map(async () => { while (f.length && vivant()) { const i = f.shift(); const src = `img/tour/${String(i + 1).padStart(2, '0')}.webp`; try { if (local) vues[i] = await balise(src); else { colis[i] = await prendre(src); if (!(i % 6) || i === VUES - 1) await decoder(i); } } catch { /* l'image voisine la remplace */ } } })); }

  // Cabine 3D : on avance dans l'allée, on s'assoit, la nuit tombe, on rejoint le chauffeur
  await souffler(); const cab = await decorCabine(), camC = new THREE.PerspectiveCamera(62, 1, .05, 400), P = new THREE.Vector3();
  const TRAJET = [[0, -6.7, 2.86, 0, -90, -7], [.2, -4.4, 2.88, 0, -90, -8], [.36, -2.4, 2.9, .1, -84, -8], [.46, -2.05, 2.84, .9, -76, -9], [.55, -2.05, 2.84, .9, -124, -7], [.64, -2.05, 2.84, .9, -78, -8], [.72, -1.3, 2.92, .1, -88, -7], [.84, 2.2, 2.88, .02, -88, -7], [.93, 4.0, 2.84, .3, -70, -9], [1, 4.35, 2.8, .42, -43, -10]];
  function voirCabine(q, dt) {
    q = B(q, 0, 1); let i = 0; while (i < TRAJET.length - 2 && q > TRAJET[i + 1][0]) i++; const a = TRAJET[i], b = TRAJET[i + 1], k = doux((q - a[0]) / (b[0] - a[0])) * .55 + B((q - a[0]) / (b[0] - a[0]), 0, 1) * .45, m = j => mix(a[j], b[j], k);
    P.set(m(1), m(2), m(3)); cab.maj(temps, dt, P, q < .3 ? .4 : q < .5 ? -.9 : -5.6, doux((q - .56) / .16)); camC.fov = W < H ? 78 : 62; camC.aspect = W / H; camC.updateProjectionMatrix(); camC.position.copy(P); camC.position.y += Math.sin(temps * 5.1) * .004; camC.rotation.set(THREE.MathUtils.degToRad(m(5) - regard[1] * 60), THREE.MathUtils.degToRad(m(4) - regard[0] * 150), 0, 'YXZ'); camC.updateMatrixWorld(); rendu.render(cab.scene, camC); return true;
  }

  // Passage d'un lieu à l'autre : on plonge vers le point visé, l'image suivante arrive de la même façon
  let ta = null, tb = null; const pU = { a: { value: null }, b: { value: null }, k: { value: 0 }, c: { value: new THREE.Vector2(.5, .5) } }, scenePasse = new THREE.Scene(); const mP = new THREE.Mesh(quad, new THREE.ShaderMaterial({ defines: { PAS: petit ? 5 : 9 }, uniforms: pU, vertexShader: PLEIN, depthTest: false, depthWrite: false, toneMapped: false, fragmentShader: 'uniform sampler2D a, b; uniform float k; uniform vec2 c; varying vec2 vUv; float al(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } vec3 fl(sampler2D t, vec2 u, float z, float f){ vec3 s = vec3(0.); float j = al(gl_FragCoord.xy); for (int i = 0; i < PAS; i++) { float e = z * (1. - f * (float(i) + j) / float(PAS)); s += texture2D(t, c + (u - c) * e).rgb; } return s / float(PAS); } void main(){ float e = k * k * (3. - 2. * k); vec3 A = fl(a, vUv, 1. - .42 * e, .3 * e), B = fl(b, vUv, mix(1., .72, 1. - e), .26 * (1. - e)); float d = length((vUv - c) * vec2(1.3, 1.)); float m = smoothstep(0., 1., (e * 1.9 - d * .75) * 1.25); gl_FragColor = vec4(mix(A, B, m) + vec3(.16, .1, .03) * sin(e * 3.1416) * (1. - d * .6), 1.); }' })); mP.frustumCulled = false; scenePasse.add(mP);
  const zero = new THREE.Vector2(), capter = t => rendu.copyFramebufferToTexture(t, zero);
  const voir = (e, q, dt) => e.type === 'photo' ? voirPhoto(e.img, q) : e.type === 'tour' ? voirTour(q) : voirCabine(q, dt);
  const api = {
    async preparer(onPret) { await Promise.all([photo('gare-facade'), photo('gare-quai')]); onPret(); for (const n of Object.keys(PHOTOS)) await photo(n).catch(() => {}); },
    async charger(vivant) { const noms = Object.keys(PHOTOS), sur = f => f.catch(() => {}); await Promise.all(noms.map(n => sur(photo(n)))); await chargerTour(6, vivant); const nettes = async () => { for (const n of noms) if (vivant()) await sur(photo(n, true)); }; if (!petit) await nettes(); for (const s of [3, 1]) await chargerTour(s, vivant); if (petit) await nettes(); return noms.every(n => lieux[n].scene) && [...vues, ...colis].filter(Boolean).length > 8; },
    pret: e => e.type === 'photo' ? !!lieux[e.img].scene : e.type === 'tour' ? vues.some(Boolean) : true,
    async chauffer() {
      await tour(); const essai = new THREE.Scene(); essai.add(new THREE.Mesh(quad, new THREE.MeshBasicMaterial({ map: flou, toneMapped: false, side: THREE.DoubleSide }))); await Promise.all([[cab.scene, camC], [sceneTour, camQ], [scenePasse, camQ], [essai, camQ]].map(a => rendu.compileAsync(...a)));
      // Les objets de la cabine partent un par un vers la carte graphique
      const l = cab.scene.children.flatMap(o => o.isLight ? [] : o.children.length > 4 ? o.children : [o]), v = l.map(o => o.visible), c = l.map(o => o.frustumCulled); l.forEach(o => { o.visible = false; }); for (let i = 0; i < l.length; i += 12) { await tour(); const g = l.slice(i, i + 12); g.forEach((o, k) => { o.visible = v[i + k]; o.frustumCulled = false; }); rendu.render(cab.scene, camC); g.forEach(o => { o.visible = false; }); } l.forEach((o, k) => { o.visible = v[k]; o.frustumCulled = c[k]; });
    },
    taille(w, h) { W = w; H = h; rendu.setPixelRatio(qualite.ratio); rendu.setSize(w, h, false); ta?.dispose(); tb?.dispose(); const f = () => { const t = new THREE.FramebufferTexture(Math.floor(w * qualite.ratio * PART), Math.floor(h * qualite.ratio * PART)); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; }; ta = f(); tb = f(); pU.a.value = ta; pU.b.value = tb; },
    cadence: ecart => qualite.image(ecart),
    // e : étape, q : avancée dans l'étape, s : étape suivante, k : avancée du passage
    dessiner(e, q, s, qs, k, dt, r) { temps += dt; regard = r; if (!s || k <= 0) return voir(e, q, dt); rendu.setViewport(0, 0, W * PART, H * PART); const a = voir(e, q, dt); if (a) capter(ta); const b = a && voir(s, qs, 0); if (b) capter(tb); rendu.setViewport(0, 0, W, H); if (!a) return false; if (!b) return voir(e, q, 0); pU.k.value = k; pU.c.value.set(.5, .5); rendu.render(scenePasse, camQ); return true; }
  };
  return api;
}
