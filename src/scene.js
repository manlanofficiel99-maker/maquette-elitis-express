import * as THREE from 'three';
import { creerBus } from './bus.js';
import { creerCabine } from './cabine.js';
import { souder } from './souder.js';
import { respirer } from './rythme.js';
import { creerCiel, creerRoute, creerMemorial, creerMosquee, lisse } from './monde.js';

// Plan de tournage : progression, position caméra, cible, focale, décalage du sujet (1 = laisser la place au texte)
const PLANS = [
  [0, [15.5, 1.55, 9.2], [1.6, 2.35, 0], 34, 1],
  [.1, [14, 1.7, 10.4], [1.8, 2.2, 0], 35, 1],
  [.2, [1.6, 1.9, 17], [1.2, 3.5, 0], 37, 0],
  [.29, [-1.8, 1.6, 15.5], [.4, 3.3, 0], 38, 0],
  [.37, [-15, 4.2, 6], [0, 2.4, 0], 40, 0],
  [.425, [-8.6, 2.75, .4], [2, 2.6, 0], 48, 0],
  [.4251, [-6.3, 2.72, 0], [6, 2.62, 0], 62, 0],
  [.52, [-2.9, 2.72, 0], [7, 2.5, .1], 62, 0],
  [.63, [4.1, 2.62, 0], [20, 2.35, 0], 58, 0],
  [.6301, [9.5, 2.5, -1.6], [30, 2.6, -1], 52, 0],
  [.7, [16.5, 1.15, -6.6], [1.6, 2.25, 0], 36, -1.3],
  [.78, [14, 1.35, -9.4], [1.4, 2.3, 0], 36, -1.3],
  [.87, [-17, 9.5, 11], [7, .6, 0], 42, 0],
  [.95, [-2.5, 2.2, 21], [1.5, 5.0, -4], 40, .4],
  [1, [.6, 2.0, 22], [2.2, 5.3, -4], 39, .4]
];
const DEDANS = [.42505, .63005];

