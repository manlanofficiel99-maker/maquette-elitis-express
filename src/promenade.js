// Visite au défilement : gare puis car, sans clic. Les boutons mènent à une étape, glisser tourne le regard.
import { insister } from './reseau.js';
import { FICHIERS } from './fichiers.js';
const $ = s => document.querySelector(s), borne = (v, a, b) => Math.min(b, Math.max(a, v));
// long : durée de l'étape au défilement ; dits : [avancée, titre, texte]
const ETAPES = [
  { lieu: 'gare', nom: 'La façade', type: 'photo', img: 'gare-facade', long: 1.1, dits: [[0, 'La gare d’Ouagadougou', 'À la ZAD, derrière le SIAO. Faites défiler pour entrer.']] },
  { lieu: 'gare', nom: 'Le hall', type: 'photo', img: 'gare-quai', long: 1, dits: [[0, 'Le hall des cars', 'Les cars stationnent sous la halle : on embarque à l’abri du soleil et de la pluie.']] },
  { lieu: 'gare', nom: 'L’attente', type: 'photo', img: 'salle-attente', long: 1, dits: [[0, 'La salle d’attente', 'Présentez-vous 30 minutes avant le départ et patientez au frais.']] },
  { lieu: 'gare', nom: 'Le guichet', type: 'photo', img: 'guichet', long: .9, dits: [[0, 'Le guichet', 'Achetez votre billet, ou retirez celui que vous avez réservé sur ce site.']] },
  { lieu: 'gare', nom: 'Le départ', type: 'photo', img: 'depart', long: 1, dits: [[0, 'On embarque', 'Bagages en soute, billet en main : il ne reste qu’à monter.']] },
  { lieu: 'car', nom: 'Le tour', type: 'tour', long: 2.1, dits: [[0, 'Face avant', 'Le car sort de la gare, prêt à partir.'], [.32, 'La porte et le poste de conduite', 'Deux chauffeurs se relaient à chaque trajet.'], [.5, 'La gazelle Elitis', 'Vous la reconnaîtrez de loin sur la route.'], [.72, 'Les soutes', 'Deux bagages de 23 kg par billet voyagent ici.'], [.9, 'L’arrière du car', 'Le tour est fait. On monte ?']] },
  { lieu: 'car', nom: 'La porte', type: 'photo', img: 'hotesses', long: 1.1, dits: [[0, 'Bienvenue à bord', 'Une hôtesse vous accueille et vous accompagne pendant le trajet.']] },
  { lieu: 'car', nom: 'L’allée', type: 'photo', img: 'interieur', long: 1, dits: [[0, 'La cabine', 'Sièges larges, climatisation et un rideau à chaque fenêtre.']] },
  { lieu: 'car', nom: 'Votre place', type: 'cabine', de: 0, a: .6, long: 2.2, dits: [[0, 'Avancez dans l’allée', 'Cabine reconstituée en 3D d’après les photos d’Elitis.'], [.4, 'Votre hôtesse', 'Elle vous accueille et sert le repas à votre place.'], [.72, 'Côté hublot', 'Installez-vous et regardez la savane passer.']] },
  { lieu: 'car', nom: 'La nuit', type: 'cabine', de: .6, a: 1, long: 1.8, dits: [[0, 'La nuit tombe', 'Quatre écrans, une lumière douce, une prise pour votre téléphone.'], [.62, 'Près du chauffeur', 'Deux chauffeurs se relaient, sans arrêt en cours de route. Bon voyage.']] }
];
const TOTAL = ETAPES.reduce((s, e) => { e.debut = s; return s + e.long; }, 0), PASSAGE = .3; // part d'étape où deux lieux se mêlent
export const promenadePossible = ({ reduit, leger }) => !reduit && !leger && innerHeight >= 480;
export function creerPromenade({ secours, depart }) {
  const section = $('#visite'), coque = $('#v-coque'), scene = $('#v-scene'), titre = $('#v-titre'), texte = $('#v-texte'), nav = $('#v-etapes'), jauge = $('#v-jauge'), trait = jauge.firstElementChild, attente = $('#v-attente'), onglets = [...document.querySelectorAll('[data-visite]')].reverse(), c = document.createElement('canvas');
  section.classList.add('vp'); onglets[0].parentElement.prepend(onglets[0]); section.style.setProperty('--long', TOTAL); $('.v-geste').textContent = 'Défilez pour avancer'; $('.v-affiche').remove(); $('#v-plein').hidden = true; c.className = 'v-toile'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Promenade dans la gare puis dans le car'); scene.prepend(c); scene.setAttribute('aria-label', 'Visite immersive. Faites défiler pour avancer ; glissez de côté ou utilisez les flèches gauche et droite pour regarder autour de vous.');
  const doigt = matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 700, VIF = doigt ? 14 : 6.5; // au doigt, l'image suit de près
  let parti = false, perdu = false, moteur = null, p = 0, vise = 0, vu = false, tourne = false, avant = 0, n = -1, dit = '', rx = 0, ry = 0, bx = 0, by = 0, sx = 0, sy = 0, tient = false, W = 0, H = 0, neuf = true, mort = false;
  // Hauteur fixe de la scène, et non celle de la fenêtre : elle change quand la barre d'adresse se replie
  const ecran = () => H || coque.clientHeight || innerHeight;
  let debut = 0, etendue = 1; const mesurer = () => { const r = section.getBoundingClientRect(); debut = r.top + scrollY; etendue = r.height; }; // mesuré quand la page change, pas à chaque image
  const visee = () => borne((scrollY - debut) / (etendue - ecran()), 0, 1) * TOTAL;
  const aller = (i, k = .32) => { const e = ETAPES[i], but = section.getBoundingClientRect().top + scrollY + (e.debut + e.long * (i ? k : 0)) / TOTAL * (section.offsetHeight - ecran()), loin = Math.abs(but - scrollY) > ecran() * 1.6; if (loin) neuf = true; scrollTo({ top: but, behavior: loin ? 'instant' : 'smooth' }); if (loin) { coque.classList.remove('v-flash'); void coque.offsetWidth; coque.classList.add('v-flash'); } };
  const boutons = ETAPES.map((e, i) => { const b = document.createElement('button'), s = document.createElement('span'), m = document.createElement('b'); b.type = 'button'; m.textContent = ETAPES.slice(0, i).filter(o => o.lieu === e.lieu).length + 1; s.textContent = e.nom; b.append(m, s); b.addEventListener('click', () => aller(i)); return b; });
  let lieu = ''; function legender(i, q) {
    const e = ETAPES[i]; if (e.lieu !== lieu) { lieu = e.lieu; nav.replaceChildren(...boutons.filter((b, k) => ETAPES[k].lieu === lieu)); onglets.forEach(o => o.setAttribute('aria-pressed', o.dataset.visite === lieu)); }
    if (i !== n) { n = i; boutons.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); $('#v-prec').disabled = i === 0; $('#v-suiv').disabled = i === ETAPES.length - 1; }
    const d = e.dits.findLast(o => q >= o[0] - .001) || e.dits[0]; if (d[1] !== dit) { dit = d[1]; titre.textContent = d[1]; texte.textContent = d[2]; titre.parentElement.classList.remove('v-dit'); void titre.offsetWidth; titre.parentElement.classList.add('v-dit'); }
  }
  function image(dt) {
    const i = Math.max(0, ETAPES.findLastIndex(e => p >= e.debut)); const e = ETAPES[i], q = (p - e.debut) / e.long, s = ETAPES[i + 1], loc = (o, x) => o.type === 'cabine' ? o.a * x + o.de * (1 - x) : x;
    // Le passage est à cheval sur les deux étapes ; dans la cabine, rien ne coupe
    const lie = (a, b) => a && b && !(a.type === 'cabine' && b.type === 'cabine'), m = PASSAGE; let A = e, qa = q, B = null, qb = 0, k = 0;
    if (lie(e, s) && (e.debut + e.long - p) < m) { B = s; qb = (p - s.debut) / s.long; k = .5 - (e.debut + e.long - p) / m / 2; } else { const a = ETAPES[i - 1]; if (lie(a, e) && p - e.debut < m) { A = a; qa = (p - a.debut) / a.long; B = e; qb = q; k = .5 + (p - e.debut) / m / 2; } }
    legender(k > .5 && B === s ? i + 1 : i, q); trait.style.transform = `scaleX(${p / TOTAL})`; if ((p > .12) !== parti) { parti = p > .12; coque.classList.toggle('v-parti', parti); }
    if (!moteur || perdu) return; const montre = moteur.dessiner(A, loc(A, qa), B, B ? loc(B, qb) : 0, k, dt, [sx, sy]); attente.hidden = montre || false; if (!montre && !attente.firstChild) attente.textContent = 'Chargement de la vue…';
    return e.type === 'cabine' || B?.type === 'cabine' || !montre;
  }
  function boucle(t) {
    if (!vu || document.hidden || mort) { tourne = false; return; } const ecart = Math.max(0, t - avant), dt = Math.min(.05, ecart / 1000 || .016); avant = t;
    if (neuf) { vise = visee(); p = vise; neuf = false; } p += (vise - p) * (1 - Math.exp(-Math.min(.12, ecart / 1000 || .016) * VIF)); if (Math.abs(vise - p) < .0004) p = vise;
    if (!tient) { const f = Math.exp(-dt * (Math.abs(vise - p) > .01 ? 3.5 : .25)); bx *= f; by *= f; } const u = 1 - Math.exp(-dt * (doigt ? 14 : 7)); sx += (bx + rx - sx) * u; sy += (by + ry - sy) * u;
    // On réduit la finesse avant de dessiner, jamais après : l'image ne s'efface pas
    moteur?.cadence(ecart); const vit = image(dt);
    if (vit || p !== vise || Math.abs(bx + rx - sx) + Math.abs(by + ry - sy) > .0006 || tient) requestAnimationFrame(boucle); else tourne = false;
  }
  const lancer = () => { if (!tourne && vu && !mort) { tourne = true; avant = performance.now(); requestAnimationFrame(boucle); } };
  const taille = () => { const w = scene.clientWidth, h = scene.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; mesurer(); moteur?.taille(w, h); if (vu) { vise = visee(); image(0); } lancer(); };
  addEventListener('scroll', () => { if (!vu) return; vise = visee(); lancer(); }, { passive: true }); new ResizeObserver(taille).observe(scene); mesurer(); new ResizeObserver(() => { mesurer(); if (vu) { vise = visee(); lancer(); } }).observe(document.body);
  new IntersectionObserver(([e]) => { vu = e.isIntersecting; if (vu) { mesurer(); neuf = true; lancer(); } }, { rootMargin: '30% 0px' }).observe(section); document.addEventListener('visibilitychange', lancer);
  // Regarder autour de soi : le regard revient quand on repart
  let prise = null; scene.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button')) return; prise = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  addEventListener('pointermove', e => { if (!prise) { if (vu && e.pointerType === 'mouse') { rx = (e.clientX / innerWidth - .5) * .1; ry = (e.clientY / innerHeight - .5) * .07; lancer(); } return; } if (e.pointerId !== prise.id) return; const dx = e.clientX - prise.x, dy = e.clientY - prise.y; if (!tient && Math.abs(dx) + Math.abs(dy) < 6) return; if (!tient) { tient = true; try { scene.setPointerCapture(e.pointerId); } catch { /* doigt déjà levé */ } coque.classList.add('tient'); } prise.x = e.clientX; prise.y = e.clientY; bx = borne(bx - dx / Math.min(W, 1000) * 1.1, -1.2, 1.2); by = borne(by - dy / H * .8, -.6, .6); lancer(); }, { passive: true });
  const lacher = e => { if (!prise || e.pointerId !== prise.id) return; prise = null; tient = false; coque.classList.remove('tient'); lancer(); }; addEventListener('pointerup', lacher); addEventListener('pointercancel', lacher);
  scene.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!k || e.target !== scene) return; e.preventDefault(); bx = borne(bx + k * .14, -1.2, 1.2); lancer(); });
  onglets.forEach(o => o.addEventListener('click', () => aller(ETAPES.findIndex(e => e.lieu === o.dataset.visite), .2))); $('#v-prec').addEventListener('click', () => aller(n - 1)); $('#v-suiv').addEventListener('click', () => aller(n + 1));
  document.querySelectorAll('[data-vers-visite]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); aller(ETAPES.findIndex(o => o.lieu === a.dataset.versVisite), .2); }));
  legender(0, 0);
  // Carte graphique retirée par le téléphone : on attend son retour, sinon la visite en photos prend le relais
  let secourir = null; c.addEventListener('webglcontextlost', () => { perdu = true; secourir = setTimeout(() => repli(new Error('carte graphique indisponible')), 6000); }); c.addEventListener('webglcontextrestored', () => { clearTimeout(secourir); perdu = false; neuf = true; lancer(); });
  const vivant = () => !mort; let pret = null, arrive; const approche = new Promise(ok => { arrive = ok; }); // les images de la suite ne se chargent que si le visiteur approche
  // Le moteur se prépare en avance, dès que la page est tranquille, ou tout de suite si le visiteur arrive
  const preparer = () => pret ??= insister(FICHIERS.scene, 'ElitisScene').then(m => m.creerPromenade(c, { souffler, redessiner: () => lancer() })).then(async m => { moteur = m; W = 0; taille(); await m.chauffer(); const suite = () => m.charger(vivant).then(ok => { neuf = !vu; lancer(); if (!ok) addEventListener('online', suite, { once: true }); }); await m.preparer(lancer).catch(() => {}); lancer(); await approche; suite(); }).catch(e => repli(e));
  const repli = e => { if (mort) return; console.warn('Visite 3D indisponible, visite en photos.', e.message); mort = true; section.classList.remove('vp'); section.removeAttribute('style'); trait.removeAttribute('style'); c.remove(); nav.replaceChildren(); $('.v-geste').textContent = 'Glissez pour regarder'; [...onglets, $('#v-prec'), $('#v-suiv')].forEach(b => b.replaceWith(b.cloneNode(true))); attente.replaceChildren(); attente.hidden = true; secours(); };
  // La préparation attend une pause du visiteur, pour ne pas saccader le voyage d'accueil
  let bouge = 0, pres = false, proche = false; // proche : on prépare par petites tranches ; pres : le visiteur est là, on finit vite
  addEventListener('scroll', () => { bouge = performance.now(); }, { passive: true }); const souffler = pause => new Promise(ok => { const voir = () => pres && !pause ? setTimeout(ok) : proche && !pause || performance.now() - bouge > 350 ? (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: proche ? 140 : 80 }) : setTimeout(ok, 30)) : setTimeout(voir, 120); voir(); }), calme = () => pret || (performance.now() - bouge > 700 ? preparer() : setTimeout(calme, 300));
  depart.then(calme); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); proche = true; arrive(); preparer(); } }, { rootMargin: '150% 0px' }).observe(section); new IntersectionObserver(([e]) => { pres = e.isIntersecting; }, { rootMargin: '10% 0px' }).observe(section);
  window.__visite = { ETAPES, TOTAL, aller, etat: () => ({ p, n, pret: !!moteur, sx }) };
}
