import * as THREE from 'three';
import { souder } from './souder.js';
import { petit, NETTETE, simplifier } from './appareil.js';
import { respirer } from './rythme.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let graine = 7; const al = (a = 0, b = 1) => { graine = (graine * 16807) % 2147483647; return a + (b - a) * graine / 2147483647; };
const peint = (geo, col, var_ = 0) => { const q = geo.index ? geo.toNonIndexed() : geo; q.deleteAttribute('uv'); const n = q.attributes.position.count, a = new Float32Array(n * 3), c = new THREE.Color(col), d = new THREE.Color(); for (let i = 0; i < n; i += 3) { d.copy(c).multiplyScalar(1 + al(-var_, var_)); for (let j = 0; j < 3; j++) d.toArray(a, (i + j) * 3); } q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.computeVertexNormals(); return q; };
const brouille = (geo, f) => { const p = geo.attributes.position, m = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(); if (!m.has(k)) m.set(k, 1 + al(-f, f)); const s = m.get(k); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } return geo; };
const branche = (a, b, r1, r2) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2, r1, d.length(), 7); g.translate(0, d.length() / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(...a); return g; };

// ---------- Ciel et heures du jour ----------
const HEURES = [ // haut, horizon, soleil, intensité, ambiance, brume
  [0, '#2f7ddb', '#ffd9a0', '#ffd09a', 4.0, 1.25, 0],
  [.22, '#3f8fd6', '#f1d9b4', '#ffeccb', 3.6, 1.05, 0],
  [.45, '#3a83cc', '#f4d5a0', '#ffe2b0', 3.5, 1, 0],
  [.68, '#4a3f7a', '#ff8a34', '#ff9a4c', 3.4, .75, .12],
  [.79, '#2a2358', '#d4573a', '#ff7a44', 1.7, .6, .45],
  [.86, '#141338', '#6b3558', '#b98ac0', .9, .6, .85],
  [.92, '#070816', '#3a1c33', '#a9bcf0', 1.0, .6, 1],
  [1, '#04050f', '#241532', '#a9bcf0', 1.1, .6, 1]
].map(h => [h[0], ...h.slice(1, 4).map(c => new THREE.Color(c)), ...h.slice(4)]);
export function creerCiel() {
  const u = { haut: { value: new THREE.Color() }, bas: { value: new THREE.Color() }, soleil: { value: new THREE.Color() }, dir: { value: new THREE.Vector3(0, 1, 0) }, nuit: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 haut, bas, soleil, dir; uniform float nuit;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(12.98,78.23,45.16)))*43758.54); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=h3(vec3(i,1.)), b=h3(vec3(i+vec2(1,0),1.)), c=h3(vec3(i+vec2(0,1),1.)), e=h3(vec3(i+vec2(1,1),1.)); return mix(mix(a,b,f.x),mix(c,e,f.x),f.y); }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.);
        vec3 c = mix(bas, haut, 1.-exp(-y*4.2));
        float s = max(dot(v, normalize(dir)), 0.);
        c += soleil * (pow(s, 900.)*6.*(1.-nuit*.6) + pow(s, 60.)*.4*(1.-nuit*.8) + pow(s, 6.)*.22*(1.-nuit));
        if (y > .02) { vec2 q = v.xz/(y+.12); float n = n2(q*vec2(1.1,2.6))*.6 + n2(q*vec2(2.7,6.))*.3 + n2(q*vec2(6.,13.))*.1;
        c = mix(c, mix(bas*1.12, vec3(1.), .25*(1.-nuit)), smoothstep(.52,.85,n)*.5*smoothstep(.02,.25,y)*(1.-nuit*.8));
        if (nuit > .004) { vec3 sp = v*70., g = floor(sp); float st = step(.955, h3(g)) * smoothstep(.16, .02, length(fract(sp)-.5)); c += st*nuit*smoothstep(.03,.3,y)*(.4+.9*h3(g+3.)); } }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), m); dome.renderOrder = 10; /* après les objets : seul le ciel visible se calcule */ dome.frustumCulled = false;
  const etat = { soleil: new THREE.Color(), int: 1, amb: 1, nuit: 0, dir: u.dir.value, bas: u.bas.value, haut: u.haut.value };
  etat.regler = t => {
    let i = 0; while (i < HEURES.length - 2 && t > HEURES[i + 1][0]) i++;
    const a = HEURES[i], b = HEURES[i + 1], k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
    u.haut.value.lerpColors(a[1], b[1], k); u.bas.value.lerpColors(a[2], b[2], k); u.soleil.value.lerpColors(a[3], b[3], k); etat.soleil.copy(u.soleil.value);
    [etat.int, etat.amb, etat.nuit] = [4, 5, 6].map(j => a[j] + (b[j] - a[j]) * k); u.nuit.value = etat.nuit;
    // Le soleil se lève derrière le bus (est) et se couche devant lui (ouest) : on roule vers Bobo
    if (t < .86) { const an = Math.PI * (.12 + t / .8 * .86); etat.dir.set(-Math.cos(an), Math.sin(an) * .75 + .035, .55 * (1 - lisse(.5, .75, t)) + .12).normalize(); } else etat.dir.set(-.3, .6, .75).normalize();
  };
  return { dome, etat };
}
export const lisse = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- Route, sol, savane ----------
export async function creerRoute({ leger, brume }) {
  const g = new THREE.Group(), TUILE = 320, defile = [];
  const std = o => new THREE.MeshStandardMaterial({ roughness: 1, ...o });
  // Latérite
  const c = toile(512, 512), k = c.getContext('2d'); k.fillStyle = '#b8683a'; k.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { const r = al(.6, i % 60 ? 3 : 34), a = i % 60 ? .3 : .1; k.fillStyle = ['rgba(120,58,28,A)', 'rgba(214,140,84,A)', 'rgba(150,120,60,A)'][i % 3].replace('A', a); const x = al(0, 512), y = al(0, 512); for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { if (Math.abs(x + dx - 256) > 300 || Math.abs(y + dy - 256) > 300) continue; k.beginPath(); k.arc(x + dx, y + dy, r, 0, 7); k.fill(); } }
  const tx = (cv, x, y) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); t.anisotropy = NETTETE; return t; };
  const tSol = tx(c, 640 / 14, 640 / 14), sol = new THREE.Mesh(new THREE.PlaneGeometry(640, 640), std({ map: tSol })); sol.rotation.x = -Math.PI / 2; sol.position.y = -.02; sol.receiveShadow = true; g.add(sol); defile.push([tSol, 14]);
  await respirer();
  // Bitume (bus dans la voie de droite, axe en z = -1,9)
  const r = toile(1024, 512), q = r.getContext('2d'); q.clearRect(0, 0, 1024, 512); q.fillStyle = '#4a4543'; q.fillRect(0, 26, 1024, 460);
  for (let i = 0; i < 9000; i++) { q.fillStyle = `rgba(${al() > .5 ? '150,135,120' : '10,8,8'},.16)`; q.fillRect(al(0, 1024), al(26, 486), 2, 2); }
  q.fillStyle = 'rgba(20,16,14,.18)'; [95, 185, 325, 415].forEach(y => q.fillRect(0, y - 16, 1024, 32));
  for (let i = 0; i < 500; i++) { q.fillStyle = 'rgba(178,100,56,.5)'; const s = al() > .5; q.beginPath(); q.ellipse(al(0, 1024), s ? al(16, 36) : al(476, 496), al(4, 22), al(3, 9), 0, 0, 7); q.fill(); }
  q.fillStyle = 'rgba(245,240,225,.85)'; q.fillRect(0, 252, 512, 8); q.fillRect(0, 48, 1024, 6); q.fillRect(0, 458, 1024, 6);
  const tR = tx(r, 640 / 12, 1), route = new THREE.Mesh(new THREE.PlaneGeometry(640, 8.6), std({ map: tR, transparent: true, roughness: .82 })); route.rotation.x = -Math.PI / 2; route.position.set(0, 0, -1.9); route.receiveShadow = true; g.add(route); defile.push([tR, 12]);

  await respirer();
  // Modèles de végétation
  const acacia = () => mergeGeometries([peint(branche([0, 0, 0], [.2, 2.4, 0], .2, .13), '#5b4030'), ...[[1.6, 4.1, .5], [-1.3, 4.2, .7], [.3, 4.3, -1.5]].map(p => peint(branche([.2, 2.3, 0], p, .11, .05), '#5b4030')),
    ...[[1.5, 4.35, .4, 1.9], [-1.4, 4.5, .7, 1.7], [.2, 4.6, -1.3, 1.9], [.1, 4.95, .1, 1.7]].map(([x, y, z, s]) => peint(brouille(new THREE.IcosahedronGeometry(1, petit ? 1 : 2), .16).scale(s, s * .33, s).translate(x, y, z), '#66802f', .2))]);
  const karite = () => mergeGeometries([peint(branche([0, 0, 0], [0, 2, 0], .26, .18), '#4d382b'), ...[[0, 3.3, 0, 1.7], [1, 2.8, .5, 1.1], [-.9, 2.9, -.5, 1.2]].map(([x, y, z, s]) => peint(brouille(new THREE.IcosahedronGeometry(1, petit ? 1 : 2), .2).scale(s, s * .85, s).translate(x, y, z), '#4c7430', .22))]);
  const baobab = () => { const t = new THREE.LatheGeometry([[1.5, 0], [1.25, .5], [1.2, 2.5], [1.05, 4.4], [.55, 5.3], [.05, 5.6]].map(p => new THREE.Vector2(...p)), 14); const l = [peint(brouille(t, .05), '#8c7566', .06)]; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + al(0, .4), e = [Math.cos(a) * al(2, 3), al(6.2, 7.6), Math.sin(a) * al(2, 3)]; l.push(peint(branche([Math.cos(a) * .5, 4.7, Math.sin(a) * .5], e, .3, .08), '#8c7566')); l.push(peint(brouille(new THREE.IcosahedronGeometry(.8, 1), .25).scale(1.2, .6, 1.2).translate(...e), '#6d8a3a', .2)); } return mergeGeometries(l); };
  const case_ = () => mergeGeometries([peint(new THREE.CylinderGeometry(1.5, 1.6, 2, 18).translate(0, 1, 0), '#b26a3f', .05), peint(new THREE.ConeGeometry(2.2, 1.7, 18).translate(0, 2.8, 0), '#a88a4e', .12), peint(new THREE.BoxGeometry(.7, 1.4, .3).translate(0, .7, 1.5), '#2b170e')]);
  const termite = () => mergeGeometries([[0, 0, .55, 1.9], [.5, .2, .35, 1.1], [-.4, .3, .3, .9]].map(([x, z, r, h]) => peint(brouille(new THREE.ConeGeometry(r, h, 8, 3), .12).translate(x, h / 2, z), '#a4532b', .1)));
  const herbe = () => { const l = []; for (let i = 0; i < 9; i++) { const a = al(0, 6.28), h = al(.35, .8); const t = new THREE.BufferGeometry(); const x = Math.cos(a) * .16, z = Math.sin(a) * .16; t.setAttribute('position', new THREE.Float32BufferAttribute([x - .03, 0, z, x + .03, 0, z, x * 3, h, z * 3], 3)); t.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2)); t.computeVertexNormals(); l.push(peint(t, i % 3 ? '#c9a24a' : '#8f9a3e', .15)); } return mergeGeometries(l); };
  const poteau = () => mergeGeometries([peint(new THREE.CylinderGeometry(.09, .13, 8, 8).translate(0, 4, 0), '#6d5a4a'), peint(new THREE.BoxGeometry(.1, .1, 1.8).translate(0, 7.5, 0), '#4c4038')]);

  const mv = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide }), tuiles = [new THREE.Group(), new THREE.Group()], m4 = new THREE.Matrix4(), o = new THREE.Object3D(), f = leger ? .5 : 1;
  const sols = { proche: () => (al() > .45 ? al(40, 60) : -al(12, 40)), loin: () => (al() > .5 ? al(40, 130) : -al(34, 130)) };
  const semer = (geo, n, z, smin, smax, ombre) => { const mt = Array.from({ length: n }, (_, i) => { o.position.set(typeof z === 'function' ? al(0, TUILE) : i * TUILE / n, 0, typeof z === 'function' ? z() : z); o.rotation.y = typeof z === 'function' ? al(0, 6.28) : 0; o.scale.setScalar(al(smin, smax)); o.updateMatrix(); return o.matrix.clone(); }); tuiles.forEach(t => { const im = new THREE.InstancedMesh(geo, mv, n); mt.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = !!ombre; im.frustumCulled = false; t.add(im); }); };
  await respirer(); semer(acacia(), 26 * f | 0, sols.proche, .8, 1.4, true); await respirer(); semer(acacia(), 70 * f | 0, sols.loin, .9, 1.7); await respirer(); semer(karite(), 20 * f | 0, sols.proche, .8, 1.5, true); await respirer(); semer(karite(), 80 * f | 0, sols.loin, .8, 1.8);
  await respirer(); semer(baobab(), 7, () => (al() > .5 ? al(44, 70) : -al(20, 70)), .9, 1.5, true); await respirer(); semer(case_(), 9, () => (al() > .5 ? al(44, 70) : -al(26, 70)), .9, 1.3); await respirer(); semer(termite(), 24, sols.proche, .6, 1.3, true);
  await respirer(); semer(herbe(), 900 * f | 0, () => (al() > .5 ? al(3.2, 24) : -al(7.2, 28)), .7, 1.7); await respirer(); semer(poteau(), 8, -10.5, 1, 1);
  tuiles.forEach(t => g.add(t));
  // Fils électriques
  const pts = []; for (let i = -8; i < 8; i++) for (const dz of [-.8, .8]) for (let j = 0; j < 8; j++) for (const u of [j / 8, (j + 1) / 8]) pts.push(new THREE.Vector3((i + u) * 40, 7.55 - 1.1 * 4 * u * (1 - u), -10.5 + dz));
  const fils = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#2b211b', transparent: true, opacity: .55 })); fils.frustumCulled = false; g.add(fils);

  await respirer();
  // Falaises lointaines, dans l'esprit des reliefs de Banfora
  const loin = new THREE.Group(); for (let i = 0; i < 26; i++) { const h = al(7, 20), geo = brouille(new THREE.CylinderGeometry(al(14, 30), al(26, 48), h, 11, 2), .07); const m = new THREE.Mesh(peint(geo, '#8e5a44', .06), mv); m.position.set(-300 + i * 24 + al(-8, 8), h / 2 - 1, (i % 2 ? 1 : -1) * al(170, 230)); loin.add(m); } souder(loin); loin.children[0].material = mv.clone(); g.add(loin);

  await respirer();
  // Poussière soulevée par le bus
  const N = leger ? 90 : 220, pos = new Float32Array(N * 3), ph = Array.from({ length: N }, () => [al(), al(-1, 1), al(.3, 1)]);
  const pc = toile(64, 64), pg = pc.getContext('2d'), rg = pg.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); pg.fillStyle = rg; pg.fillRect(0, 0, 64, 64);
  const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pous = new THREE.Points(gp, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(pc), size: 1.9, transparent: true, opacity: 0, depthWrite: false, color: '#d9925c' })); pous.frustumCulled = false; g.add(pous);
  simplifier(g);
  return { groupe: g, maj(d, vit, jour) {
    defile.forEach(([t, p]) => { t.offset.x = (d / p) % 1; }); const x = -(((d % TUILE) + TUILE) % TUILE);
    tuiles[0].position.x = x - 0; tuiles[1].position.x = x + (x > -TUILE / 2 ? -TUILE : TUILE); fils.position.x = -(((d % 40) + 40) % 40);
    loin.position.x = -((d * .04) % 60);
    for (let i = 0; i < N; i++) { const [a, b, s] = ph[i], u = (a + d / 26) % 1; pos[i * 3] = -5 - u * 22; pos[i * 3 + 1] = .15 + u * 2.2 * s; pos[i * 3 + 2] = b * (1 + u * 2.6); }
    gp.attributes.position.needsUpdate = true; pous.material.opacity = Math.min(.17, vit / 22 * .17) * (.25 + .75 * jour); pous.material.color.copy(brume).lerp(new THREE.Color('#d9925c'), .5);
  } };
}

