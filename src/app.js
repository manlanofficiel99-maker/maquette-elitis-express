import { insister, leger, memoriser, raison } from './reseau.js';
import { FICHIERS } from './fichiers.js';
import { creerVisite } from './visite.js';
import { creerPromenade, promenadePossible } from './promenade.js';
import { creerGalerie } from './galerie.js';
import { creerReservation } from './reservation.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const racine = document.documentElement; racine.classList.add('js'); racine.classList.toggle('leger', leger);
const reduit = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- Voyage piloté par le défilement ----------
const voyage = $('.voyage'), chapitres = $$('.chapitre').map(e => ({ e, de: +e.dataset.de, a: +e.dataset.a }));
const km = $('#km'), avance = $('#avance'), mobile = $('#mobile'), entete = $('#entete'), flottant = $('#flottant'), DISTANCE = 356;
const figures = $$('.service figure'); let scene = null, force = null, accueilPret = null;
const ecran = $('.ecran'), vus = new Map(); let hauteur = innerHeight, places = {}, largeur = innerWidth, repere = null; const sections = $$('main > section');
const mesurer = () => { const y = scrollY, lire = e => { const r = e.getBoundingClientRect(); return [r.top + y, r.bottom + y]; }; hauteur = ecran.clientHeight || innerHeight; places = { voyage: lire(voyage), resa: lire($('#reservation')), contact: lire($('#contact')), visite: lire($($('#visite').classList.contains('vp') ? '#visite' : '#v-coque')), galerie: lire($('#galerie')), figures: figures.map(lire), sections: sections.map(lire) }; defiler(); };
// Téléphone tourné : on retrouve l'endroit exact où l'on était
const part = ([a, b]) => Math.max(1, b - a - (b - a > hauteur * 1.5 ? hauteur : 0));
const tourner = () => { const r = repere; requestAnimationFrame(() => { largeur = innerWidth; mesurer(); if (r) { const s = places.sections[r.i]; scrollTo({ top: s[0] + r.k * part(s), behavior: 'instant' }); } }); };
const progression = () => { const [a, b] = places.voyage; return Math.min(1, Math.max(0, (scrollY - a) / (b - a - hauteur))); };
const basculer = (e, c, o) => { const k = vus.get(e) || {}; if (k[c] === o) return false; k[c] = o; vus.set(e, k); e.classList.toggle(c, o); return true; };
function defiler() {
  const p = force ?? progression();
  chapitres.forEach(c => { const l = p >= c.de && p <= c.a; if (basculer(c.e, 'la', l)) c.e.inert = !l && !leger; });
  const y = scrollY, h = innerHeight; if (innerWidth === largeur) { const i = places.sections.findLastIndex(s => s[0] <= y + 1); if (i >= 0) repere = { i, k: (y - places.sections[i][0]) / part(places.sections[i]) }; } const bas = places.voyage[1] - y; scene?.aller(p); basculer(racine, 'parti', p > .015);
  if (bas > 0) { const k = String(Math.round(p * DISTANCE)); if (km.textContent !== k) km.textContent = k; avance.style.transform = `scaleX(${p})`; mobile.style.transform = `translateX(${p * 100}%)`; }
  basculer(entete, 'plein', bas < 80);
  const dans = ([a, b], t, u) => a - y < t && b - y > u; basculer(flottant, 'la', bas < h * .3 && !dans(places.resa, h, 0) && places.contact[0] - y > h && !dans(places.visite, h * .8, h * .4) && !dans(places.galerie, h * .3, h * .6));
  if (!reduit && bas < h) figures.forEach((g, i) => { const r = places.figures[i]; if (dans(r, h, 0)) g.firstElementChild.style.setProperty('--par', -14 * ((r[1] - y) / (hauteur + r[1] - r[0])) + '%'); });
}
addEventListener('scroll', defiler, { passive: true }); addEventListener('resize', () => innerWidth !== largeur ? tourner() : mesurer()); new ResizeObserver(mesurer).observe(document.body); mesurer();
// Une photo ne sert que si la 3D ne vient pas : version légère ou appareil sans 3D
const photoDepart = () => { const i = $('#secours'); i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.hidden = false; }; if (leger) photoDepart();
// La 3D n'arrive qu'une fois la page affichée et utilisable ; en mode léger, elle ne se charge pas
const pageAffichee = new Promise(ok => { const fin = () => (window.requestIdleCallback || setTimeout)(ok, { timeout: 1500 }); document.readyState === 'complete' ? fin() : addEventListener('load', fin, { once: true }); });
// Son fichier, lui, se télécharge dès que la page est dessinée
const dessinee = new Promise(ok => requestAnimationFrame(() => setTimeout(ok)));
const prepa = $('#prepa'), reveiller = t => { $('#activer3d').textContent = t; $('#activer3d').hidden = false; }; if (!leger) setTimeout(() => { prepa.hidden = racine.matches('.pret,.sans3d'); }, 1500);
if (!leger) dessinee.then(() => insister(FICHIERS.scene, 'ElitisScene')).then(m => m.creerScene($('#scene'), { reduit, surPerte: o => { racine.classList.toggle('sans3d', o); racine.classList.toggle('pret', !o); if (o) photoDepart(); else $('#secours').hidden = true; } })).then(s => {
  scene = s; s.aller(force ?? progression()); racine.classList.add('pret'); prepa.hidden = true;
  let visible = true; const maj = () => s.activer(visible && !document.hidden);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; maj(); }).observe(voyage); document.addEventListener('visibilitychange', maj);
  s.complet.then(() => { window.__elitis = { figer(p) { force = p; defiler(); s.figer(p); } }; }, e => console.warn('Intérieur 3D indisponible.', e.message)).then(() => accueilPret?.());
}).catch(e => { console.warn('3D indisponible, photo affichée à la place.', e.message); racine.classList.add('sans3d'); prepa.hidden = true; photoDepart(); reveiller('La 3D n’a pas pu s’afficher. Réessayer'); accueilPret?.(); });

