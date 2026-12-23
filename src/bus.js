import * as THREE from 'three';
import { souder } from './souder.js';
import { petit, NETTETE, simplifier } from './appareil.js';
import { respirer } from './rythme.js';
import logoSrc from './logo.webp';
import gazelleSrc from './gazelle.webp';
import texteSrc from './texte.webp';

// Repère du bus : x vers l'avant, y vers le haut, z vers la droite. 15 m x 3,75 m x 2,55 m.
export const L = 15, H = 3.75, W = 2.55;
const ESSIEUX = [3.23, 4.63, 12.08]; // distance depuis l'arrière, relevée sur photo
const R_ROUE = 0.53;
const CHAMPAGNE = '#b7a88b';

const charger = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = NETTETE; return t; };
const lisse = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Les trois cartes (couleur, matière, lumière) partagent le même tracé en mètres.
function flanc(img, droite, res) {
  const w = res, h = res / 4, M = w / L;
  const c = toile(w, h), g = c.getContext('2d');
  const m = toile(w / 2, h / 2), gm = m.getContext('2d');
  const e = toile(w / 2, h / 2), ge = e.getContext('2d');
  const X = x => (droite ? x : L - x) * M, Y = y => h - y * M;
  gm.scale(.5, .5); ge.scale(.5, .5);
  const chemin = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => p.length === 2 ? ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])) : ctx.bezierCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), X(p[4]), Y(p[5]))); ctx.closePath(); };
  const trait = (a, b, x, y, ep = .012, col = 'rgba(40,30,20,.75)') => { g.strokeStyle = col; g.lineWidth = ep * M; g.beginPath(); g.moveTo(X(a), Y(b)); g.lineTo(X(x), Y(y)); g.stroke(); };

  const fond = g.createLinearGradient(0, 0, 0, h);
  fond.addColorStop(0, '#c6b899'); fond.addColorStop(.55, CHAMPAGNE); fond.addColorStop(1, '#8d7f67');
  g.fillStyle = fond; g.fillRect(0, 0, w, h);
  gm.fillStyle = 'rgb(0,78,120)'; gm.fillRect(0, 0, w, h);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, w, h);

  const vitres = [[.12, 2.42], [11.02, 2.42], [10.86, 3.32], [.22, 3.32]];
  const avant = [[11.36, 2.44], [11.9, 2.34, 12.6, 1.9, 13.56, 1.78], [15.2, 1.7], [15.2, 3.32], [11.14, 3.32]];
  [vitres, avant].forEach(v => {
    chemin(g, v); g.fillStyle = '#0d1116'; g.fill();
    chemin(gm, v); gm.fillStyle = 'rgb(0,14,60)'; gm.fill();
  });
  // Jonc argenté qui plonge vers l'avant
  g.strokeStyle = '#e9e5da'; g.lineWidth = .07 * M; g.beginPath();
  g.moveTo(X(11.0), Y(3.32)); g.lineTo(X(11.2), Y(2.44)); g.bezierCurveTo(X(11.8), Y(2.3), X(12.6), Y(1.85), X(13.6), Y(1.72)); g.stroke();
  // Séparations et lumière intérieure
  for (let x = 1.6; x < 10.6; x += 1.52) trait(x, 2.42, x, 3.32, .03, '#20262c');
  for (let x = .3; x < 10.6; x += 1.52) {
    const y0 = Y(3.24), y1 = Y(2.5), gr = ge.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, '#ffd99a'); gr.addColorStop(1, '#7a3a10'); ge.fillStyle = gr;
    const a = X(x + .06), b = X(Math.min(x + 1.24, 10.75)); ge.fillRect(Math.min(a, b), y0, Math.abs(b - a), y1 - y0);
    ge.fillStyle = 'rgba(30,8,2,.8)';
    for (const d of [.2, .78]) { const s = X(x + d + .15); ge.beginPath(); ge.roundRect(s - .15 * M, Y(2.86), .3 * M, .5 * M, .08 * M); ge.fill(); }
  }
  // Porte avant et porte centrale (côté droit : côté trottoir)
  g.strokeStyle = '#15110d'; g.lineWidth = .055 * M; g.lineJoin = 'round';
  if (droite) {
    chemin(g, [[13.68, .36], [14.62, .36], [14.62, 3.1], [13.68, 3.1]]); g.stroke();
    chemin(g, [[13.76, 1.55], [14.54, 1.4], [14.54, 3.0], [13.76, 3.0]]); g.fillStyle = '#1b242b'; g.fill();
    chemin(gm, [[13.76, 1.55], [14.54, 1.4], [14.54, 3.0], [13.76, 3.0]]); gm.fill();
    chemin(g, [[6.77, .36], [7.66, .36], [7.66, 2.38], [6.77, 2.38]]); g.stroke();
  }
  // Soutes, trappes, catadioptres
  trait(.35, 1.74, droite ? 6.74 : 11.35, 1.74); trait(11.35, 1.74, 13.4, 1.74);
  if (droite) trait(7.7, 1.74, 11.35, 1.74);
  [1.9, 2.53, 3.93, 5.64, 8.97, 11.35, 12.85].forEach(x => trait(x, .4, x, 1.74));
  trait(.1, .4, 14.9, .4, .03);
  [[3.2, 1.38], [4.76, 1.38], [2.1, 1.07], [.5, 1.07], [6.1, 1.14], [12.1, 1.38], [10.95, 1.06], [13.1, .8]].forEach(([x, y]) => { g.fillStyle = '#171310'; g.beginPath(); g.roundRect(X(x) - .075 * M, Y(y) - .045 * M, .15 * M, .09 * M, .02 * M); g.fill(); });
  [[.14, .9], [3.8, .92], [6.42, .9], [10.15, .88], [13.32, .99]].forEach(([x, y]) => { g.fillStyle = '#ff7a14'; g.beginPath(); g.ellipse(X(x), Y(y), .065 * M, .035 * M, 0, 0, 7); g.fill(); });

  // Coup de pinceau jaune
  g.fillStyle = '#f3ec55';
  chemin(g, [[5.2, .7], [6.6, .72, 7.6, .84, 8.4, .92], [9.3, 1.0, 10.2, .97, 11.42, .9], [11.2, .84], [11.36, .8], [11.05, .74], [11.2, .69], [10.75, .66], [10.9, .6], [10.4, .6, 9.2, .56, 8.4, .54], [7.6, .5, 6.8, .46, 5.9, .5], [6.6, .56, 7.0, .57, 7.3, .6], [6.5, .62, 5.8, .62, 5.2, .7]]); g.fill();
  g.strokeStyle = CHAMPAGNE; g.lineWidth = .025 * M;
  [[.66, 6.2], [.76, 7.1]].forEach(([y, x]) => { g.beginPath(); g.moveTo(X(x), Y(y - .04)); g.quadraticCurveTo(X(x + 1), Y(y), X(x + 2.1), Y(y + .06)); g.stroke(); });

  // Logo : la gazelle regarde toujours vers l'avant du bus
  const e1 = 3.41 / 807;
  if (droite) g.drawImage(img.logo, 7.79 * M, Y(2.29), 3.41 * M, 286 * e1 * M);
  else {
    const x0 = L - 11.35;
    g.save(); g.translate((x0 + 1.67) * M, Y(2.29)); g.scale(-1, 1); g.drawImage(img.gazelle, 412, 0, 395, 286, 0, 0, 395 * e1 * M, 286 * e1 * M); g.restore();
    g.drawImage(img.texte, 0, 0, 590, 286, (x0 + 1.42) * M, Y(2.29), 590 * e1 * M, 286 * e1 * M);
  }
  g.fillStyle = '#2a140b'; g.textBaseline = 'top';
  const tx = droite ? 4.25 : L - 6.4;
  g.font = `700 ${.2 * M}px Archivo, sans-serif`; g.fillText('OUAGA-BOBO-OUAGA', tx * M, Y(2.3));
  g.font = `600 ${.14 * M}px Archivo, sans-serif`; g.fillText('3440 & 3444', tx * M, Y(2.06)); g.fillText('www.elitisexpress.com', tx * M, Y(1.88));

  // Passages de roue : ourlet clair puis découpe transparente
  ESSIEUX.forEach(x => {
    g.strokeStyle = '#d6cbb3'; g.lineWidth = .09 * M; g.beginPath(); g.arc(X(x), Y(.55), .7 * M, Math.PI, 0); g.stroke();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(X(x), Y(.55), .655 * M, 0, 7); g.fill(); g.fillRect(X(x) - .655 * M, Y(.55), 1.31 * M, M); g.globalCompositeOperation = 'source-over';
  });
  return { map: tex(c), mat: tex(m, false), emi: tex(e) };
}