export async function creerScene(canvas, { reduit, surPerte }) {
  const leger = Math.min(innerWidth, innerHeight) < 700 || (navigator.hardwareConcurrency || 8) <= 4;
  const rendu = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rendu.debug.checkShaderErrors = false; // sinon la page attend la carte graphique à chaque matière
  rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.06; rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFShadowMap;
  let ratio = Math.min(devicePixelRatio || 1, leger ? 1.5 : 1.75);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .05, 900);
  scene.fog = new THREE.FogExp2('#ffc48c', .0072);
  const { dome, etat } = creerCiel(); scene.add(dome);
  const soleil = new THREE.DirectionalLight('#fff', 3); soleil.castShadow = true; soleil.shadow.mapSize.setScalar(leger ? 1024 : 2048); Object.assign(soleil.shadow.camera, { left: -24, right: 24, top: 18, bottom: -18, near: 1, far: 120 }); soleil.shadow.bias = -.0005; soleil.shadow.normalBias = .05;
  const amb = new THREE.HemisphereLight('#fff', '#b8683a', 1); scene.add(soleil, soleil.target, amb);
  const bus = await creerBus({ leger }); scene.add(bus.groupe);
  const cabine = await creerCabine(bus.logo); await respirer(); cabine.visible = true; souder(cabine, [cabine.userData.gens.groupe]); cabine.visible = false; scene.add(cabine);
  const route = await creerRoute({ leger, brume: scene.fog.color }); scene.add(route.groupe);
  await respirer(); const memorial = souder(creerMemorial()); memorial.scale.setScalar(.62); scene.add(memorial);
  await respirer(); const mosquee = creerMosquee(); souder(mosquee.groupe); scene.add(mosquee.groupe);
  // Nombre de lumières constant : deux lampes servent à la cabine puis à la mosquée, sans recalcul en route
  scene.add(bus.spot); const lampes = [0, 1].map(() => new THREE.PointLight('#ffe2b0', 0, 7, 1.6)); scene.add(...lampes);

  // Reflets : le ciel du moment est projeté dans la carrosserie
  const pm = new THREE.PMREMGenerator(rendu), mini = new THREE.Scene(), d2 = new THREE.Mesh(dome.geometry, dome.material), solR = new THREE.Mesh(new THREE.CircleGeometry(390, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7a4526' })); solR.position.y = -3; mini.add(d2, solR);
  let env = null, tEnv = -1;
  const refletCiel = t => { if (Math.abs(t - tEnv) < (leger ? .1 : .06) || (tEnv >= 0 && cabine.visible)) return; tEnv = t; solR.material.color.set('#94552f').multiplyScalar(Math.max(.06, 1 - etat.nuit)); const n = pm.fromScene(mini, 0, .1, 1000); scene.environment = n.texture; env?.dispose(); env = n; };

  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3();
  let W = 0, H = 0, p = 0, cible = 0, dist = 0, temps = 0, sx = 0, sy = 0, mx = 0, my = 0, actif = true, dernier = 0, lents = 0, vues = 0, perdu = false, tours = 0;
  function taille(forcer) { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (forcer !== true && w === W && h === H)) return; W = w; H = h; rendu.setPixelRatio(ratio); rendu.setSize(W, H, false); cam.aspect = W / H; }
  const vitesse = q => 21 * lisse(.03, .16, q) * (1 - lisse(.9, .985, q));

  function placer(q) {
    let i = 0; while (i < PLANS.length - 2 && q > PLANS[i + 1][0]) i++;
    const a = PLANS[i], b = PLANS[i + 1]; let k = (q - a[0]) / (b[0] - a[0]); k = THREE.MathUtils.clamp(k, 0, 1); k = k * k * (3 - 2 * k) * .6 + k * .4;
    A.set(...a[1]).lerp(C.set(...b[1]), k); B.set(...a[2]).lerp(D.set(...b[2]), k);
    // Orbite plutôt que ligne droite : la caméra ne traverse jamais le bus
    const dedans = q > DEDANS[0] && q < DEDANS[1];
    if (!dedans && i !== 4 && i !== 9) { const c0 = C.set(...a[1]).distanceTo(D.set(...a[2])), c1 = C.set(...b[1]).distanceTo(D.set(...b[2])), v = A.clone().sub(B); A.copy(B).add(v.setLength(c0 + (c1 - c0) * k)); A.y = Math.max(A.y, .9); }
    const portrait = W / H < .9 || (W <= 700 && H > 480), focale = a[3] + (b[3] - a[3]) * k;
    if (portrait && !dedans) { const r = THREE.MathUtils.clamp(1.35 / (W / H) * .62, W / H > .8 ? 1.3 : 1, 1.75); A.sub(B).multiplyScalar(r).add(B); A.y = Math.min(A.y, 13); }
    cam.fov = portrait ? focale + 9 : focale; cam.position.copy(A);
    cam.position.x += sx * .35; cam.position.y = Math.max(.7, cam.position.y - sy * .18);
    if (dedans && !reduit) { cam.position.y += Math.sin(temps * 5.1) * .005; cam.position.z += Math.sin(temps * 1.7) * .008; }
    cam.lookAt(B);
    const dec = a[4] + (b[4] - a[4]) * k;
    if (portrait) cam.setViewOffset(W, H, 0, dedans ? H * .06 : H * (H < 660 ? .2 : .13), W, H); else cam.setViewOffset(W, H, -dec * W * (H < 480 ? .2 : .17), 0, W, H);
    cam.updateProjectionMatrix();
    bus.groupe.visible = !dedans; cabine.visible = dedans;
    dome.position.copy(cam.position);
  }
  function image(dt) {
    temps += dt; p += (cible - p) * (reduit ? 1 : 1 - Math.exp(-dt * 5.5)); if (Math.abs(cible - p) < 1e-5) p = cible;
    sx += (mx - sx) * .05; sy += (my - sy) * .05;
    const v = reduit ? 0 : vitesse(p), d = v * dt; dist += d; bus.tourner(d);
    etat.regler(p); placer(p);
    scene.fog.color.copy(etat.bas).lerp(etat.haut, .12); scene.fog.density = .0066 + etat.nuit * .004;
    const dedans = cabine.visible; if (dedans) cabine.userData.gens.hotesse.position.set(...(W / H < .9 ? [5.42, 1.3, .33] : [4.78, 1.3, .5])); if (dedans) cabine.userData.gens.animer(reduit ? 0 : temps, dt, cam.position);
    soleil.color.copy(etat.soleil); soleil.intensity = etat.int * (dedans ? .75 : 1); soleil.position.copy(etat.dir).multiplyScalar(60); amb.color.copy(etat.haut).lerp(new THREE.Color('#fff'), .5); amb.groundColor.set(dedans ? '#e9d2b4' : '#b8683a').lerp(new THREE.Color('#4a4668'), dedans ? 0 : etat.nuit); amb.intensity = etat.amb * (dedans ? 1.5 : 1.15);
    scene.environmentIntensity = dedans ? .35 : .95 + etat.nuit * .8; refletCiel(p);
    bus.nuit(lisse(.62, .86, p));
    route.maj(dist, v, 1 - etat.nuit);
    memorial.position.set(-78 - lisse(.03, .4, p) * 240, -.5, -24); memorial.visible = p < .33;
    mosquee.groupe.position.set(9 + (1 - lisse(.8, .985, p)) * 150, 0, -25); mosquee.groupe.visible = p > .8;
    const ecl = lisse(.84, .95, p), xm = mosquee.groupe.position.x;
    lampes.forEach((l, i) => {
      if (dedans) { l.color.set('#ffe2b0'); l.intensity = 5; l.distance = 7; l.position.set(i ? 2.5 : -3, 3.1, 0); }
      else { l.color.set('#ffb765'); l.intensity = ecl * 130; l.distance = 38; l.position.set(xm + (i ? 9 : -5), 1.4, -11); }
    });
    // Sur téléphone, les ombres se recalculent une image sur deux, et jamais dans la cabine
    if (leger) rendu.shadowMap.needsUpdate = !dedans && !(++tours % 2);
    rendu.render(scene, cam);
  }
  function boucle(t) {
    if (!actif) return; requestAnimationFrame(boucle); const dt = Math.min(.05, (t - dernier) / 1000 || .016);
    // Finesse adaptée à l'appareil : on réduit la définition avant de perdre la fluidité
    if (dernier && ++vues > 20) { if (t - dernier > 30) lents++; if (vues > 80) { if (lents > 30 && ratio > .75) { ratio = Math.max(.75, ratio * .8); taille(true); } vues = 0; lents = 0; } }
    dernier = t; if (!perdu) image(dt);
  }
  taille(); addEventListener('resize', taille); new ResizeObserver(taille).observe(canvas);
  if (!reduit && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  await document.fonts.ready; 
  // Premier rendu complet : textures et matières prêtes avant le premier défilement
  await respirer(); etat.regler(0); refletCiel(0); await respirer(); const filtres = [];
  [bus.groupe, cabine, memorial, mosquee.groupe].forEach(o => { o.visible = true; });
  scene.traverse(o => { if (o.frustumCulled) { o.frustumCulled = false; filtres.push(o); } });
  // La carte graphique prépare les matières de son côté, puis reçoit images et objets un par un
  await rendu.compileAsync(scene, cam); const cartes = new Set(); scene.traverse(o => [o.material].flat().forEach(m => { if (m) for (const c of ['map', 'roughnessMap', 'emissiveMap']) if (m[c]) cartes.add(m[c]); })); for (const c of cartes) { rendu.initTexture(c); await respirer(); }
  const objets = scene.children.filter(o => !o.isLight && o !== soleil.target), voyants = objets.map(o => o.visible); objets.forEach(o => { o.visible = false; });
  for (const o of objets) { const l = o.children.length > 4 ? o.children : [o], v = l.map(x => x.visible); o.visible = true; if (l !== o.children) { rendu.render(scene, cam); await respirer(); } else { l.forEach(x => { x.visible = false; }); for (let i = 0; i < l.length; i += 12) { for (let k = i; k < i + 12 && k < l.length; k++) l[k].visible = v[k]; rendu.render(scene, cam); await respirer(); for (let k = i; k < i + 12 && k < l.length; k++) l[k].visible = false; } l.forEach((x, k) => { x.visible = v[k]; }); } o.visible = false; }
  objets.forEach((o, i) => { o.visible = voyants[i]; }); filtres.forEach(o => { o.frustumCulled = true; });
  rendu.shadowMap.autoUpdate = !leger; tours = 1; image(.016); requestAnimationFrame(boucle);
  // Le téléphone peut retirer la carte graphique à la page : on montre la photo, puis la 3D revient
  canvas.addEventListener('webglcontextrestored', () => { tEnv = -1; perdu = false; surPerte?.(false); }); canvas.addEventListener('webglcontextlost', () => { perdu = true; surPerte?.(true); });
  return {
    aller: q => { cible = q; },
    activer(o) { if (o === actif) return; actif = o; if (o) { dernier = 0; requestAnimationFrame(boucle); } },
    figer(q) { actif = false; cible = p = q; for (let i = 0; i < 3; i++) image(.016); sx = sy = 0; }
  };
}