const changer = m => { memoriser(m); scrollTo(0, 0); location.reload(); };
$('#mode').textContent = leger ? 'Activer la version 3D' : 'Passer en version légère'; $('#mode').addEventListener('click', () => changer(leger ? 'complet' : 'leger')); if (leger) reveiller(`Voir le car en 3D (0,3 Mo)`); $('#pourquoi').textContent = leger ? `Version légère : ${raison}.` : ''; $('#activer3d').addEventListener('click', () => changer('complet'));

// ---------- Hors ligne ----------
const horsLigne = () => { $('#reseau').hidden = navigator.onLine; }; addEventListener('online', horsLigne); addEventListener('offline', horsLigne); horsLigne();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) pageAffichee.then(() => navigator.serviceWorker.register('sw.js')).then(() => navigator.serviceWorker.ready).then(r => { if (!leger) setTimeout(() => r.active?.postMessage('pdf'), 4000); }).catch(() => {});
// La visite suit le défilement ; sans 3D, sur connexion faible ou en mouvements réduits, elle se fait au toucher
if (promenadePossible({ reduit, leger })) creerPromenade({ depart: new Promise(ok => { accueilPret = () => setTimeout(ok, 60); }), secours: () => creerVisite({ reduit }) }); else creerVisite({ reduit });