// ---------- Ouaga : Mémorial des Héros nationaux ----------
export function creerMemorial() {
  const g = new THREE.Group(), creme = new THREE.MeshStandardMaterial({ color: '#ece0c4', roughness: .75 }), ocre = new THREE.MeshStandardMaterial({ color: '#c98a4b', roughness: .8 }), vert = new THREE.MeshStandardMaterial({ color: '#7d9270', roughness: .6 });
  const lame = (pts, ep, m) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => p.length === 2 ? s.lineTo(...p) : s.quadraticCurveTo(...p)); s.closePath(); const q = new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: false, curveSegments: 20 }); q.translate(0, 0, -ep / 2); return new THREE.Mesh(q, m); };
  for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.rotation.y = i * Math.PI / 2 + Math.PI / 4;
    p.add(lame([[3, 17], [6.5, 17], [9, 6, 21, 0], [13, 0], [5.5, 5, 3, 13]], 5, creme)); // piliers évasés
    p.add(lame([[1, 19], [4.2, 19], [2.8, 30, 6.2, 39.5], [3, 38], [1, 38]], 4.4, creme)); // pétales de la tour
    const v = lame([[1, 19], [3.1, 19], [2.1, 30, 3.4, 37], [1, 37]], 4.8, vert); p.add(v); g.add(p); }
  const cyl = (a, b, h, y, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, 48), m); q.position.y = y; g.add(q); };
  cyl(12.5, 11.5, 2.4, 16.6, ocre); cyl(12.8, 12.8, .5, 18, creme); cyl(9.5, 11.6, 1.2, 14.9, creme); cyl(4, 4.6, 15, 8, ocre); cyl(4.4, 3.4, 2, 39, creme); cyl(3.4, 3.8, 1.6, 40.8, ocre);
  const d = new THREE.Mesh(new THREE.SphereGeometry(3.2, 28, 14, 0, 7, 0, 1.6), vert); d.position.y = 41.4; g.add(d); const f = new THREE.Mesh(new THREE.ConeGeometry(.25, 4, 8), creme); f.position.y = 46; g.add(f);
  return g;
}

