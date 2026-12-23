import { charger } from './reseau.js';
import { FICHIERS } from './fichiers.js';
import { MAQUETTE, INFOS, COLONNES, BAGAGES, APPEL, GARES } from './modele.js';
const $ = s => document.querySelector(s), el = (n, c, t) => { const e = document.createElement(n); if (c) e.className = c; if (t != null) e.textContent = t; return e; };
const NUM = '22670210521', TARIF = { simple: [9000, 6000], retour: [18000, 12000] }, fr = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const DELAI = 120; // le billet papier l'indique : une réservation s'annule 2 h avant le départ
export function creerReservation({ reduit, HEURES, departs, jourDe, libres, suivant, iso, plus, minutes, maintenant, lisible }) {
  const form = $('#formulaire'), F = form.elements, val = n => $(`#formulaire input[name="${n}"]:checked`)?.value || '';
  const ouverts = s => libres(s, DELAI), jj = s => s.split('-').reverse().join('/');
  for (let i = 1; i <= 5; i++) F.adultes.add(new Option(i, i)); for (let i = 0; i <= 3; i++) F.enfants.add(new Option(i, i));
  const alea = crypto.getRandomValues(new Uint8Array(4)), ref = 'D' + iso(maintenant()).slice(2).replace(/-/g, '') + '-' + [...alea].map(a => '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[a % 32]).join('');

  // Partie basse du billet, identique au papier
  Object.entries(COLONNES).forEach(([k, [titre, lignes]]) => { const d = el('div', 'c-' + k); d.append(el('h4', '', titre)); lignes.forEach(l => d.append(el('p', '', l))); $('#t-bas').append(d); });
  INFOS.forEach(i => $('#t-infos').append(el('p', '', i))); $('#t-bagages').textContent = BAGAGES; $('#t-appel').textContent = APPEL; $('#t-emis').textContent = jj(iso(maintenant())); $('#t-ref').textContent = ref; GARES.forEach(g => $('#t-gares').append(el('p', '', g)));

  function heures(champ, zone, nom, voulu) {
    const s = F[champ].value, z = document.getElementById(zone), avant = voulu || z.querySelector('input:checked')?.value, ok = s ? ouverts(s) : []; z.replaceChildren();
    (s ? departs(jourDe(s)) : HEURES.slice(0, 3)).forEach(h => { const l = el('label'), i = el('input'); i.type = 'radio'; i.name = nom; i.value = h; i.disabled = !ok.includes(h); i.checked = !i.disabled && h === (ok.includes(avant) ? avant : ok[0]); l.append(i, el('span', '', h)); z.append(l); });
  }
  let vu = 0;
  const autres = () => [...$('#autres').querySelectorAll('input')];
  function passagers() { // un billet étant nominatif, chaque voyageur a son nom
    const a = +F.adultes.value, n = a + +F.enfants.value, avant = autres().map(i => i.value), z = $('#autres'); if (autres().length === n - 1 && z.dataset.a === String(a)) return;
    z.dataset.a = a; z.replaceChildren(); z.hidden = n < 2;
    for (let i = 1; i < n; i++) { const c = el('div', 'champ'), l = el('label', '', `Nom du passager ${i + 1}, ${i < a ? 'adulte' : 'enfant'} (obligatoire)`), e = el('input'), p = el('p', 'erreur'); e.id = 'nom' + (i + 1); l.htmlFor = e.id; e.type = 'text'; e.maxLength = 80; e.required = true; e.autocomplete = 'off'; e.value = avant[i - 1] || ''; p.id = 'e-' + e.id; e.setAttribute('aria-describedby', p.id); e.addEventListener('focus', () => { vu = i; dessiner(); }); c.append(l, e, p); z.append(c); }
  }
  function donnees() {
    const type = val('type'), ob = val('sens') === 'OB', r = type === 'retour', a = +F.adultes.value, noms = [F.nom, ...autres()].map(i => i.value.trim());
    const billets = noms.map((nom, i) => ({ nom, tarif: i < a ? 'ADULTE' : 'ENFANT', prix: fr(TARIF[type][i < a ? 0 : 1]) }));
    return { ref, r, type: r ? 'Aller-Retour' : 'Aller Simple', code: ob ? 'OUA/BOB' : 'BOB/OUA', gare: ob ? 'OUAGA/ZAD' : 'BOBO/SECTEUR 5', villes: ob ? 'Ouaga → Bobo' : 'Bobo → Ouaga', date: jj(F.date.value), heure: val('heure').toUpperCase(), retour: r && F.dateR.value ? `${jj(F.dateR.value)} à ${val('heureR').toUpperCase()}` : '', tel: F.tel.value.trim(), emis: jj(iso(maintenant())), billets, total: fr(billets.reduce((s, b) => s + +b.prix.replace(/ /g, ''), 0)) };
  }
  function dessiner() {
    const d = donnees(), n = d.billets.length; vu = Math.min(vu, n - 1); const b = d.billets[vu];
    $('#blocRetour').hidden = !d.r; F.dateR.required = d.r;
    const pose = { nom: (b.nom || 'Nom du passager').toUpperCase(), tel: d.tel.replace(/[^\d+]/g, '') || '00000000', code: d.code, gare: d.gare, date: d.date || '–', heure: d.heure || 'aucun départ', retour: d.retour, tarif: b.tarif, type: d.type, prix: b.prix };
    for (const k in pose) $('#t-' + k).textContent = pose[k]; $('#t-ligneR').hidden = !d.r; $('#t-ident').classList.toggle('vide-id', !b.nom);
    $('#t-page').textContent = `Passager ${vu + 1} sur ${n}`; $('#pages').hidden = n < 2; $('#t-prec').disabled = vu === 0; $('#t-suiv').disabled = vu === n - 1; $('#t-total').textContent = d.total; $('#t-nb').textContent = n > 1 ? `${n} billets` : '1 billet'; return d;
  }
  let anim; const secouer = () => { if (reduit) return; const b = $('#billet'); b.classList.remove('maj'); void b.offsetWidth; b.classList.add('maj'); clearTimeout(anim); anim = setTimeout(() => b.classList.remove('maj'), 750); };
  $('#t-prec').addEventListener('click', () => { vu--; dessiner(); secouer(); }); $('#t-suiv').addEventListener('click', () => { vu++; dessiner(); secouer(); }); F.nom.addEventListener('focus', () => { vu = 0; dessiner(); });

  const n0 = suivant(DELAI); F.date.min = F.dateR.min = iso(maintenant()); F.date.value = n0.s; F.dateR.value = iso(plus(new Date(n0.s + 'T00:00Z'), 2));
  heures('date', 'heures', 'heure', n0.h); heures('dateR', 'heuresR', 'heureR'); passagers(); dessiner();

  // Le module PDF n'est téléchargé que si le visiteur commence à remplir
  const chargerPDF = () => charger(FICHIERS.pdf, 'ElitisPDF');
  form.addEventListener('focusin', () => chargerPDF().catch(() => {}), { once: true });

  const nomOk = v => v.length >= 3 ? '' : 'Indiquez le nom et le prénom.', regle = c => c.id === 'tel' ? (v => v.replace(/\D/g, '').length >= 8 ? '' : 'Indiquez un numéro à 8 chiffres, par exemple 70 00 00 00.') : nomOk;
  const verifier = c => { const m = regle(c)(c.value.trim()); $('#e-' + c.id).textContent = m; m ? c.setAttribute('aria-invalid', 'true') : c.removeAttribute('aria-invalid'); return !m; };
  let pret = null; const oublier = () => { pret = null; $('#suite').hidden = true; $('#etat').textContent = ''; };
  form.addEventListener('input', e => {
    oublier(); const c = e.target;
    if (c.name === 'date') { heures('date', 'heures', 'heure'); F.dateR.min = F.date.value; if (F.dateR.value < F.date.value) { F.dateR.value = F.date.value; heures('dateR', 'heuresR', 'heureR'); } }
    if (c.name === 'dateR') heures('dateR', 'heuresR', 'heureR'); if (c.name === 'adultes' || c.name === 'enfants') passagers();
    if (/^(nom|tel)/.test(c.id)) { if (c.getAttribute('aria-invalid')) verifier(c); } else secouer(); dessiner();
  });
  const texte = d => ['Bonjour Elitis Express, voici ma demande de réservation.', `Réf. ${d.ref}`, `${d.type} ${d.villes}`, `Départ : ${d.date} à ${d.heure}`, d.r && `Retour : ${d.retour}`, ...d.billets.map((b, i) => `${i + 1}. ${b.nom} (${b.tarif.toLowerCase()}, ${b.prix} F)`), `Téléphone : ${d.tel}`, `Total : ${d.total} F CFA`, MAQUETTE && `(${MAQUETTE})`].filter(Boolean).join('\n');
  const discussion = d => `https://wa.me/${NUM}?text=${encodeURIComponent(texte(d) + '\n\nJe joins le PDF du billet à cette discussion.')}`;
  const telecharger = () => { const u = URL.createObjectURL(pret.fichier), a = el('a'); a.href = u; a.download = pret.fichier.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
  const partageable = f => matchMedia('(pointer:coarse)').matches && !!navigator.canShare?.({ files: [f] });
  const partager = async () => { try { await navigator.share({ files: [pret.fichier], text: texte(pret.d) }); $('#etat').textContent = 'Billet transmis à l’application choisie. Le guichet le vérifie et vous renvoie le billet confirmé.'; } catch (e) { $('#etat').textContent = e.name === 'AbortError' ? 'Envoi annulé. Votre billet reste prêt.' : 'Le partage n’a pas abouti. Téléchargez le PDF, puis joignez-le dans WhatsApp.'; } };
  $('#s-pdf').addEventListener('click', telecharger); $('#s-partage').addEventListener('click', () => pret && partager());
  form.addEventListener('submit', async e => {
    e.preventDefault(); const etat = $('#etat'), faux = [F.nom, F.tel, ...autres()].filter(c => !verifier(c)); if (faux.length) { faux[0].focus(); return; }
    heures('date', 'heures', 'heure'); heures('dateR', 'heuresR', 'heureR'); const d = dessiner();
    if (!d.heure || (d.r && !val('heureR'))) { etat.textContent = 'Aucun départ n’est ouvert à la réservation à cette date. Choisissez un autre jour.'; return; }
    if (d.r && (F.dateR.value < F.date.value || (F.dateR.value === F.date.value && minutes(val('heureR')) <= minutes(val('heure'))))) { etat.textContent = 'Le retour doit être après l’aller. Changez la date ou l’heure de retour.'; return; }
    etat.textContent = 'Préparation de votre billet…'; $('#s-lien').href = discussion(d);
    try { pret = { d, fichier: await (await chargerPDF()).creer(d) }; } catch { pret = null; etat.textContent = 'Le PDF n’a pas pu être créé. Envoyez votre demande par message, avec le bouton ci-dessous.'; $('#suite').hidden = false; $('#s-pdf').hidden = $('#s-partage').hidden = $('#s-aide').hidden = true; return; }
    const p = partageable(pret.fichier); $('#suite').hidden = false; $('#s-pdf').hidden = false; $('#s-aide').hidden = false; $('#s-partage').hidden = !p; $('#billet').classList.add('parti');
    $('#s-aide').textContent = p ? 'Dans la liste, choisissez WhatsApp, puis Elitis Express (70 21 05 21). Vous n’avez pas ce contact ? Téléchargez le PDF, ouvrez la discussion et joignez-le.' : `Le fichier ${pret.fichier.name} est dans vos téléchargements. Dans la discussion WhatsApp, joignez-le avec le trombone, puis envoyez.`;
    if (p) { etat.textContent = 'Votre billet est prêt.'; await partager(); } else { telecharger(); window.open(discussion(d), '_blank', 'noopener,noreferrer'); etat.textContent = 'Votre billet PDF est téléchargé et WhatsApp s’ouvre.'; }
  });
  if (!reduit && matchMedia('(hover:hover)').matches) $('.reservation').addEventListener('pointermove', e => { const r = $('#billet').getBoundingClientRect(), s = $('#billet').style; s.setProperty('--ry', (e.clientX - r.left - r.width / 2) / innerWidth * 14 + 'deg'); s.setProperty('--rx', -(e.clientY - r.top - r.height / 2) / innerHeight * 10 + 'deg'); }, { passive: true });
  return { ouverts, choisir(s, h) { oublier(); F.date.value = s; F.dateR.min = s; if (F.dateR.value < s) { F.dateR.value = s; heures('dateR', 'heuresR', 'heureR'); } heures('date', 'heures', 'heure', h); dessiner(); $('#reservation').scrollIntoView(); F.nom.focus({ preventScroll: true }); } };
}
