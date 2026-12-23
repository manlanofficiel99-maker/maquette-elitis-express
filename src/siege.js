import * as THREE from 'three';
import { creerCabine } from './cabine.js';
import logoSrc from './logo.webp';
import { souder } from './souder.js';
import { NETTETE } from './appareil.js';
import { respirer } from './rythme.js';
// Vue à 360° depuis un siège : une image sur deux quand le regard est immobile, aucune hors de l'écran.
const PLACES = [['Côté hublot', [-2.05, 2.84, .9], -76, -9], ['Côté couloir', [-2.05, 2.84, -.42], -94, -9], ['Au fond du car', [-6.5, 2.86, 0], -90, -8], ['Près du chauffeur', [4.35, 2.8, .42], -44, -11]];
const REPERES = [{ nom: 'Votre hôtesse', texte: 'Une hôtesse vous accueille et sert le repas à votre place.', p: [0, 0, 0] }, { nom: 'Les écrans', texte: 'Quatre écrans à bord pour voir des films pendant le trajet.', p: [4.85, 3.14, 0] }, { nom: 'Le repas servi', texte: 'Un repas, une boisson chaude et une boisson fraîche sont compris dans le billet.', p: [-1.5, 2.2, .8] }, { nom: 'Les porte-bagages', texte: 'Votre bagage à main reste au-dessus de vous.', p: [.9, 3.12, -.72] }, { nom: 'Le chauffeur', texte: 'Deux chauffeurs se relaient, sans arrêt en cours de route.', p: [5.14, 2.12, -.5] }];
async function creerDecor(logo) {
  const scene = new THREE.Scene(), cabine = await creerCabine(logo); await respirer(); cabine.visible = true; const [repas, repas2] = cabine.children.slice(-2); cabine.children.forEach(o => { if (o.position.z > 1.1 && Math.abs(o.position.x + 1.84) < .05) o.visible = false; }); repas.position.set(-1.52, 2.1, .88); repas2.position.set(-1.52, 2.1, -.44); await respirer(); souder(cabine, [cabine.userData.gens.groupe]); scene.add(cabine);
  // La route, vue du poste de conduite
  const cr = document.createElement('canvas'); cr.width = 256; cr.height = 512; const gr = cr.getContext('2d'); gr.fillStyle = '#4a4644'; gr.fillRect(0, 0, 256, 512); for (let i = 0; i < 2600; i++) { gr.fillStyle = `rgb(${i % 2 ? '255 240 220' : '0 0 0'} / .07)`; gr.fillRect(Math.random() * 256, Math.random() * 512, 2, 2); } gr.fillStyle = '#efe9dc'; gr.fillRect(8, 0, 6, 512); gr.fillRect(242, 0, 6, 512); gr.fillRect(124, 0, 8, 210);
  const tr = new THREE.CanvasTexture(cr); tr.colorSpace = THREE.SRGBColorSpace; tr.wrapT = THREE.RepeatWrapping; tr.repeat.set(1, 30); tr.anisotropy = NETTETE; const route = new THREE.Mesh(new THREE.PlaneGeometry(8, 300), new THREE.MeshBasicMaterial({ map: tr })); route.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); route.position.set(60, 0, -1.9); scene.add(route);
  const gens = cabine.userData.gens;
  await respirer();
  // Paysage de savane vu par les vitres
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const g = c.getContext('2d'), ciel = g.createLinearGradient(0, 0, 0, 512); [[0, '#5f9bd0'], [.4, '#bcd9e6'], [.52, '#ffe3b5'], [.535, '#c98a4e'], [.7, '#a85a30'], [1, '#8a4526']].forEach(a => ciel.addColorStop(...a)); g.fillStyle = ciel; g.fillRect(0, 0, 2048, 512);
  let h = 7; const alea = () => (h = h * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { const x = alea() * 2048, t = 4 + alea() ** 3 * 30, y = 270 + t * .5; g.fillStyle = `hsl(${70 + alea() * 40} ${28 + alea() * 18}% ${20 + alea() * 14}%)`; g.fillRect(x - .7, y - t * .7, 1.6, t * .8); [[0, -1, .62], [-.45, -.8, .42], [.45, -.82, .42]].forEach(([a, b, r]) => { g.beginPath(); g.ellipse(x + a * t, y + b * t, r * t, r * t * .55, 0, 0, 7); g.fill(); }); }
  for (let i = 0; i < 900; i++) { const y = 276 + alea() ** 2 * 200, l = 3 + (y - 270) * .28; g.fillStyle = `hsl(${32 + alea() * 38} ${40 + alea() * 20}% ${26 + alea() * 16}% / .5)`; g.beginPath(); g.ellipse(alea() * 2048, y, l, l * .22, 0, 0, 7); g.fill(); }
  await respirer(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; const dome = new THREE.Mesh(new THREE.SphereGeometry(200, 40, 20), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, toneMapped: false })); dome.position.y = 2.6; scene.add(dome);
  const soleil = new THREE.DirectionalLight('#fff0d2', 2.1); soleil.position.set(8, 14, 20); const ciel2 = new THREE.HemisphereLight('#fff', '#e9d2b4', 1.9), lampes = []; scene.add(ciel2, soleil); [-4.5, 0, 3.4].forEach(x => { const l = new THREE.PointLight('#ffe2b0', 4, 7, 1.6); l.position.set(x, 3.1, 0); lampes.push(l); scene.add(l); });
  // La nuit : ciel bleu sombre et étoiles, lumière dorée dans la cabine, liseré bleu, phares sur la route
  const et = new Float32Array(1500); for (let i = 0; i < 500; i++) { const a = alea() * 6.283, h2 = .06 + alea() ** 1.6 * 1.2; et.set([Math.cos(a) * Math.cos(h2) * 190, 2.6 + Math.sin(h2) * 190, Math.sin(a) * Math.cos(h2) * 190], i * 3); } const gE = new THREE.BufferGeometry(); gE.setAttribute('position', new THREE.BufferAttribute(et, 3)); const etoiles = new THREE.Points(gE, new THREE.PointsMaterial({ color: '#fff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); scene.add(etoiles);
  const cp = document.createElement('canvas'); cp.width = cp.height = 128; const gp = cp.getContext('2d'), gg = gp.createRadialGradient(64, 104, 4, 64, 78, 62); gg.addColorStop(0, 'rgb(255 240 200 / .95)'); gg.addColorStop(.5, 'rgb(255 225 170 / .4)'); gg.addColorStop(1, 'rgb(255 220 160 / 0)'); gp.fillStyle = gg; gp.fillRect(0, 0, 128, 128); const phares = new THREE.Mesh(new THREE.PlaneGeometry(16, 60), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cp), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); phares.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); phares.position.set(36, .06, -1.2); scene.add(phares);
  const lises = [1, -1].map(z => { const l = new THREE.Mesh(new THREE.BoxGeometry(12.4, .025, .025), new THREE.MeshBasicMaterial({ color: '#3f7dff', transparent: true, opacity: 0, toneMapped: false })); l.position.set(-.7, 2.95, z * .92); scene.add(l); return l; }), blanc = new THREE.Color('#fff'), nuitC = new THREE.Color('#18214a'), jourL = new THREE.Color('#fff'), nuitL = new THREE.Color('#5b74d8'), feutre = []; cabine.traverse(o => { if (o.material?.emissiveIntensity === .5) feutre.push(o.material); });
  function nuit(k) { dome.material.color.copy(blanc).lerp(nuitC, k); route.material.color.copy(blanc).lerp(nuitC, k * .8); etoiles.material.opacity = Math.max(0, k * 1.3 - .3); phares.material.opacity = k * .75; ciel2.intensity = 1.9 - 1.5 * k; ciel2.color.copy(jourL).lerp(nuitL, k); soleil.intensity = 2.1 * (1 - k); lampes.forEach(l => { l.intensity = 4 - 1.6 * k; }); lises.forEach(l => { l.material.opacity = k; }); feutre.forEach(m => { m.emissiveIntensity = .5 - .4 * k; }); }
  return { scene, cabine, gens, nuit, rouler: t => { tr.offset.y = t * 1.9 % 1; } };
}
// Pour la promenade : tout suit le défilement, l'hôtesse compris
export async function decorCabine() { const logo = new Image(); logo.src = logoSrc; await logo.decode(); const { scene, gens, nuit, rouler } = await creerDecor(logo); gens.entrer(2.6); return { scene, maj(t, dt, vers, x, k) { gens.appeler(x); gens.animer(t, dt, vers); nuit(k); rouler(t); } }; }
export async function creerSiege(canvas, { reduit }) {
  const logo = new Image(); logo.src = logoSrc; await logo.decode();
  const rendu = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' }); rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.08;
  const { scene, gens, rouler } = await creerDecor(logo), cam = new THREE.PerspectiveCamera(66, 1, .05, 400);
  // L'hôtesse remonte l'allée jusqu'à votre place
  const VERS = [.3, .5, -3.5, 2.4]; let temps = 0, tour = 0; gens.entrer(reduit ? VERS[0] : 3.7); gens.appeler(VERS[0]);
  let W = 1, H = 1, lac = PLACES[0][2], tan = PLACES[0][3], cl = lac, ct = tan, sale = true; const pos = new THREE.Vector3(...PLACES[0][1]), but = pos.clone(), v = new THREE.Vector3();
  function dessiner() {
    const ho = gens.hotesse.position; REPERES[0].p = [ho.x, ho.y + 1, ho.z];
    cam.position.copy(pos); cam.rotation.set(THREE.MathUtils.degToRad(tan), THREE.MathUtils.degToRad(lac), 0, 'YXZ'); cam.updateMatrixWorld(); rendu.render(scene, cam); canvas.dataset.cap = lac.toFixed(1);
    const poses = [], h = v.set(ho.x, ho.y + 1.55, ho.z).project(cam), hx = v.z < 1 ? (h.x + 1) / 2 * W : -999, hy = (1 - h.y) / 2 * H; REPERES.forEach(r => { if (!r.placer) return; v.set(...r.p).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, ok = v.z < 1 && x > 30 && x < W - 60 && y > 30 && y < H - 40 && !(r !== REPERES[0] && x > hx - 170 && x < hx + 50 && Math.abs(y - hy) < 46) && !poses.some(([a, b]) => Math.abs(a - x) < 210 && Math.abs(b - y) < 54); if (ok) poses.push([x, y]); r.placer(x, y, ok); });
  }
  return {
    places: PLACES.map(p => p[0]), reperes: REPERES.map(r => r),
    taille(w, k) { W = w; H = k; rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)); rendu.setSize(w, k, false); cam.aspect = w / k; cam.fov = w < k ? 78 : 62; cam.updateProjectionMatrix(); sale = true; },
    tourner(dx, dy) { cl -= dx * .16; ct = Math.max(-60, Math.min(55, ct - dy * .13)); },
    asseoir(i) { but.set(...PLACES[i][1]); cl = PLACES[i][2] + Math.round((cl - PLACES[i][2]) / 360) * 360; ct = PLACES[i][3]; gens.appeler(VERS[i]); if (reduit) gens.entrer(VERS[i]); },
    pas(dt) { const k = reduit ? 1 : 1 - Math.exp(-dt * 8), k2 = reduit ? 1 : 1 - Math.exp(-dt * 3.2); lac += (cl - lac) * k; tan += (ct - tan) * k; pos.lerp(but, k2); const bouge = Math.abs(cl - lac) + Math.abs(ct - tan) > .02 || pos.distanceTo(but) > .003; temps += dt; if (!reduit) rouler(temps); gens.animer(reduit ? 0 : temps, reduit ? 1 : dt, pos); const s = sale; if (bouge || s || (!reduit && ++tour % 2)) dessiner(); sale = false; return !reduit || bouge || s; },
    fermer() { REPERES.forEach(r => { r.placer = null; }); scene.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(m => { m?.map?.dispose(); m?.dispose(); }); }); rendu.dispose(); rendu.forceContextLoss(); }
  };
}
