import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { facettes as F, enDetail } from './appareil.js';
import { respirer } from './rythme.js';
// Les gens du car, tournés vers l'avant (+x). Les passagers tiennent en un seul objet ; l'hôtesse et le chauffeur sont articulés.
const V = (x, y, z) => new THREE.Vector3(x, y, z), NOIR = '#15100e', CASES = 4;
const teint = (geo, couleur, motif = 0) => { // couleur par sommet, motif pris dans une planche de tissus
  const n = geo.attributes.position.count, a = new Float32Array(n * 3), c = new THREE.Color(couleur), uv = geo.attributes.uv, ox = motif % CASES / CASES, oy = Math.floor(motif / CASES) / 2;
  for (let i = 0; i < n; i++) { c.toArray(a, i * 3); motif ? uv.setXY(i, ox + (.02 + uv.getX(i) * .96) / CASES, oy + (.02 + uv.getY(i) * .96) / 2) : uv.setXY(i, .1, .1); }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo;
};
const boule = (x, y, z, rx, ry, rz, col, s = 12, motif) => teint(new THREE.SphereGeometry(1, Math.max(Math.min(s, 16), F(s)), Math.ceil(Math.max(Math.min(s, 16), F(s)) * .7)).scale(rx, ry, rz).translate(x, y, z), col, motif);
const HAUT = V(0, 1, 0), tube = (a, b, ra, rb, col, motif) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(rb, ra, d.length(), F(12), 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(HAUT, d.clone().normalize())); const m = a.clone().add(b).multiplyScalar(.5); g.translate(m.x, m.y, m.z); return [teint(g, col, motif), boule(a.x, a.y, a.z, ra, ra, ra, col, 10, motif), boule(b.x, b.y, b.z, rb, rb, rb, col, 10, motif)]; };
// Volume galbé : une suite d'anneaux [décalage x, hauteur, demi-profondeur, demi-largeur]
function galbe(anneaux, n = 20) {
  n = F(n);
  const pts = [], uv = [], idx = [], cr = new THREE.CatmullRomCurve3(anneaux.map(([x, y, a]) => V(x, y, a))), cz = new THREE.CatmullRomCurve3(anneaux.map(a => V(a[3], a[1], 0))), R = anneaux.length * (F(12) < 12 ? 2 : 3);
  for (let j = 0; j <= R; j++) { const p = cr.getPoint(j / R), q = cz.getPoint(j / R); for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2; pts.push(p.x + Math.cos(t) * p.z, p.y, -Math.sin(t) * q.x); uv.push(i / n, j / R); if (j < R && i < n) { const k = j * (n + 1) + i; idx.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function tete({ peau, coiffe = 'court', tissu = 1, dort, lunettes, casque, casquette = '#f2c21d' }) {
  const l = [], crane = new THREE.SphereGeometry(1, F(22), F(16)), p = crane.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), b = Math.max(0, -y); p.setXYZ(i, p.getX(i) * (1 - .1 * b) * .092, y * .118, p.getZ(i) * (1 - .3 * b * b) * .078); } crane.computeVertexNormals(); l.push(teint(crane, peau));
  const ombre = '#' + new THREE.Color(peau).multiplyScalar(.62).getHexString(), levre = '#' + new THREE.Color(peau).lerp(new THREE.Color('#a3383a'), .45).getHexString();
  l.push(boule(.09, -.016, 0, .0125, .013, .0165, peau, 10), ...tube(V(.083, .024, 0), V(.092, -.012, 0), .006, .0085, peau));
  [1, -1].forEach(s => {
    l.push(boule(-.004, -.004, s * .077, .02, .03, .01, peau, 8)); if (dort) l.push(boule(.079, .015, s * .031, .0075, .004, .016, ombre, 8)); else l.push(boule(.0785, .017, s * .031, .0085, .0105, .0165, '#fbf6ee', 10), boule(.0835, .017, s * .0305, .0055, .0085, .0085, '#1d110b', 8));
    l.push(...tube(V(.0862, .047, s * .017), V(.0765, .043, s * .047), .0036, .0026, NOIR)); if (lunettes) l.push(teint(new THREE.TorusGeometry(.021, .0025, 6, 18).rotateY(Math.PI / 2 - s * .28).translate(.094, .015, s * .031), NOIR), ...tube(V(.086, .018, s * .05), V(0, .012, s * .083), .0025, .0025, NOIR));
  });
  const A = 2.3; l.push(teint(new THREE.TorusGeometry(.025, .0052, 6, 14, A).rotateZ(-Math.PI / 2 - A / 2).rotateY(Math.PI / 2).translate(.0775, -.036, 0), levre));
  // Chevelure : elle épouse le crâne au-dessus d'une ligne haute sur le front, basse sur la nuque
  const calotte = (k, col, front = .5, motif) => { const g = new THREE.SphereGeometry(1, F(32), F(24)), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), dehors = y > (x > 0 ? .02 + (front - .02) * Math.min(1, x * 1.5) : .02 + x * .62) ? 1 : .86; q.setXYZ(i, x * .092 * k * dehors, y * .118 * k * dehors, z * .078 * k * dehors); } g.computeVertexNormals(); return teint(g, col, motif); };
  if (coiffe !== 'chauve' && coiffe !== 'foulard') l.push(calotte(1.06, NOIR));
  if (coiffe === 'afro') l.push(boule(-.04, .05, 0, .118, .115, .12, NOIR, 16));
  if (coiffe === 'chignon') l.push(boule(-.07, .115, 0, .05, .048, .052, NOIR, 12));
  if (coiffe === 'tresses') for (let i = 0; i < 9; i++) { const t = 1.75 + i / 8 * 2.78, x = Math.cos(t) * .088, z = Math.sin(t) * .085; l.push(...tube(V(x, .02, z), V(x - .012, -.19, z * 1.1), .013, .008, i % 3 ? NOIR : '#6b2f16')); }
  if (coiffe === 'foulard') l.push(calotte(1.13, '#fff', .46, tissu), boule(-.055, .11, 0, .07, .05, .075, '#fff', 14, tissu), boule(-.02, .15, .028, .03, .034, .034, '#fff', 10, tissu), boule(-.02, .15, -.028, .03, .034, .034, '#fff', 10, tissu));
  if (coiffe === 'hotesse') l.push(boule(.034, .1, 0, .05, .042, .062, NOIR, 18), boule(-.01, .122, 0, .068, .044, .064, NOIR, 18), boule(-.055, .08, 0, .058, .062, .07, NOIR, 18));
  if (coiffe === 'casquette') l.push(calotte(1.14, casquette, .42), teint(new THREE.CylinderGeometry(.078, .078, .006, 20, 1, false, 0, Math.PI).scale(1, 1, 1).rotateZ(-.12).translate(.055, .06, 0), casquette));
  if (casque) { l.push(teint(new THREE.TorusGeometry(.1, .008, 6, 20, Math.PI).rotateY(Math.PI / 2).scale(1, 1.32, .9).translate(-.012, .005, 0), '#e9e4da')); [1, -1].forEach(s => l.push(boule(-.012, 0, s * .092, .032, .038, .016, '#e9e4da', 12))); }
  return l;
}
const fondre = l => mergeGeometries(l);
function assis(o, sansTete) {
  const { peau, haut = '#fff', motif = 0, bas = '#26304a', jupe, pose = 'genoux', cap = 0, tangue = 0, incline = 0, manches } = o, l = [];
  l.push(teint(galbe([[.16, .46, .12, .165], [.15, .55, .135, .178], [.12, .7, .115, .158], [.09, .85, .118, .172], [.062, .97, .1, .186], [.05, 1.035, .07, .125], [.046, 1.07, .045, .055]]), haut, motif), ...tube(V(.045, 1.03, 0), V(.055, 1.18, 0), .047, .045, peau));
  if (!sansTete) { const t = fondre(tete(o)); t.rotateZ(-incline).rotateX(tangue).rotateY(cap).translate(.062, 1.245, tangue * .09); l.push(t); }
  [1, -1].forEach(s => {
    const ep = V(.055, .985, s * .172), tel = pose === 'tel' || pose === 'livre', [co, ma] = pose === 'volant' ? [V(.25, .79, s * .27), V(.5, .9, s * .2)] : tel ? [V(.13, .76, s * .205), V(.33, .87, s * .055)] : pose === 'bras' ? [V(.13, .77, s * .2), V(.27, .82, -s * .07)] : [V(.12, .755, s * .212), V(.33, .665, s * .1)];
    l.push(...tube(ep, co, .056, .045, haut, motif), ...tube(co, ma, manches ? .04 : .034, .027, manches ? haut : peau, manches ? motif : 0), boule(ma.x + .02, ma.y, ma.z, .042, .022, .032, peau, 10));
    if (!jupe) l.push(...tube(V(.15, .555, s * .088), V(.52, .565, s * .1), .08, .062, bas)); l.push(...tube(V(.52, .56, s * (jupe ? .06 : .1)), V(.55, .11, s * (jupe ? .06 : .1)), jupe ? .045 : .056, jupe ? .032 : .044, jupe ? peau : bas), boule(.6, .045, s * (jupe ? .06 : .1), .115, .042, .046, NOIR, 10));
  });
  if (jupe) { const j = galbe([[0, 0, .1, .18], [0, .15, .1, .185], [0, .32, .082, .165], [0, .42, .075, .15]]); j.rotateZ(-Math.PI / 2).translate(.14, .565, 0); l.push(teint(j, haut, motif)); }
  if (pose === 'tel') l.push(teint(new THREE.BoxGeometry(.012, .14, .072).rotateZ(-.6).translate(.36, .9, 0), NOIR), teint(new THREE.BoxGeometry(.004, .125, .062).rotateZ(-.6).translate(.352, .904, 0), '#bfe4ff'));
  if (pose === 'livre') [1, -1].forEach(s => l.push(teint(new THREE.BoxGeometry(.012, .2, .14).rotateZ(-.7).rotateX(s * .12).translate(.37, .89, s * .072), '#fff9ea')));
  if (sansTete) return l; const g = fondre(l); if (o.taille) g.scale(o.taille, o.taille, o.taille); return g;
}
// Planche de tissus : 1 à 4 pagnes, 5 rayures Faso Dan Fani, 6 carreaux, 7 robe des hôtesses
function tissus() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 512);
  const cas = (n, f) => { g.save(); g.translate(n % 4 * 256, n < 4 ? 256 : 0); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); f(); g.restore(); }, rond = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const pagne = (n, fond, a, b, forme) => cas(n, () => { g.fillStyle = fond; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 9; y++) for (let x = -1; x < 9; x++) { const X = x * 32 + (y % 2) * 16, Y = y * 32; if (forme) { g.fillStyle = a; g.beginPath(); g.moveTo(X, Y - 14); g.lineTo(X + 13, Y); g.lineTo(X, Y + 14); g.lineTo(X - 13, Y); g.fill(); rond(X, Y, 5, b); } else { rond(X, Y, 13, a); rond(X, Y, 8, fond); rond(X, Y, 4.5, b); } } });
  pagne(1, '#0f4c81', '#f5b52e', '#fff', 0); pagne(2, '#b3261e', '#f7d23e', '#1d6b3f', 1); pagne(3, '#1d6b3f', '#f7e8c0', '#e2711d', 0); pagne(4, '#5b2a86', '#f29e38', '#fff', 1);
  cas(5, () => { g.fillStyle = '#f3ead6'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++) { g.fillStyle = ['#1c2a4a', '#8c2f1b', '#1c2a4a', '#c98d2e'][i % 4]; g.fillRect(i * 16, 0, i % 2 ? 3 : 8, 256); } });
  cas(6, () => { g.fillStyle = '#dfe9f2'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgb(38 84 140 / .55)'; for (let i = 0; i < 16; i++) { g.fillRect(i * 16, 0, 5, 256); g.fillRect(0, i * 16, 256, 5); } });
  cas(7, () => { g.fillStyle = '#d9a545'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? '#5d2716' : '#f0d9a0'; g.fillRect(i * 8, 0, i % 2 ? 3.4 : 1.6, 256); } });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const P = ['#5b3521', '#75462a', '#472818', '#875433', '#3a2116'];
const PASSAGERS = [ // rangée, place (0 et 3 : hublots), allure
  [0, 1, { peau: P[1], coiffe: 'foulard', tissu: 2, motif: 2, jupe: 1, cap: .5 }], [0, 0, { peau: P[2], haut: '#e9e2d2', pose: 'bras', cap: -.5, taille: 1.04 }], [0, 3, { peau: P[3], coiffe: 'tresses', haut: '#c2452d', pose: 'tel', incline: .3 }],
  [1, 2, { peau: P[0], coiffe: 'casquette', casquette: '#1c2a4a', haut: '#2f6d8c', pose: 'tel', incline: .3, taille: 1.03 }], [1, 0, { peau: P[4], motif: 5, dort: 1, tangue: -.3, incline: .15 }],
  [2, 1, { peau: P[2], haut: '#f4f0e6', pose: 'livre', lunettes: 1, incline: .35, manches: 1, bas: '#4a3a2c' }], [2, 2, { peau: P[1], coiffe: 'chignon', motif: 3, jupe: 1, cap: -.35 }], [2, 3, { peau: P[0], coiffe: 'afro', haut: '#e0a21f', cap: .55 }],
  [3, 0, { peau: P[3], coiffe: 'tresses', haut: '#2b7a5b', casque: 1, tangue: -.15 }], [3, 2, { peau: P[4], motif: 6, manches: 1, pose: 'bras', dort: 1, incline: .28, taille: 1.03 }],
  [4, 1, { peau: P[0], coiffe: 'afro', haut: '#d9572b', pose: 'tel', incline: .3 }], [4, 3, { peau: P[2], coiffe: 'foulard', tissu: 1, motif: 1, jupe: 1 }],
  [6, 0, { peau: P[1], coiffe: 'chignon', haut: '#d8b23c', cap: -.3 }], [6, 1, { peau: P[4], haut: '#f2efe8', manches: 1, cap: .45, taille: 1.03 }], [6, 3, { peau: P[2], coiffe: 'tresses', motif: 4, jupe: 1, tangue: .08 }],
  [7, 2, { peau: P[3], coiffe: 'afro', haut: '#3d6fa5', casque: 1, taille: 1.03 }], [7, 0, { peau: P[2], motif: 5, manches: 1 }], [7, 1, { peau: P[0], coiffe: 'foulard', tissu: 4, motif: 4, jupe: 1, cap: .3 }],
  [8, 1, { peau: P[2], coiffe: 'casquette', haut: '#8f2d2a' }], [8, 3, { peau: P[1], coiffe: 'chauve', haut: '#ece4d0', manches: 1, lunettes: 1, taille: 1.04 }], [8, 2, { peau: P[4], coiffe: 'tresses', haut: '#e8c9b0', cap: -.5 }],
  [9, 0, { peau: P[3], coiffe: 'foulard', tissu: 3, motif: 3, jupe: 1 }], [9, 2, { peau: P[1], motif: 6, manches: 1, taille: 1.03 }],
  [10, 1, { peau: P[2], haut: '#3f7f6b' }], [10, 3, { peau: P[0], coiffe: 'chignon', haut: '#c94f6d' }], [10, 0, { peau: P[4], coiffe: 'afro', motif: 1 }],
  [11, 2, { peau: P[3], coiffe: 'tresses', haut: '#f0b429', cap: -.3 }], [11, 1, { peau: P[1], haut: '#253a5e', manches: 1, taille: 1.04 }], [12, 0, { peau: P[2], coiffe: 'foulard', tissu: 2, motif: 2, jupe: 1 }], [12, 3, { peau: P[0], haut: '#e7e2d4', lunettes: 1 }]
];
const Z = [-.93, -.44, .44, .93];
let foule = null, planche = null; // construits une fois, partagés par l'accueil et la visite
const installer = ([r, p, o]) => assis(o).translate(-6.3 + r * .86, 1.3, Z[p]);
// Un passager à la fois, pour ne pas bloquer la page
export async function preparerGens() { if (foule) return; const l = []; for (const q of PASSAGERS) { l.push(installer(q)); await respirer(); } foule ??= fondre(l); await respirer(); planche ??= tissus(); await respirer(); }
export function creerGens(siegeGeo, siegeMat) {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: planche ??= tissus(), roughness: .78 }), maille = (l, parent, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(fondre(l), mat); m.position.set(x, y, z); parent.add(m); return m; }, noeud = (parent, x, y, z) => { const n = new THREE.Group(); n.position.set(x, y, z); parent.add(n); return n; };
  foule ??= fondre(PASSAGERS.map(installer)); g.add(new THREE.Mesh(foule, mat));

  enDetail(true); // ceux que l'on voit de près
  // Le chauffeur, mains sur le volant, qui surveille ses rétroviseurs
  const ch = noeud(g, 4.94, 1.3, -.62), sc = new THREE.Mesh(siegeGeo, siegeMat.clone()); sc.position.x = -.02; ch.add(sc); const rien = { peau: P[2], haut: '#f7f5ee', bas: '#1d2230', pose: 'volant', manches: 1 };
  { const corps = assis(rien, true); corps.push(teint(new THREE.BoxGeometry(.01, .24, .045).rotateZ(-.12).translate(.205, .86, 0), '#8c2f1b')); [1, -1].forEach(s => corps.push(boule(.055, 1.04, s * .15, .045, .012, .04, '#1d2230', 10))); maille(corps, ch); }
  const chTete = noeud(ch, .062, 1.245, 0); maille(tete({ peau: P[2], coiffe: 'casquette', casquette: '#1d2230' }), chTete);

  // L'hôtesse, dans la tenue de la photo de l'équipe : robe rayée, empiècement et ceinture bruns, foulard jaune
  const h = noeud(g, 4.78, 1.3, .5), pb = P[1], brun = '#3a1a10', robe = [
    teint(galbe([[0, .46, .1, .15], [0, .6, .112, .168], [-.006, .86, .122, .176], [0, 1.01, .092, .128], [.01, 1.15, .108, .148], [0, 1.28, .094, .162], [0, 1.35, .068, .118], [0, 1.38, .046, .052]], 26), '#fff', 7), teint(galbe([[.004, 1.265, .099, .166], [0, 1.31, .09, .156], [0, 1.352, .073, .124], [0, 1.386, .049, .056]], 22), brun), teint(galbe([[0, .99, .099, .136], [.002, 1.01, .098, .134], [.004, 1.05, .101, .136]], 22), brun), ...tube(V(0, 1.34, 0), V(.008, 1.47, 0), .043, .041, pb),
    teint(new THREE.TorusGeometry(.052, .019, 8, 20).rotateX(Math.PI / 2 + .12).rotateZ(-.1).translate(.006, 1.392, 0), '#f6c51c'), boule(.07, 1.365, .012, .022, .02, .024, '#f6c51c', 10), ...tube(V(.072, 1.36, .015), V(.108, 1.25, .04), .012, .024, '#f6c51c'), ...tube(V(.072, 1.36, .008), V(.112, 1.27, -.012), .012, .02, '#eab413'), ...[.6, .72, .84, .94].map((y, i) => boule([.106, .115, .112, .098][i], y, .055, .008, .018, .018, brun, 10))];
  maille(robe, h); const hTete = noeud(h, .012, 1.535, 0); maille(tete({ peau: pb, coiffe: 'hotesse' }), hTete);
  const bras = [1, -1].map(s => { const e = noeud(h, 0, 1.3, s * .168); maille([...tube(V(0, 0, 0), V(0, -.12, s * .012), .05, .05, '#fff', 7), ...tube(V(0, -.1, s * .012), V(0, -.27, s * .012), .036, .032, pb)], e); const c = noeud(e, 0, -.27, s * .012); maille([...tube(V(0, 0, 0), V(0, -.22, 0), .032, .023, pb), boule(0, -.275, 0, .02, .05, .03, pb, 10), boule(.014, -.25, -s * .022, .01, .026, .01, pb, 8)], c); return { e, c, s }; });
  const jambes = [1, -1].map(s => { const j = noeud(h, 0, .84, s * .062); maille([...tube(V(0, -.33, 0), V(0, -.77, 0), .046, .03, pb), boule(.035, -.805, 0, .1, .034, .038, NOIR, 12)], j); return j; });
  const plateau = noeud(h, .33, 1.085, 0); maille([teint(new THREE.CylinderGeometry(.17, .16, .014, 28).scale(.8, 1, 1), '#4a2a18'), ...[[.03, .08, '#fffdf6', '#3b1c0c'], [.04, -.07, '#f26a1b', '#ff9a4a'], [-.06, .01, '#fffdf6', '#3b1c0c']].flatMap(([x, z, a, b]) => [teint(new THREE.CylinderGeometry(.034, .026, .08, 16).translate(x, .047, z), a), teint(new THREE.CircleGeometry(.029, 14).rotateX(-Math.PI / 2).translate(x, .0885, z), b)])], plateau);

  enDetail(false);
  let marche = 0, geste = 0, but = null, px = 0; const angle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  h.rotation.y = Math.PI;
  return {
    groupe: g, hotesse: h, chauffeur: ch,
    entrer(x) { h.position.set(x, 1.3, 0); }, appeler(x) { but = x; },
    // vers : point que l'hôtesse regarde une fois arrivée
    animer(t, dt, vers) {
      const reste = but === null ? 0 : but - h.position.x, va = Math.abs(reste) > .02; if (va) h.position.x += Math.sign(reste) * Math.min(Math.abs(reste), dt * .8);
      marche += ((va ? 1 : 0) - marche) * Math.min(1, dt * 7); if (va) px += dt * 7.2; const d = vers ? Math.atan2(-(vers.z - h.position.z), vers.x - h.position.x) : Math.PI;
      const cap = va ? (reste > 0 ? 0 : Math.PI) : angle(Math.PI, d, .55); h.rotation.y = angle(h.rotation.y, cap, Math.min(1, dt * 4)); hTete.rotation.y = va ? 0 : angle(0, d - h.rotation.y, .8); hTete.rotation.z = Math.sin(t * 1.3) * .02 - .05; hTete.rotation.x = Math.sin(t * .7) * .04;
      const pas = Math.sin(px) * marche; jambes.forEach((j, i) => { j.rotation.z = (i ? 1 : -1) * pas * .2; }); h.position.y = 1.3 + Math.abs(Math.cos(px)) * .014 * marche + Math.sin(t * 1.7) * .002;
      // Bras gauche libre à l'arrêt : un salut de temps en temps, puis il revient au plateau
      const salut = !va && but !== null && t % 9 > 1 && t % 9 < 4.2 ? 1 : 0; geste += (salut - geste) * Math.min(1, dt * 5);
      bras.forEach(({ e, c, s }) => { const k = s > 0 ? 0 : geste; e.rotation.set(-s * .16 * (1 - k) + k * .5, 0, .2 + k * .55); c.rotation.set(k * (Math.sin(t * 7) * .28 + .1), 0, 1.32 + k * 1.05); }); plateau.position.y = 1.085 + pas * .004;
      chTete.rotation.y = Math.sin(t * .5) ** 5 * .5; chTete.rotation.z = Math.sin(t * .9) * .025; h.visible = !vers || Math.hypot(vers.x - h.position.x, vers.z - h.position.z) > .5;
    }
  };
}
