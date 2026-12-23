import { PDFDocument, StandardFonts, rgb, TextAlignment } from 'pdf-lib';
import logoSrc from './logo.png';
import { MAQUETTE, INFOS, COLONNES, BAGAGES, APPEL } from './modele.js';
// Une page A5 paysage par passager. Les cases encadrées sont de vrais champs que le guichet remplit avant d'imprimer.
const W = 595.28, H = 419.53, NOIR = rgb(.1, .08, .07), GRIS = rgb(.35, .33, .32), BLANC = rgb(1, 1, 1);
const EXTRA = new Set([...'€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'].map(c => c.charCodeAt(0)));
// Les polices standard du PDF ne connaissent que l'alphabet latin : on simplifie le reste au lieu d'échouer
const propre = s => [...String(s).replace(/[\u202f\u00a0]/g, ' ').replace(/→/g, '-').replace(/[ɛƐ]/g, m => m === 'ɛ' ? 'e' : 'E').replace(/[ɔƆ]/g, m => m === 'ɔ' ? 'o' : 'O').replace(/[ŋŊ]/g, 'n')].map(c => { const k = c.charCodeAt(0); if ((k >= 32 && k < 127) || (k > 160 && k < 256) || EXTRA.has(k)) return c; const b = c.normalize('NFD')[0]; return b.charCodeAt(0) < 127 && b.charCodeAt(0) > 31 ? b : ''; }).join('');
export async function creer(d) {
  const doc = await PDFDocument.create(), R = await doc.embedFont(StandardFonts.Helvetica), G = await doc.embedFont(StandardFonts.HelveticaBold);
  const logo = await doc.embedPng(logoSrc), form = doc.getForm();
  doc.setTitle(`Demande de réservation Elitis Express ${d.ref}`); doc.setLanguage('fr'); doc.setCreator('Site Elitis Express');
  d.billets.forEach((b, n) => {
    const p = doc.addPage([W, H]), Y = y => H - y;
    const t = (s, x, y, z = 9, f = R, c = NOIR) => p.drawText(propre(s), { x, y: Y(y), size: z, font: f, color: c });
    const couper = (s, z, l, f = R) => { const o = []; let r = ''; propre(s).split(' ').forEach(m => { const e = r ? r + ' ' + m : m; if (f.widthOfTextAtSize(e, z) > l && r) { o.push(r); r = m; } else r = e; }); return [...o, r]; };
    const bloc = (s, x, y, z, l, pas) => { couper(s, z, l).forEach(k => { t(k, x, y, z, R, GRIS); y += pas; }); return y; };
    const champ = (nom, x, y, w, h, val = '') => { const f = form.createTextField(`${nom}_${n + 1}`); f.setText(val); f.setAlignment(TextAlignment.Left); f.addToPage(p, { x, y: Y(y), width: w, height: h, font: G, backgroundColor: BLANC, borderColor: GRIS, borderWidth: .5, textColor: NOIR }); f.setFontSize(9); };
    t('INFORMATIONS', 28, 34, 10); let y = 47; INFOS.forEach(i => { y = bloc(i, 32, y, 6, 262, 7.4); });
    // Statut : en attente à l'envoi, que le guichet bascule après vérification
    const st = form.createDropdown(`statut_${n + 1}`); st.setOptions(['DEMANDE A VALIDER AU GUICHET', 'BILLET NON REMBOURSABLE']); st.select('DEMANDE A VALIDER AU GUICHET'); st.addToPage(p, { x: 300, y: Y(42), width: 172, height: 18, font: G, backgroundColor: BLANC, borderColor: NOIR, borderWidth: 1.1, textColor: NOIR }); st.setFontSize(8);
    p.drawImage(logo, { x: 484, y: Y(62), width: 90, height: 32 });
    p.drawRectangle({ x: 28, y: Y(103), width: 262, height: 22, borderColor: NOIR, borderWidth: 1.3 });
    let z = 11; const id = `${propre(b.nom).trim().toUpperCase()} ${d.tel.replace(/[^\d+]/g, '')}`; while (G.widthOfTextAtSize(id, z) > 250 && z > 5) z -= .25; p.drawText(id, { x: 34, y: Y(96), size: z, font: G, color: NOIR });
    t('Billet N° :', 306, 80); champ('billet', 354, 84, 100, 14); t(`Code Voyage : ${d.code}`, 306, 98);
    t('Convocation :  30 min', 28, 121); t('SIEGE', 208, 121); champ('siege', 242, 125, 48, 14); t(`Départ :  ${d.gare}`, 306, 116);
    t(`Date :  ${d.date}   à   ${d.heure}`, 28, 137, 9, G); if (d.retour) t(`Retour :  ${d.retour}`, 28, 152, 9, G);
    t('Validité :  1 Mois', 28, 170, 10); t(`Tarif :  ${b.tarif}`, 28, 186, 10); t('Code WIFI OUAGA :', 28, 204, 8); champ('wifi_ouaga', 108, 207, 50, 12);
    p.drawRectangle({ x: 200, y: Y(199), width: 62, height: 62, borderColor: GRIS, borderWidth: .7, borderDashArray: [3, 3] }); ['QR code', 'au guichet'].forEach((s, i) => t(s, 231 - R.widthOfTextAtSize(s, 7) / 2, 166 + i * 9, 7, R, GRIS));
    t(d.type, 306, 140); t(`${b.prix} F CFA`, 306, 164, 16, G); t('Code WIFI BOBO :', 306, 204, 8); champ('wifi_bobo', 382, 207, 50, 12);
    t(`Réf. demande : ${d.ref}`, 446, 98, 8); t(`Passager ${n + 1} / ${d.billets.length}`, 446, 116, 8);
    t(BAGAGES, W / 2 - R.widthOfTextAtSize(BAGAGES, 8.5) / 2, 226, 8.5);
    const col = ([titre, l], x, y0, larg, pt = 6.6, pas = 8.6) => { t(titre, x, y0, 10); let v = y0 + 13; l.forEach(s => { v = bloc(s, x, v, pt, larg, pas); }); };
    col(COLONNES.parking, 28, 248, 130); col(COLONNES.location, 28, 292, 130); col(COLONNES.gare, 172, 248, 130); col(COLONNES.bus, 306, 248, 124); col(COLONNES.resa, 446, 248, 124, 8, 11);
    p.drawLine({ start: { x: 0, y: Y(H / 2 + 23.5) }, end: { x: W, y: Y(H / 2 + 23.5) }, thickness: .6, color: GRIS, dashArray: [2, 4] });
    t(d.emis, 28, 402, 8); if (MAQUETTE) t(MAQUETTE, W / 2 - R.widthOfTextAtSize(propre(MAQUETTE), 6.5) / 2, 414, 6.5, R, GRIS); t(APPEL, 172, 402, 8); t('Guichetier(e) :', 446, 402, 8); champ('guichetier', 502, 405, 68, 13);
  });
  return new File([await doc.save()], `Elitis-${d.ref}.pdf`, { type: 'application/pdf' });
}
