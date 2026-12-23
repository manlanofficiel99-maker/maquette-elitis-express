import { charger, leger } from './reseau.js';
import { FICHIERS } from './fichiers.js';
const $ = s => document.querySelector(s), el = (n, c, t) => { const e = document.createElement(n); if (c) e.className = c; if (t != null) e.textContent = t; return e; };
const borne = (v, a, b) => Math.min(b, Math.max(a, v)), VUES = 60;
// x et y : position du repère dans la photo, en pourcentage. « vers » : le repère fait avancer la visite.
const VISITES = {
  car: [
    { nom: 'Le tour', type: 'tour', titre: 'Faites le tour du car', texte: 'Glissez vers la gauche ou la droite : le car tourne devant la gare d’Ouagadougou.', moments: [[0, 'Face avant', 'Le car sort de la gare, prêt à partir.'], [.32, 'La porte et le poste de conduite', 'Deux chauffeurs se relaient à chaque trajet.'], [.5, 'La gazelle Elitis', 'Vous la reconnaîtrez de loin sur la route.'], [.72, 'Les soutes', 'Deux bagages de 23 kg par billet voyagent ici.'], [.9, 'L’arrière du car', 'Le tour est fait. On monte ?']] },
    { nom: 'La porte', type: 'photo', img: 'hotesses', l: 1080, h: 771, x: 62, titre: 'Bienvenue à bord', texte: 'Une hôtesse vous accueille et vous accompagne pendant le trajet.', points: [{ x: 58, y: 46, vers: 2, nom: 'Monter à bord' }] },
    { nom: 'L’allée', type: 'photo', img: 'interieur', l: 1400, h: 1000, x: 50, titre: 'La cabine', texte: 'Touchez les repères pour découvrir la cabine, ou installez-vous.', points: [{ x: 78, y: 60, nom: 'Les sièges', texte: 'Des sièges larges, avec de la place pour les jambes.' }, { x: 64, y: 32, nom: 'La climatisation', texte: 'La cabine est climatisée pendant tout le voyage.' }, { x: 17, y: 41, nom: 'Les rideaux', texte: 'Un rideau à chaque fenêtre, pour dormir ou profiter de la vue.' }, { x: 52, y: 71, vers: 3, nom: 'S’asseoir' }] },
    { nom: 'Votre place', type: '3d', titre: 'Regardez autour de vous', texte: 'Glissez dans tous les sens. Cabine reconstituée en 3D d’après les photos d’Elitis.' },
    { nom: 'La nuit', type: 'cadre', img: 'ecrans', titre: 'En route, le soir', texte: 'Quatre écrans, une lumière douce, une prise pour votre téléphone : le temps passe vite.' }
  ],
  gare: [
    { nom: 'La façade', type: 'photo', img: 'gare-facade', l: 1400, h: 1000, x: 45, titre: 'La gare d’Ouagadougou', texte: 'À la ZAD, derrière le SIAO. Suivez les repères pour entrer.', points: [{ x: 54, y: 62, vers: 1, nom: 'Entrer dans le hall' }] },
    { nom: 'Le hall', type: 'photo', img: 'gare-quai', l: 1400, h: 1000, x: 55, titre: 'Le hall des cars', texte: 'Les cars stationnent sous la halle : on embarque à l’abri du soleil et de la pluie.', points: [{ x: 62, y: 33, vers: 2, nom: 'Aller à la salle d’attente' }] },
    { nom: 'L’attente', type: 'photo', img: 'salle-attente', l: 1260, h: 860, x: 45, titre: 'La salle d’attente', texte: 'Présentez-vous 30 minutes avant le départ et patientez au frais.', points: [{ x: 47, y: 29, nom: 'La climatisation', texte: 'La salle d’attente et la salle des guichets sont climatisées.' }, { x: 56, y: 43, vers: 3, nom: 'Aller au guichet' }] },
    { nom: 'Le guichet', type: 'photo', img: 'guichet', l: 1080, h: 720, x: 40, titre: 'Le guichet', texte: 'Achetez votre billet, ou retirez celui que vous avez réservé sur ce site.', points: [{ x: 62, y: 68, vers: 4, nom: 'Aller embarquer' }] },
    { nom: 'Le départ', type: 'photo', img: 'depart', l: 1072, h: 712, x: 60, titre: 'On embarque', texte: 'Bagages en soute, billet en main : il ne reste qu’à monter.', points: [{ x: 73, y: 52, vers: ['car', 1], nom: 'Monter dans le car' }] }
  ]
};
export function creerVisite({ reduit }) {
  const scene = $('#v-scene'), coque = $('#v-coque'), etapes = $('#v-etapes'), titre = $('#v-titre'), texte = $('#v-texte'), attente = $('#v-attente'), onglets = [...document.querySelectorAll('[data-visite]')];
  let lieu = 'car', n = 0, vue = null, ticket = 0, vu = false, cadence = 0;
  const dire = (t, x) => { if (titre.textContent !== t) titre.textContent = t; if (texte.textContent !== x) texte.textContent = x; };
  const attendre = (m, bouton, action) => { attente.replaceChildren(); attente.hidden = !m; if (!m) return; attente.append(el('p', '', m)); if (bouton) { const b = el('button', 'btn btn-jaune', bouton); b.type = 'button'; b.addEventListener('click', action, { once: true }); attente.append(b); } };
  // Une seule boucle d'animation, arrêtée dès que plus rien ne bouge
  const animer = () => { if (!cadence) cadence = requestAnimationFrame(pas); };
  let avant = 0; function pas(t) { cadence = 0; const dt = Math.min(.05, (t - avant) / 1000 || .016); avant = t; if (vue?.pas?.(dt) && vu && !document.hidden) animer(); }

  // Photo plus large que l'écran : on tourne la tête en glissant
  function vuePhoto(d) {
    const racine = el('div', 'v-vue'), plan = el('div', 'v-plan'), img = el('img'); img.alt = d.titre; img.draggable = false; img.width = d.l; img.height = d.h; plan.append(img); racine.append(plan);
    let premier = true, W, H, w, h, x = d.x / 100, y = .5, cx = x, cy = y, derive = !reduit && !leger, sens = 1, vx = 0;
    d.points?.forEach(p => { const b = el('button', p.vers != null ? 'v-point v-aller' : 'v-point'); b.type = 'button'; b.append(el('i'), el('span', '', p.nom)); b.style.left = p.x + '%'; b.style.top = p.y + '%';
      b.addEventListener('click', () => { derive = false; if (p.vers != null) avancer(p); else { racine.querySelectorAll('[aria-pressed]').forEach(o => o.setAttribute('aria-pressed', o === b)); dire(p.nom, p.texte); } }); if (p.vers == null) b.setAttribute('aria-pressed', 'false');
      b.addEventListener('focus', () => { if (!b.matches(':focus-visible')) return; derive = false; cx = borne((p.x / 100 * w - W / 2) / (w - W || 1), 0, 1); cy = borne((p.y / 100 * h - H / 2) / (h - H || 1), 0, 1); racine.scrollLeft = racine.scrollTop = 0; animer(); }); plan.append(b); });
    const poser = () => { const k = (x - .5) * 7; plan.style.transform = `perspective(1400px) translate3d(${-(w - W) * x}px,${-(h - H) * y}px,0) rotateY(${reduit ? 0 : k}deg)`; };
    return {
      racine, taille() { W = scene.clientWidth; H = scene.clientHeight; const r = d.l / d.h; h = Math.max(H * 1.14, W * 1.16 / r); w = h * r; const but = d.points?.find(p => p.vers != null); if (premier && W < H && but) x = cx = borne((but.x / 100 * w - W * .32) / (w - W), 0, 1); premier = false; plan.style.width = w + 'px'; plan.style.height = h + 'px'; poser(); },
      async charger() { const petit = `img/${d.img}-640.webp`, grand = `img/${d.img}.webp`; await image(img, leger ? petit : grand); },
      glisser(dx, dy) { derive = false; cx = borne(cx - dx / (w - W || 1), 0, 1); cy = borne(cy - dy / (h - H || 1), 0, 1); vx = dx; animer(); }, lacher() { cx = borne(cx - vx * 7 / (w - W || 1), 0, 1); vx = 0; animer(); }, fleche(a, b) { derive = false; cx = borne(cx + a * .16, 0, 1); cy = borne(cy + b * .3, 0, 1); animer(); },
      pas(dt) { if (derive) { cx += sens * dt * .022; if (cx > .92 || cx < .08) sens = -Math.sign(cx - .5); } const k = reduit ? 1 : 1 - Math.exp(-dt * 7); x += (cx - x) * k; y += (cy - y) * k; poser(); return derive || Math.abs(cx - x) + Math.abs(cy - y) > .0004; }
    };
  }
  const image = (i, src) => new Promise((ok, ko) => { i.onload = () => ok(i); i.onerror = () => ko(new Error('réseau')); i.src = src; }).then(i => i.decode?.().catch(() => {}).then(() => i));

  // Tour du car : suite d'images, chargées des plus utiles aux plus fines
  const bobine = [];
  function vueTour(d, fixe) {
    const racine = el('div', 'v-vue'), c = el('canvas'), g = c.getContext('2d'), petit = el('canvas'), gp = petit.getContext('2d'), masque = el('canvas'), gm = masque.getContext('2d'); petit.width = 20; petit.height = 24; c.setAttribute('role', 'img'); c.setAttribute('aria-label', d.titre); racine.append(c);
    let W, H, p = 0, cible = 0, auto = false, moment = -1, montre = -1, neuf = true, vivant = true, vx = 0; const imgs = fixe ? [] : bobine;
    const proche = i => { for (let k = 0; k < VUES; k++) { if (imgs[i - k]) return i - k; if (imgs[i + k]) return i + k; } return -1; };
    function trace(i) { const im = imgs[i]; if (!im) return; const r = im.naturalWidth / im.naturalHeight, large = W > H * 1.05;
      if (!large) { const h = Math.max(H, W / r), w = h * r; g.drawImage(im, (W - w) / 2, (H - h) * .8, w, h); return; }
      // Écran large : l'image au centre droit, prolongée sur les côtés par son propre flou
      const w = Math.min(W * .6, Math.max(H * r, W * .52)), h = w / r, X = W - w - W * .04, Y = (H - h) * (fixe ? .3 : 1); gp.drawImage(im, 0, 0, 20, 24); g.imageSmoothingQuality = 'high'; g.drawImage(petit, 0, 4, 20, 18, -W * .05, -H * .05, W * 1.1, H * 1.1); g.fillStyle = 'rgb(31 13 7/.4)'; g.fillRect(0, 0, W, H);
      gm.globalCompositeOperation = 'copy'; masque.width = Math.round(w); masque.height = Math.round(H); gm.drawImage(im, 0, Y, w, h); gm.globalCompositeOperation = 'destination-in'; const d = gm.createLinearGradient(0, 0, w, 0); d.addColorStop(0, 'transparent'); d.addColorStop(.14, '#000'); d.addColorStop(.88, '#000'); d.addColorStop(1, 'transparent'); gm.fillStyle = d; gm.fillRect(0, 0, w, H); g.drawImage(masque, X, 0, w, H); }
    function poser() { if (!W) return; if (fixe) { trace(0); return; } const f = p * (VUES - 1), i = proche(Math.round(f)); if (i < 0) return; if (i !== montre || neuf) { trace(i); montre = i; neuf = false; }
      let m = -1; d.moments.forEach((q, k) => { if (p >= q[0] - .001) m = k; }); if (m !== moment && (m > 0 || moment > 0)) dire(d.moments[m][1], d.moments[m][2]); moment = m; $('#v-jauge').style.setProperty('--p', p); }
    const vueN = i => `img/tour/${String(i + 1).padStart(2, '0')}.webp`;
    async function completer() { // toutes les 6 images, puis 3, puis toutes ; on s'arrête à 6 si la connexion est faible
      for (const saut of leger ? [6] : [6, 3, 1]) { const file = []; for (let i = 0; i < VUES; i += saut) if (!imgs[i]) file.push(i); if (!imgs[VUES - 1]) file.push(VUES - 1);
        await Promise.all([0, 1, 2, 3].map(async () => { while (file.length && vivant) { const i = file.shift(); try { imgs[i] = await image(new Image(), vueN(i)); if (!auto) poser(); } catch { /* l'image voisine la remplace */ } } }));
        if (saut === (leger ? 6 : 3) && vivant && !reduit && !leger && cible === 0) { auto = true; animer(); } } }
    return { racine, tour: !fixe, taille() { const q = Math.min(devicePixelRatio || 1, 1.75); W = scene.clientWidth; H = scene.clientHeight; c.width = W * q; c.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); neuf = true; poser(); },
      async charger() { if (!imgs[0]) imgs[0] = await image(new Image(), fixe ? `img/${d.img}.webp` : vueN(0)); if (!fixe) completer(); }, fini() { vivant = false; },
      glisser(dx) { if (fixe) return; auto = false; vx = dx; cible = borne(cible - dx / Math.min(W, 900) * .9, 0, 1); animer(); }, lacher() { cible = borne(cible - vx * 5 / Math.min(W, 900), 0, 1); vx = 0; animer(); }, fleche(a) { if (fixe) return; auto = false; cible = borne(cible + a * .08, 0, 1); animer(); },
      pas(dt) { if (fixe) return false; if (auto) { cible = Math.min(1, cible + dt / 9); if (cible === 1) auto = false; } p += (cible - p) * (reduit ? 1 : 1 - Math.exp(-dt * 9)); if (Math.abs(cible - p) < .0008) p = cible; poser(); return auto || p !== cible; } };
  }
  // Votre siège : cabine 3D, dessinée seulement quand le regard bouge
  function vue3D(d) {
    const racine = el('div', 'v-vue'), c = el('canvas'), places = el('div', 'v-places'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Vue à 360 degrés depuis un siège du car'); racine.append(c, places); let s = null;
    return { racine, taille() { s?.taille(scene.clientWidth, scene.clientHeight); },
      async charger(accord) { if (leger && !accord && !window.ElitisScene) { const e = new Error('accord'); throw e; } const m = await charger(FICHIERS.scene, 'ElitisScene'); s = await m.creerSiege(c, { reduit });
        s.places.forEach((nom, i) => { const b = el('button', '', nom); b.type = 'button'; b.setAttribute('aria-pressed', i === 0); b.addEventListener('click', () => { s.asseoir(i); [...places.children].forEach((o, k) => o.setAttribute('aria-pressed', k === i)); animer(); }); places.append(b); });
        s.reperes.forEach(r => { const b = el('button', 'v-point'); b.type = 'button'; b.append(el('i'), el('span', '', r.nom)); b.addEventListener('click', () => dire(r.nom, r.texte)); racine.append(b); r.placer = (x, y, ok) => { b.hidden = !ok; if (ok) b.style.transform = `translate(${x}px,${y}px)`; }; }); },
      fini() { s?.fermer(); }, glisser(dx, dy) { s?.tourner(-dx, -dy); animer(); }, lacher() {}, fleche(a, b) { s?.tourner(a * 90, b * 60); animer(); }, pas: dt => s?.pas(dt) };
  }

  async function ouvrir(l, i, { depuis, accord } = {}) {
    const moi = ++ticket, d = VISITES[l][i], ancienne = vue; if (l !== lieu || !etapes.childElementCount) { lieu = l; etapes.replaceChildren(...VISITES[l].map((e, k) => { const b = el('button'); b.type = 'button'; b.append(el('b', '', k + 1), el('span', '', e.nom)); b.addEventListener('click', () => ouvrir(lieu, k)); return b; })); }
    n = i; onglets.forEach(o => o.setAttribute('aria-pressed', o.dataset.visite === l)); [...etapes.children].forEach((b, k) => { k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    $('#v-prec').disabled = i === 0; $('#v-suiv').disabled = i === VISITES[l].length - 1; coque.classList.toggle('en-tour', d.type === 'tour'); dire(d.titre, d.texte);
    const v = d.type === 'photo' ? vuePhoto(d) : d.type === '3d' ? vue3D(d) : vueTour(d, d.type === 'cadre'), minuteur = setTimeout(() => { if (moi === ticket) attendre('Chargement de la vue…'); }, 350);
    try { await v.charger(accord); } catch (e) { clearTimeout(minuteur); v.fini?.(); if (moi !== ticket) return; ancienne?.fini?.(); ancienne?.racine.remove(); vue = null;
      if (e.message === 'accord') attendre('Cette vue 3D pèse environ 0,3 Mo.', 'Charger la vue 3D', () => ouvrir(l, i, { accord: true })); else if (e.message === 'réseau') attendre('La connexion a coupé pendant le chargement.', 'Réessayer', () => ouvrir(l, i, { accord })); else attendre('Votre appareil ne peut pas afficher cette vue 3D.', 'Voir la suite', () => ouvrir(l, Math.min(i + 1, VISITES[l].length - 1))); return; }
    clearTimeout(minuteur); if (moi !== ticket) { v.fini?.(); return; } attendre('');
    if (ancienne && depuis && !reduit) { ancienne.racine.style.transformOrigin = depuis; ancienne.racine.classList.add('v-entre'); } else ancienne?.racine.classList.add('v-sort');
    if (ancienne) { ancienne.fini?.(); ancienne.racine.inert = true; setTimeout(() => ancienne.racine.remove(), reduit ? 0 : 620); }
    $('.v-affiche')?.remove(); scene.prepend(v.racine); vue = v; v.taille(); animer(); poidsSuivant(l, i);
  }
  // La vue suivante se prépare pendant que l'on regarde celle-ci
  const poidsSuivant = (l, i) => { const s = VISITES[l][i + 1]; if (s?.img && !leger) setTimeout(() => { new Image().src = `img/${s.img}.webp`; }, 900); };
  const avancer = p => { const [l, i] = Array.isArray(p.vers) ? p.vers : [lieu, p.vers], b = document.activeElement, s = scene.getBoundingClientRect(), r = b?.classList.contains('v-point') ? b.getBoundingClientRect() : s; ouvrir(l, i, { depuis: `${r.left + r.width / 2 - s.left}px ${r.top + r.height / 2 - s.top}px` }).then(() => scene.focus({ preventScroll: true })); };

  onglets.forEach(o => o.addEventListener('click', () => ouvrir(o.dataset.visite, 0)));
  $('#v-prec').addEventListener('click', () => ouvrir(lieu, n - 1)); $('#v-suiv').addEventListener('click', () => ouvrir(lieu, n + 1));
  document.querySelectorAll('[data-vers-visite]').forEach(a => a.addEventListener('click', () => ouvrir(a.dataset.versVisite, 0)));
  let prise = null; scene.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button:not(.v-point)')) return; prise = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  addEventListener('pointermove', e => { if (!prise || e.pointerId !== prise.id) return; const dx = e.clientX - prise.x, dy = e.clientY - prise.y; if (!prise.ok && Math.abs(dx) + Math.abs(dy) < 5) return; if (!prise.ok) { prise.ok = true; scene.setPointerCapture?.(e.pointerId); coque.classList.add('touche', 'tient'); } prise.x = e.clientX; prise.y = e.clientY; vue?.glisser(dx, dy); }, { passive: true });
  const lacher = e => { if (!prise || e.pointerId !== prise.id) return; if (prise.ok) vue?.lacher(); prise = null; coque.classList.remove('tient'); }; addEventListener('pointerup', lacher); addEventListener('pointercancel', lacher);
  scene.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!m || e.target !== scene) return; e.preventDefault(); coque.classList.add('touche'); vue?.fleche(...m); });
  const plein = $('#v-plein'); plein.hidden = !document.fullscreenEnabled; plein.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : coque.requestFullscreen().catch(() => {}));
  document.addEventListener('fullscreenchange', () => { plein.textContent = document.fullscreenElement ? 'Quitter le plein écran' : 'Plein écran'; });
  new ResizeObserver(() => { vue?.taille(); animer(); }).observe(scene);
  // Rien ne se charge tant que la visite n'approche pas de l'écran
  new IntersectionObserver(([e]) => { vu = e.isIntersecting; if (vu) { if (!ticket) ouvrir('car', 0); animer(); } }, { rootMargin: '250px 0px' }).observe(scene);
  document.addEventListener('visibilitychange', animer);
}