// ---------- Bobo : Grande mosquée de Dioulassoba ----------
export function creerMosquee() {
  const g = new THREE.Group(), L_ = [], bois = [];
  const contrefort = (x, z, h, r) => { L_.push(peint(brouille(new THREE.CylinderGeometry(r * .32, r, h, 10, 5), .035).translate(x, h / 2, z), '#efe3cb', .035)); L_.push(peint(new THREE.SphereGeometry(r * .34, 10, 8).scale(1, 1.7, 1).translate(x, h, z), '#efe3cb')); for (let y = 2; y < h - .4; y += 1.15) for (let a = 0; a < 3; a++) { const t = a / 3 * 6.28 + y, R = r * (1 - .68 * y / h) + .3; bois.push(new THREE.CylinderGeometry(.055, .055, .9, 5).rotateZ(Math.PI / 2).rotateY(-t).translate(x + Math.cos(t) * R, y, z + Math.sin(t) * R)); } };
  L_.push(peint(new THREE.BoxGeometry(26, 6.4, 15, 26, 6, 15).translate(0, 3.2, 0), '#eaddc2', .03));
  for (let i = 0; i <= 8; i++) { contrefort(-13 + i * 3.25, 7.6, i % 2 ? 8 : 8.8, .85); contrefort(-13 + i * 3.25, -7.6, 8.2, .85); }
  for (let i = 1; i < 4; i++) { contrefort(-13.2, -7.6 + i * 3.8, 8.4, .85); contrefort(13.2, -7.6 + i * 3.8, 8.4, .85); }
  [[-7.5, 4.6, 15.5], [8.5, 1.5, 13]].forEach(([x, z, h]) => contrefort(x, z, h, 3));
  const m = new THREE.Mesh(mergeGeometries(L_), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 })); g.add(m, new THREE.Mesh(mergeGeometries(bois), new THREE.MeshStandardMaterial({ color: '#4a2f1d' })));
  [-6.5, 0, 6.5].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.7, .3), new THREE.MeshStandardMaterial({ color: '#5b371f' })); p.position.set(x * 1 + 1.6, 1.35, 7.55); g.add(p); });

  simplifier(g);
  return { groupe: g };
}