// ---------- Menu ----------
const burger = $('.burger'), menu = $('#menu');
const ouvrir = o => { entete.classList.toggle('ouvert', o); burger.setAttribute('aria-expanded', o); $('.burger-mot').textContent = o ? 'Fermer' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; if (o) setTimeout(() => menu.querySelector('a').focus({ preventScroll: true }), 80); };
burger.addEventListener('click', () => ouvrir(!entete.classList.contains('ouvert')));
addEventListener('keydown', e => { if (e.key === 'Escape' && entete.classList.contains('ouvert')) { ouvrir(false); burger.focus(); } });
menu.addEventListener('click', e => { if (e.target.closest('a')) ouvrir(false); }); matchMedia('(min-width:1001px)').addEventListener('change', () => ouvrir(false));
const liens = $$('nav a:not(.btn)');
{ const o = new IntersectionObserver(es => es.forEach(e => { const l = liens.find(a => a.hash === '#' + e.target.id); if (l) e.isIntersecting ? l.setAttribute('aria-current', 'location') : l.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' }); ['visite', 'horaires', 'services', 'gares', 'galerie', 'contact'].forEach(i => o.observe(document.getElementById(i))); }
const entrees = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('vu'); entrees.unobserve(e.target); }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-entre]').forEach(e => entrees.observe(e));

// ---------- Horaires (affiche officielle : 18h30 le vendredi et le dimanche seulement) ----------
const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], HEURES = ['7h30', '10h30', '14h30', '18h30'];
const departs = j => HEURES.filter((h, i) => i < 3 || j === 5 || j === 0), minutes = h => { const [a, b] = h.split('h'); return a * 60 + +b; };
// Le Burkina Faso vit à l'heure UTC : on lit donc toujours l'heure de Ouaga, où que soit le visiteur
const maintenant = () => new Date(), iso = d => d.toISOString().slice(0, 10), plus = (d, n) => new Date(+d + n * 864e5), jourDe = s => new Date(s + 'T00:00Z').getUTCDay(), minUTC = d => d.getUTCHours() * 60 + d.getUTCMinutes();
const libres = (s, delai = 0) => { const n = maintenant(); return s < iso(n) ? [] : departs(jourDe(s)).filter(h => s !== iso(n) || minutes(h) > minUTC(n) + delai); };
const lisible = s => new Date(s + 'T00:00Z').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' });
const suivant = (delai = 0) => { for (let i = 0; i < 8; i++) { const s = iso(plus(maintenant(), i)), l = libres(s, delai); if (l.length) return { s, h: l[0], i }; } };
function afficherProchain() { const { s, h, i } = suivant(), m = i * 1440 + minutes(h) - minUTC(maintenant()), a = $('#prochain'); a.replaceChildren('Prochain départ, dans les deux sens'); const f = document.createElement('strong'); f.textContent = `${i === 0 ? 'Aujourd’hui' : i === 1 ? 'Demain' : lisible(s)} à ${h}`; a.append(f, m < 60 ? `dans ${m} min` : `dans ${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`); }
afficherProchain(); setInterval(afficherProchain, 30000);
const resa = creerReservation({ reduit, HEURES, departs, jourDe, libres, suivant, iso, plus, minutes, maintenant, lisible });
[1, 2, 3, 4, 5, 6, 0].forEach(j => {
  const tr = document.createElement('tr'), th = document.createElement('th'); th.scope = 'row'; if (j === maintenant().getUTCDay()) tr.className = 'auj';
  [['long', JOURS[j]], ['court', JOURS[j].slice(0, 3)]].forEach(([c, t]) => { const s = document.createElement('span'); s.className = c; s.textContent = t; th.append(s); }); tr.append(th);
  HEURES.forEach(h => { const td = document.createElement('td'); if (departs(j).includes(h)) { const b = document.createElement('button'); b.type = 'button'; b.className = 'dep'; b.setAttribute('aria-label', `Réserver le départ du ${JOURS[j].toLowerCase()} à ${h}`); b.append(document.createElement('i')); b.addEventListener('click', () => { for (let i = 0; i < 8; i++) { const s = iso(plus(maintenant(), i)); if (jourDe(s) === j && resa.ouverts(s).includes(h)) { resa.choisir(s, h); break; } } }); td.append(b); } else { const s = document.createElement('span'); s.className = 'vide'; s.textContent = ''; s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Pas de départ'); td.append(s); } tr.append(td); });
  $('#grille').append(tr);
});

creerGalerie({ reduit, leger });
