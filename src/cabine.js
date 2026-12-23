import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { creerGens, preparerGens } from './gens.js';
import { petit, simplifier } from './appareil.js';
import { respirer } from './rythme.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// L'intérieur reprend la photo officielle : cuir doré, tissu orange, rideaux rouges et or, plafond lumineux.
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
export async function creerCabine(logo) {
  await preparerGens();
  const g = new THREE.Group(); g.visible = false;
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
  const boite = (w, h, d, m, x, y, z, r = .03) => { const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, petit ? 1 : 3, r), m); b.position.set(x, y, z); g.add(b); return b; };
  const blanc = std('#efe9dd', { roughness: .45 }), beige = std('#b9a78a'), noir = std('#17130f', { roughness: .5 });

  // Sol façon parquet
  const c = toile(256, 256), k = c.getContext('2d'); k.fillStyle = '#6d6052'; k.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { k.fillStyle = `rgba(${i % 2 ? '255,240,215' : '20,12,6'},.1)`; k.fillRect(0, i * 32, 256, 30); k.fillStyle = 'rgba(0,0,0,.4)'; k.fillRect(0, i * 32 + 30, 256, 2); k.fillRect((i * 97) % 256, i * 32, 2, 30); }
  const ts = tex(c); ts.repeat.set(10, 1);
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.4), std('#fff', { map: ts, roughness: .35 })); sol.rotation.x = -Math.PI / 2; sol.position.set(-.4, 1.3, 0); g.add(sol);

  // Parois, montants, porte-bagages, plafond
  [1, -1].forEach(s => {
    boite(13.6, .86, .05, beige, -.5, 1.72, s * 1.2);
    boite(13.6, .2, .06, blanc, -.5, 3.2, s * 1.18);
    for (let x = -7; x < 6.4; x += 1.62) boite(.1, 1.1, .07, noir, x, 2.65, s * 1.2);
    const f = new THREE.Shape(); f.moveTo(0, 0); f.lineTo(.5, .06); f.quadraticCurveTo(.62, .1, .6, .2); f.lineTo(.5, .36); f.lineTo(0, .36); f.closePath();
    const bac = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 12.6, bevelEnabled: false, curveSegments: 8 }), blanc);
    bac.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; bac.position.set(s > 0 ? -7 : 5.6, 2.98, s * 1.2); g.add(bac);
    const led = new THREE.Mesh(new THREE.BoxGeometry(12.4, .02, .05), new THREE.MeshBasicMaterial({ color: '#fff3d6' })); led.position.set(-.7, 3.36, s * .56); g.add(led);
    for (let x = -6.2; x < 5.2; x += .9) { const l = new THREE.Mesh(new THREE.CircleGeometry(.035, 14), new THREE.MeshBasicMaterial({ color: '#cfe0ff' })); l.rotation.x = Math.PI / 2; l.position.set(x, 3.0, s * .85); g.add(l); }
  });
  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.3), std('#fffaf0', { emissive: '#fff4de', emissiveIntensity: .5 })); plafond.rotation.x = Math.PI / 2; plafond.position.set(-.6, 3.4, 0); g.add(plafond);
  boite(.08, 2.1, 2.4, noir, -7.15, 2.3, 0);

  await respirer();
  // Sièges : dossier et têtière cuir or, assise tissu
  const peint = (geo, col) => { const q = geo.index ? geo.toNonIndexed() : geo, n = q.attributes.position.count, a = new Float32Array(n * 3), cc = new THREE.Color(col); for (let i = 0; i < n; i++) cc.toArray(a, i * 3); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); return q; };
  const rb = (w, h, d, r, x, y, z, col, inc = 0) => { const q = new RoundedBoxGeometry(w, h, d, petit ? 1 : 3, r); if (inc) q.rotateZ(inc); q.translate(x, y, z); return peint(q, col); };
  const siege = mergeGeometries([
    rb(.13, .7, .47, .06, -.06, .72, 0, '#c98d2e', .16), rb(.15, .34, .44, .07, -.16, 1.12, 0, '#e0a53f', .16),
    rb(.03, .3, .36, .012, -.15, .62, 0, '#1c1410', .16), rb(.05, .56, .36, .02, .02, .72, 0, '#cf4a17', .16),
    rb(.46, .13, .46, .05, .2, .42, 0, '#cf4a17'), rb(.4, .3, .4, .03, .18, .2, 0, '#241a14'),
    rb(.36, .05, .05, .02, .14, .66, .245, '#241a14'), rb(.36, .05, .05, .02, .14, .66, -.245, '#241a14')]);
  const rangs = []; for (let x = -6.3; x < 4.8; x += .86) [-.93, -.44, .44, .93].forEach(z => rangs.push([x, z]));
  const inst = new THREE.InstancedMesh(siege, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42 }), rangs.length), m4 = new THREE.Matrix4();
  rangs.forEach(([x, z], i) => inst.setMatrixAt(i, m4.makeTranslation(x, 1.3, z))); inst.frustumCulled = false; g.add(inst);

  // Rideaux plissés
  const plis = new THREE.PlaneGeometry(.42, .92, 26, 1), p = plis.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i); p.setZ(i, Math.sin(u * 95) * .025); p.setX(i, u * (p.getY(i) < 0 ? .72 : 1)); } plis.computeVertexNormals();
  let n = 0; for (let x = -6.7; x < 5.6; x += 1.62) [1, -1].forEach(s => { const r = new THREE.Mesh(plis, std(n++ % 4 < 2 ? '#a5121c' : '#d99a22', { side: THREE.DoubleSide, roughness: .8 })); r.position.set(x, 2.62, s * 1.13); if (s > 0) r.rotation.y = Math.PI; g.add(r); });

  await respirer();
  // Poste de conduite et écran
  boite(.7, .7, 2.3, noir, 6.0, 1.62, 0, .12);
  const volant = new THREE.Mesh(new THREE.TorusGeometry(.24, .02, 10, 36), noir); volant.position.set(5.5, 2.1, -.62); volant.rotation.set(0, Math.PI / 2 - .2, 0); g.add(volant);
  [1, -1].forEach(s => { const a = boite(.09, 2.0, .09, noir, 6.2, 2.4, s * 1.14); a.rotation.z = .3; }); boite(.12, .22, 2.4, noir, 5.75, 3.34, 0);
  const e = toile(512, 288), q = e.getContext('2d'); const gr = q.createLinearGradient(0, 0, 512, 288); gr.addColorStop(0, '#f7f46a'); gr.addColorStop(1, '#f6b23a'); q.fillStyle = gr; q.fillRect(0, 0, 512, 288); q.drawImage(logo, 66, 50, 380, 135); q.fillStyle = '#4a1d0c'; q.font = 'italic 600 34px Archivo, sans-serif'; q.textAlign = 'center'; q.fillText('La passion du voyage', 256, 240);
  boite(.05, .36, .6, noir, 4.9, 3.12, 0, .015); const ecran = new THREE.Mesh(new THREE.PlaneGeometry(.56, .315), new THREE.MeshBasicMaterial({ map: tex(e), toneMapped: false })); ecran.rotation.y = -Math.PI / 2; ecran.position.set(4.87, 3.12, 0); g.add(ecran);

  // Le repas servi : tablette, assiette, boisson chaude, boisson fraîche
  const T = new THREE.Group(); const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); T.add(o); return o; };
  const porcelaine = std('#fffdf6', { roughness: .2 });
  add(new RoundedBoxGeometry(.3, .02, .4, 2, .01), std('#3a2a20'), 0, 0, 0);
  add(new THREE.CylinderGeometry(.1, .07, .025, 32), porcelaine, .02, .025, .06);
  add(new THREE.SphereGeometry(.07, 20, 10, 0, 7, 0, 1.4).scale(1, .5, 1), std('#e0912c'), .02, .03, .05); [[.05, .1, '#4f8a2c'], [-.02, .11, '#c8321c'], [.06, .03, '#4f8a2c']].forEach(([x, z, col]) => add(new THREE.SphereGeometry(.02, 10, 8), std(col), x, .05, z));
  add(new THREE.CylinderGeometry(.035, .026, .075, 24), porcelaine, .0, .05, -.09); add(new THREE.CircleGeometry(.031, 20).rotateX(-Math.PI / 2), std('#3b1c0c', { roughness: .1 }), 0, .084, -.09);
  add(new THREE.CylinderGeometry(.028, .028, .13, 20), new THREE.MeshStandardMaterial({ color: '#f26a1b', roughness: .1, transparent: true, opacity: .88 }), .09, .075, -.15);
  const T2 = T.clone(); T.position.set(-.45, 2.02, .44); T2.position.set(1.27, 2.02, -.44); 
  await respirer(); const gens = creerGens(siege, inst.material); g.add(gens.groupe); g.userData.gens = gens; // passagers, hôtesse, chauffeur
  g.add(T, T2); simplifier(g);

  return g;
}
