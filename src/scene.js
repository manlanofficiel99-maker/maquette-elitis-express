import * as THREE from 'three';
import { creerBus } from './bus.js';
import { creerCabine } from './cabine.js';
import { souder } from './souder.js';
import { petit, regler } from './appareil.js';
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
  rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.06; rendu.shadowMap.enabled = !petit; /* sur téléphone, l'ombre de contact suffit */ rendu.shadowMap.type = THREE.PCFShadowMap;
  const finesse = regler('accueil', () => taille(true)), VIF = petit ? 13 : 5.5; // vitesse à laquelle l'image rattrape le doigt
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .05, 900);
  scene.fog = new THREE.FogExp2('#ffc48c', .0072);
  const { dome, etat } = creerCiel(); scene.add(dome);
  const soleil = new THREE.DirectionalLight('#fff', 3); soleil.castShadow = true; soleil.shadow.mapSize.setScalar(leger ? 1024 : 2048); Object.assign(soleil.shadow.camera, { left: -24, right: 24, top: 18, bottom: -18, near: 1, far: 120 }); soleil.shadow.bias = -.0005; soleil.shadow.normalBias = .05;
  const amb = new THREE.HemisphereLight('#fff', '#b8683a', 1); scene.add(soleil, soleil.target, amb);
  const bus = await creerBus({ leger }); scene.add(bus.groupe);
  let cabine = new THREE.Object3D(), mosquee = { groupe: new THREE.Object3D() }, limite = .36, voulu = 0; // remplacés dès que l'intérieur est prêt ; d'ici là, le car reste vu de dehors
  const route = await creerRoute({ leger, brume: scene.fog.color }); scene.add(route.groupe);
  await respirer(); const memorial = souder(creerMemorial()); memorial.scale.setScalar(.62); scene.add(memorial);
  // Nombre de lumières constant : deux lampes servent à la cabine puis à la mosquée, sans recalcul en route
  scene.add(bus.spot); const lampes = [0, 1].map(() => new THREE.PointLight('#ffe2b0', 0, 7, 1.6)); scene.add(...lampes);

  // Reflets : le ciel du moment est projeté dans la carrosserie
  const pm = new THREE.PMREMGenerator(rendu), mini = new THREE.Scene(), d2 = new THREE.Mesh(dome.geometry, dome.material), solR = new THREE.Mesh(new THREE.CircleGeometry(390, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7a4526' })); solR.position.y = -3; mini.add(d2, solR);
  let env = null, tEnv = -1;
  const provisoire = petit && new THREE.WebGLRenderTarget(384, 512, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false }); if (petit) { provisoire.texture.mapping = 306; /* CubeUVReflectionMapping, non exporté par three */ const c = rendu.getClearColor(new THREE.Color()), a = rendu.getClearAlpha(); rendu.setRenderTarget(provisoire); rendu.setClearColor(new THREE.Color(.5, .42, .4), 1); rendu.clear(); rendu.setRenderTarget(null); rendu.setClearColor(c, a); }
  const HEURES_CIEL = [0, .3, .6, .7, .78, .86, .95], ciels = [];
  // Sur téléphone, les reflets de chaque heure sont calculés au démarrage : pendant le voyage, on ne fait que passer de l'un à l'autre
  const preparerCiels = async (nb = HEURES_CIEL.length) => { while (ciels.length < nb) { etat.regler(HEURES_CIEL[ciels.length]); solR.material.color.set('#94552f').multiplyScalar(Math.max(.06, 1 - etat.nuit)); ciels.push(pm.fromScene(mini, 0, .1, 1000, { size: 128 })); await respirer(); } };
  const refletCiel = t => { if (petit) { let i = 0; HEURES_CIEL.forEach((h, k) => { if (ciels[k] && Math.abs(h - t) < Math.abs(HEURES_CIEL[i] - t)) i = k; }); if (i !== tEnv && ciels[i]) { tEnv = i; reflets.forEach(m => { m.envMap = ciels[i].texture; }); } return; }
    if (Math.abs(t - tEnv) < (leger ? .1 : .06) || (tEnv >= 0 && cabine.visible)) return; tEnv = t; solR.material.color.set('#94552f').multiplyScalar(Math.max(.06, 1 - etat.nuit)); const n = pm.fromScene(mini, 0, .1, 1000); scene.environment = n.texture; env?.dispose(); env = n; };
  // Sur téléphone, seul le métal du car reflète le ciel
  const reflets = new Set(), refleter = r => { if (petit) r.traverse(o => [o.material].flat().forEach(m => { if (m?.isMeshStandardMaterial) { reflets.add(m); m.envMap = (ciels[tEnv] || provisoire).texture; } })); }; refleter(scene);

  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3();
  let W = 0, H = 0, p = 0, cible = 0, dist = 0, temps = 0, sx = 0, sy = 0, mx = 0, my = 0, actif = true, dernier = 0, perdu = false, tours = 0;
  function taille(forcer) { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (forcer !== true && w === W && h === H)) return; W = w; H = h; rendu.setPixelRatio(finesse.ratio); rendu.setSize(W, H, false); cam.aspect = W / H; }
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
  function image(dt, reel = dt) {
    temps += dt; p += (cible - p) * (reduit ? 1 : 1 - Math.exp(-reel * VIF)); if (Math.abs(cible - p) < 1e-5) p = cible;
    sx += (mx - sx) * .05; sy += (my - sy) * .05;
    const v = reduit ? 0 : vitesse(p), d = v * dt; dist += d; bus.tourner(d);
    etat.regler(p); placer(p);
    scene.fog.color.copy(etat.bas).lerp(etat.haut, .12); scene.fog.density = .0066 + etat.nuit * .004;
    const dedans = cabine.visible; if (dedans) cabine.userData.gens.hotesse.position.set(...(W / H < .9 ? [5.42, 1.3, .33] : [4.78, 1.3, .5])); if (dedans) cabine.userData.gens.animer(reduit ? 0 : temps, dt, cam.position);
    soleil.color.copy(etat.soleil); soleil.intensity = etat.int * (dedans ? .75 : 1); soleil.position.copy(etat.dir).multiplyScalar(60); amb.color.copy(etat.haut).lerp(new THREE.Color('#fff'), .5); amb.groundColor.set(dedans ? '#e9d2b4' : '#b8683a').lerp(new THREE.Color('#4a4668'), dedans ? 0 : etat.nuit); amb.intensity = etat.amb * (dedans ? 1.5 : 1.15) * (petit ? (dedans ? 1.25 : 1.6) : 1);
    scene.environmentIntensity = dedans ? .35 : .95 + etat.nuit * .8; if (petit) reflets.forEach(m => { m.envMapIntensity = scene.environmentIntensity; }); refletCiel(p);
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
    if (leger && !petit) rendu.shadowMap.needsUpdate = !dedans && !(++tours % 2);
    rendu.render(scene, cam);
  }
  function boucle(t) {
    if (!actif) return; requestAnimationFrame(boucle); const dt = Math.min(.05, (t - dernier) / 1000 || .016);
    // Finesse adaptée à l'appareil : on réduit la définition avant de perdre la fluidité
    const reel = dernier ? Math.min(.12, (t - dernier) / 1000) : dt; if (dernier) finesse.image(t - dernier);
    dernier = t; if (!perdu) image(dt, reel);
  }
  taille(); addEventListener('resize', taille); new ResizeObserver(taille).observe(canvas);
  if (!reduit && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  await document.fonts.ready; 
  // Matières et images d'un groupe partent vers la carte graphique, puis ses objets par petits lots
  const envoyer = async (racines, apres, souffle) => {
    const vus = racines.map(o => o.visible), filtres = []; racines.forEach(o => { o.visible = true; o.traverse(x => { if (x.frustumCulled) { x.frustumCulled = false; filtres.push(x); } }); });
    const attente = racines.map(o => rendu.compileAsync(o, cam, scene)); racines.forEach((o, i) => { o.visible = vus[i]; }); await Promise.all(attente);
    const cartes = new Set(); racines.forEach(r => r.traverse(o => [o.material].flat().forEach(m => { if (m) for (const c of ['map', 'roughnessMap', 'emissiveMap']) if (m[c]) cartes.add(m[c]); }))); for (const c of cartes) { rendu.initTexture(c); await souffle(); }
    // Chaque lot est dessiné seul, puis la vraie image est refaite aussitôt : rien ne se voit à l'écran
    const objets = scene.children.filter(o => !o.isLight && o !== soleil.target);
    for (const o of racines) for (const l = o.children.length > 4 ? o.children : [o], n = l === o.children ? 8 : 1, k = { i: 0 }; k.i < l.length; k.i += n) {
      if (!perdu) { const v = objets.map(x => x.visible); objets.forEach(x => { x.visible = x === o; }); const w = l.map(x => x.visible); if (l === o.children) l.forEach((x, q) => { x.visible = w[q] && q >= k.i && q < k.i + n; }); rendu.render(scene, cam); if (l === o.children) l.forEach((x, q) => { x.visible = w[q]; }); objets.forEach((x, q) => { x.visible = v[q]; }); apres?.(); } await souffle();
    }
    filtres.forEach(o => { o.frustumCulled = true; });
  };
  // D'abord le car sur la route : c'est tout ce que l'on voit en arrivant
  await respirer(); etat.regler(0); refletCiel(0); await respirer();
  await envoyer([dome, bus.groupe, route.groupe, memorial], null, respirer);
  rendu.shadowMap.autoUpdate = !leger; tours = 1; p = cible = .13; finesse.etalonner(rendu, () => image(0)); await respirer(); p = cible = 0; image(.016); requestAnimationFrame(boucle);
  // Puis, pendant que le visiteur regarde, l'intérieur, les passagers et l'arrivée à Bobo
  const calme = () => new Promise(ok => { window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 90 }) : setTimeout(ok, 20); });
  const complet = (async () => {
    await calme(); if (petit) await preparerCiels(1); const c = await creerCabine(bus.logo); await calme(); c.visible = true; souder(c, [c.userData.gens.groupe]); c.visible = false; await calme();
    const m = creerMosquee(); await calme(); souder(m.groupe); m.groupe.visible = false; if (petit) await preparerCiels();
    refleter(c); refleter(m.groupe); scene.add(c, m.groupe); await envoyer([c, m.groupe], () => image(0), calme); cabine = c; mosquee = m; limite = 1; cible = voulu;
  })();
  // Le téléphone peut retirer la carte graphique à la page : on montre la photo, puis la 3D revient
  canvas.addEventListener('webglcontextrestored', async () => { if (petit) { ciels.splice(0).forEach(n => n.dispose()); await preparerCiels(); } tEnv = -1; perdu = false; surPerte?.(false); }); canvas.addEventListener('webglcontextlost', () => { perdu = true; surPerte?.(true); });
  return {
    complet, aller: q => { voulu = q; cible = Math.min(q, limite); },
    activer(o) { if (o === actif) return; actif = o; if (o) { dernier = 0; requestAnimationFrame(boucle); } },
    figer(q) { actif = false; cible = p = q; for (let i = 0; i < 3; i++) image(.016); sx = sy = 0; }
  };
}