function face(img, avant) {
  const w = 1024, h = 1506, M = w / W, c = toile(w, h), g = c.getContext('2d');
  const m = toile(w / 2, h / 2), gm = m.getContext('2d'), e = toile(w / 2, h / 2), ge = e.getContext('2d');
  gm.scale(.5, .5); ge.scale(.5, .5);
  const Y = y => h - y * M, cx = w / 2;
  const fond = g.createLinearGradient(0, 0, 0, h); fond.addColorStop(0, '#cabc9d'); fond.addColorStop(.6, CHAMPAGNE); fond.addColorStop(1, '#877a63');
  g.fillStyle = fond; g.fillRect(0, 0, w, h); gm.fillStyle = 'rgb(0,78,120)'; gm.fillRect(0, 0, w, h); ge.fillStyle = '#000'; ge.fillRect(0, 0, w, h);
  const verre = (p, col) => { g.fillStyle = col; g.fill(p); gm.fillStyle = 'rgb(0,12,60)'; gm.fill(p); };
  if (avant) {
    const p = new Path2D(); p.moveTo(-20, Y(3.2)); p.quadraticCurveTo(cx, Y(3.46), w + 20, Y(3.2)); p.lineTo(w + 20, Y(1.75)); p.quadraticCurveTo(w - 40, Y(1.42), cx, Y(1.3)); p.quadraticCurveTo(40, Y(1.42), -20, Y(1.75)); p.closePath();
    verre(p, '#0b0f14');
    // Girouette lumineuse
    g.fillStyle = '#050505'; g.beginPath(); g.roundRect(cx - 300, Y(3.2), 600, 82, 10); g.fill();
    [[g, '#ffe9b0'], [ge, '#ffdf9a']].forEach(([k, col]) => { k.fillStyle = col; k.font = 'italic 700 44px Archivo, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('Elitis, la passion du voyage', cx, Y(3.2) + 43); });
    // Essuie-glaces
    g.strokeStyle = '#000'; g.lineWidth = 9; [[-60, -250], [60, 250]].forEach(([a, b]) => { g.beginPath(); g.moveTo(cx + a, Y(1.4)); g.lineTo(cx + b * .55, Y(2.5)); g.stroke(); });
    // Phares
    [-1, 1].forEach(s => {
      const f = new Path2D(); f.moveTo(cx + s * 270, Y(.86)); f.quadraticCurveTo(cx + s * 420, Y(1.0), cx + s * 530, Y(1.24)); f.lineTo(cx + s * 530, Y(.82)); f.quadraticCurveTo(cx + s * 400, Y(.68), cx + s * 270, Y(.76)); f.closePath();
      g.fillStyle = '#3a3d42'; g.fill(f); gm.fillStyle = 'rgb(0,20,120)'; gm.fill(f);
      [[330, .82, 24], [400, .88, 30], [472, .96, 28]].forEach(([dx, y, r]) => { [g, ge].forEach(k => { const q = k.createRadialGradient(cx + s * dx, Y(y), 2, cx + s * dx, Y(y), r); q.addColorStop(0, '#fff'); q.addColorStop(.6, '#dfe9ff'); q.addColorStop(1, k === g ? '#6b7078' : '#000'); k.fillStyle = q; k.beginPath(); k.arc(cx + s * dx, Y(y), r, 0, 7); k.fill(); }); });
    });
    // Calandre, pare-chocs
    g.fillStyle = '#17130f'; g.beginPath(); g.roundRect(cx - 235, Y(.95), 470, 20, 10); g.roundRect(cx - 205, Y(.86), 410, 16, 8); g.fill();
    g.fillStyle = '#1c1814'; g.fillRect(0, Y(.42), w, 80);
    g.fillStyle = '#f3f1e8'; g.beginPath(); g.roundRect(cx - 95, Y(.68), 190, 60, 8); g.fill(); g.fillStyle = '#20120a'; g.font = '800 36px Archivo'; g.textAlign = 'center'; g.fillText('ELITIS', cx, Y(.68) + 32);
    g.drawImage(img.logo, cx - 150, Y(3.72), 300, 106);
  } else {
    const p = new Path2D(); p.roundRect(110, Y(3.3), w - 220, .92 * M, 70); verre(p, '#0c1015');
    g.fillStyle = '#1d1813'; for (let i = 0; i < 5; i++) { g.beginPath(); g.roundRect(170, Y(2.2 - i * .1), w - 340, 18, 9); g.fill(); }
    g.drawImage(img.logo, cx - 190, Y(1.62), 380, 135);
    [-1, 1].forEach(s => [g, ge].forEach(k => { k.fillStyle = k === g ? '#c5161c' : '#ff2418'; k.beginPath(); k.roundRect(cx + s * 440 - 48, Y(1.75), 96, .85 * M, 34); k.fill(); }));
    g.fillStyle = '#ffb02e'; [-1, 1].forEach(s => { g.beginPath(); g.roundRect(cx + s * 440 - 34, Y(1.08), 68, 46, 14); g.fill(); });
    g.fillStyle = '#1c1814'; g.fillRect(0, Y(.42), w, 80);
  }
  return { map: tex(c), mat: tex(m, false), emi: tex(e) };
}

function coque() {
  const geo = new THREE.BoxGeometry(2, 2, 2, 96, 28, 22), P = geo.attributes.position, U = geo.attributes.uv;
  const demi = [L / 2, 1.71, W / 2], cy = 2.03, r = .24, n = P.count;
  const serre = u => u * .25 + Math.sin(u * Math.PI / 2) * .75;
  const faceDe = new Uint8Array(n); geo.groups.forEach(k => { for (let i = k.start; i < k.start + k.count; i++) faceDe[geo.index.getX(i)] = k.materialIndex; });
  const v = new THREE.Vector3(), q = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    v.set(serre(P.getX(i)) * demi[0], serre(P.getY(i)) * demi[1], serre(P.getZ(i)) * demi[2]);
    q.set(...['x', 'y', 'z'].map((a, j) => THREE.MathUtils.clamp(v[a], -demi[j] + r, demi[j] - r)));
    v.sub(q); if (v.lengthSq() > 0) v.normalize().multiplyScalar(r); v.add(q);
    let x = v.x, y = v.y + cy, z = v.z; const zz = Math.abs(z / demi[2]);
    const f = faceDe[i];
    if (f === 4) U.setXY(i, (x + 7.5) / L, y / H); else if (f === 5) U.setXY(i, (7.5 - x) / L, y / H);
    else if (f === 0) U.setXY(i, .5 - z / W, y / H); else if (f === 1) U.setXY(i, .5 + z / W, y / H);
    // Pare-brise galbé et incliné, arrière légèrement fuyant
    const av = lisse(4.6, 7.5, x), ar = lisse(-6.2, -7.5, x), t = Math.max(0, (y - 1.2) / 2.5);
    x -= av * (.42 * zz ** 2.4 + 1.0 * t ** 2.1 + .12 * lisse(.9, .3, y)); x += ar * (.16 * zz ** 2.4 + .22 * t * t);
    z *= 1 - .05 * lisse(2.4, 3.7, y) - .04 * av; y += .07 * lisse(1, 5, x) * lisse(3, 3.7, y) - .2 * lisse(5.6, 7.5, x) * lisse(3, 3.7, y);
    P.setXYZ(i, x, y, z);
  }
  // Normales fondues aux arêtes : le reflet glisse d'une face à l'autre
  geo.computeVertexNormals(); const N = geo.attributes.normal, acc = new Map(), cle = i => `${P.getX(i).toFixed(3)},${P.getY(i).toFixed(3)},${P.getZ(i).toFixed(3)}`;
  for (let i = 0; i < n; i++) { const k = cle(i), a = acc.get(k) || new THREE.Vector3(); a.x += N.getX(i); a.y += N.getY(i); a.z += N.getZ(i); acc.set(k, a); }
  for (let i = 0; i < n; i++) { const a = v.copy(acc.get(cle(i))).normalize(); N.setXYZ(i, a.x, a.y, a.z); }
  return geo;
}

export async function creerBus({ leger }) {
  const [logo, gazelle, texte] = await Promise.all([logoSrc, gazelleSrc, texteSrc].map(charger));
  const img = { logo, gazelle, texte }, res = leger ? 2048 : 4096;
  const g = new THREE.Group(), lum = [];
  const Peinture = petit ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial, vernis = petit ? {} : { clearcoat: leger ? 0 : .7, clearcoatRoughness: .08 };
  const mat = (t, coupe) => { const m = new Peinture({ map: t.map, roughnessMap: t.mat, metalnessMap: t.mat, roughness: 1, metalness: 1, ...vernis, emissive: '#fff', emissiveMap: t.emi, emissiveIntensity: 0, alphaTest: coupe ? .5 : 0 }); lum.push(m); return m; };
  const peinture = new Peinture({ color: '#c3b596', metalness: .45, roughness: .32, ...vernis });
  const noir = new THREE.MeshStandardMaterial({ color: '#0b0a09', roughness: .9 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#e4e4e2', metalness: 1, roughness: .16 });
  const pneu = new THREE.MeshStandardMaterial({ color: '#17161a', roughness: .85 });
  await respirer(); const mAv = mat(face(img, true)); await respirer(); const mAr = mat(face(img, false)); await respirer(); const mD = mat(flanc(img, true, res), true); await respirer(); const mG = mat(flanc(img, false, res), true); await respirer();
  const carrosserie = new THREE.Mesh(coque(), [mAv, mAr, peinture, noir, mD, mG]);
  carrosserie.castShadow = true; g.add(carrosserie);
  const ame = new THREE.Mesh(new THREE.BoxGeometry(12.6, 2.6, 1.6), noir); ame.position.set(-.5, 1.8, 0); g.add(ame);
  const clim = new THREE.Mesh(new THREE.CapsuleGeometry(.6, 3.2, 6, 18), peinture); clim.rotation.z = Math.PI / 2; clim.scale.set(.28, 1, 1.3); clim.position.set(-2, 3.72, 0); g.add(clim);

  await respirer();
  // Roues
  const roues = [];
  const profil = [[.3, -.15], [.44, -.17], [R_ROUE - .02, -.15], [R_ROUE, -.1], [R_ROUE, .1], [R_ROUE - .02, .15], [.44, .17], [.33, .15]].map(p => new THREE.Vector2(...p));
  const gP = new THREE.LatheGeometry(profil, 40).rotateX(Math.PI / 2);
  const gJ = new THREE.LatheGeometry([[0, .1], [.11, .1], [.13, .05], [.2, .03], [.27, .06], [.31, .15], [.34, .16]].map(p => new THREE.Vector2(...p)), 40).rotateX(Math.PI / 2);
  const gT = new THREE.CylinderGeometry(.028, .028, .02, 10).rotateX(Math.PI / 2), gB = new THREE.CylinderGeometry(.014, .014, .05, 6).rotateX(Math.PI / 2);
  ESSIEUX.forEach(x => [1, -1].forEach(s => {
    const r = new THREE.Group(), t = new THREE.Mesh(gP, pneu); t.castShadow = true; r.add(t);
    const j = new THREE.Group(); j.add(new THREE.Mesh(gJ, chrome));
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, o = new THREE.Mesh(gT, noir); o.position.set(Math.cos(a) * .235, Math.sin(a) * .235, .045); const b = new THREE.Mesh(gB, chrome); b.position.set(Math.cos(a + .3) * .165, Math.sin(a + .3) * .165, .05); j.add(o, b); }
    chrome.side = THREE.DoubleSide; if (s < 0) j.rotation.y = Math.PI; r.add(j); souder(r);
    r.position.set(x - 7.5, R_ROUE, s * 1.06); g.add(r); roues.push(r);
  }));

  await respirer();
  // Rétroviseurs en « cornes » et pare-buffle chromé
  const tube = (pts, r, m, seg = 28) => { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, r, 10), m); t.castShadow = true; g.add(t); return t; };
  [1, -1].forEach(s => {
    tube([[5.75, 3.38, s * 1.0], [6.5, 3.5, s * 1.3], [7.2, 3.36, s * 1.52], [7.42, 3.05, s * 1.56]], .065, peinture);
    const o = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .42, 6, 14), peinture); o.scale.set(.75, 1, 1.15); o.position.set(7.42, 2.72, s * 1.56); o.castShadow = true; g.add(o);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(.2, .46), new THREE.MeshStandardMaterial({ color: '#aebdc8', metalness: 1, roughness: .05 })); v.rotation.y = -Math.PI / 2; v.position.set(7.325, 2.72, s * 1.56); g.add(v);
    tube([[7.1, .5, s * 1.22], [7.5, .55, s * 1.12], [7.62, 1.0, s * 1.05], [7.66, 1.12, s * .85], [7.68, .95, s * .6], [7.72, .6, s * .55]], .032, chrome);
  });
  tube([[7.74, .55, -.55], [7.76, 1.05, -.52], [7.78, 1.2, -.35], [7.8, 1.22, 0], [7.78, 1.2, .35], [7.76, 1.05, .52], [7.74, .55, .55]], .036, chrome, 44);
  tube([[7.2, .52, -1.2], [7.66, .52, -.8], [7.76, .52, 0], [7.66, .52, .8], [7.2, .52, 1.2]], .05, chrome, 40);

  // Halos et faisceaux des phares
  const hc = toile(128, 128), hg = hc.getContext('2d'), rd = hg.createRadialGradient(64, 64, 0, 64, 64, 64); rd.addColorStop(0, 'rgba(255,255,255,1)'); rd.addColorStop(.18, 'rgba(255,240,205,.55)'); rd.addColorStop(1, 'rgba(255,220,160,0)'); hg.fillStyle = rd; hg.fillRect(0, 0, 128, 128);
  const halo = tex(hc), halos = [];
  [1, -1].forEach(s => {
    const a = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); a.position.set(7.45, .9, s * .98); a.scale.setScalar(1.7); g.add(a); halos.push(a);
    const b = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: '#ff2a18', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); b.position.set(-7.55, 1.3, s * 1.05); b.scale.setScalar(1.3); g.add(b); halos.push(b);
  });
  const spot = new THREE.SpotLight('#ffe9c4', 0, 60, .42, .7, 1.2); spot.position.set(7.4, 1.1, 0); spot.add(spot.target); spot.target.position.set(18.6, -1.7, 0);
  // Ombre de contact, pour que le bus pèse au sol même sans soleil
  const oc = toile(256, 64), og = oc.getContext('2d'); og.filter = 'blur(9px)'; og.fillStyle = '#000'; og.fillRect(20, 18, 216, 28);
  const ombre = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 4.6), new THREE.MeshBasicMaterial({ map: tex(oc), transparent: true, opacity: .75, depthWrite: false })); ombre.rotation.x = -Math.PI / 2; ombre.position.y = .035; ombre.renderOrder = 1; g.add(ombre);

  // Les six roues : trois identiques par côté, dessinées ensemble
  const trains = [1, -1].map(s => { const l = roues.filter(r => Math.sign(r.position.z) === s); return { l, lots: l[0].children.filter(o => o.isMesh).map(o => { const i = new THREE.InstancedMesh(o.geometry, o.material.clone(), l.length); i.castShadow = o.castShadow; i.frustumCulled = false; return i; }) }; });
  const rouler = d => trains.forEach(({ l, lots }) => l.forEach((r, k) => { r.rotation.z -= d / R_ROUE; r.updateMatrix(); lots.forEach(i => { i.setMatrixAt(k, r.matrix); i.instanceMatrix.needsUpdate = true; }); }));
  roues.forEach(r => r.removeFromParent()); await respirer(); simplifier(g); souder(g); trains.forEach(t => g.add(...t.lots)); rouler(0); simplifier(g);
  return {
    groupe: g, logo, spot,
    tourner: rouler,
    nuit: k => { lum.forEach(m => { m.emissiveIntensity = .15 + k * 1.5; }); halos.forEach(h => { h.material.opacity = .12 + k * .88; }); spot.intensity = k * 260; }
  };
}
