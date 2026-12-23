// Galerie : en défilant, on roule entre les photos, puis elles se rassemblent toutes en un seul mur.
// Sans animation (version légère, mouvements réduits, écran très bas), le mur s'affiche directement.
const borne = (v, a, b) => Math.min(b, Math.max(a, v)), doux = t => t * t * (3 - 2 * t);
export function creerGalerie({ reduit, leger }) {
  const $ = s => document.querySelector(s), section = $('#galerie'), ecran = $('#g-ecran'), mur = $('#mur'), route = $('#g-route'), legende = $('#g-legende'), compte = $('#g-compte'), barre = $('#g-barre'), tout = $('#g-tout'), ligne = route.querySelector('b');
  const boutons = [...mur.children], imgs = boutons.map(b => b.firstElementChild), N = boutons.length, ratios = imgs.map(i => i.getAttribute('width') / i.getAttribute('height'));
  const possible = () => !reduit && !leger && innerHeight >= 480; let actif = false, W = 0, H = 0, tailles = [], cases = [], pli = 0, p = 0, vise = 0, tourne = false, visible = false, montre = -1, avant = 0, pret = false;
  boutons.forEach((b, i) => b.style.setProperty('--r', ratios[i]));
  const PART = .8, ECART = 1; // part du défilement consacrée à la route, distance entre deux photos

  // Mur final : le nombre de rangées qui donne les plus grandes photos
  function ranger(x0, y0, w, h) {
    const e = W < 700 ? 6 : 12, somme = ratios.reduce((a, b) => a + b); let mieux = null;
    for (let r = 2; r <= 7; r++) {
      const rangs = [[]]; let s = 0; ratios.forEach((q, i) => { if (rangs.length < r && s + q / 2 > somme / r * rangs.length) rangs.push([]); rangs.at(-1).push(i); s += q; });
      const hs = rangs.map(l => (w - e * (l.length - 1)) / l.reduce((a, i) => a + ratios[i], 0)), k = Math.min(1, (h - e * (rangs.length - 1)) / hs.reduce((a, b) => a + b)), aire = k * k * hs.reduce((a, q, j) => a + q * q * rangs[j].reduce((c, i) => c + ratios[i], 0), 0);
      if (!mieux || aire > mieux.aire) mieux = { aire, rangs, hs, k };
    }
    const { rangs, hs, k } = mieux; let y = y0 + (h - hs.reduce((a, b) => a + b * k, 0) - e * (rangs.length - 1)) / 2; const c = [];
    rangs.forEach((l, j) => { const hh = hs[j] * k; let x = x0 + (w - l.reduce((a, i) => a + ratios[i] * hh, 0) - e * (l.length - 1)) / 2; l.forEach(i => { const ww = ratios[i] * hh; c[i] = [x + ww / 2 - W / 2, y + hh / 2 - H / 2, ww, hh]; x += ww + e; }); y += hh + e; }); return c;
  }
  function mesurer() {
    const o = possible(); if (o !== actif) { actif = o; W = H = 0; section.classList.toggle('g3d', o); if (!o) { boutons.forEach(b => b.removeAttribute('style')); ecrits = boutons.map(() => ({})); } boutons.forEach((b, i) => b.style.setProperty('--r', ratios[i])); }
    if (!actif || (W === ecran.clientWidth && H === ecran.clientHeight && document.fonts?.status === 'loaded' && pret)) return; pret = document.fonts?.status === 'loaded'; W = ecran.clientWidth; H = ecran.clientHeight; const mob = W < 700, haut = $('#g-titre').getBoundingClientRect().bottom - ecran.getBoundingClientRect().top + 14, dessous = parseFloat(getComputedStyle($('.g-bas')).paddingBottom), bas = (mob ? 65 : 73) + dessous, marge = mob ? 14 : W * .05;
    tailles = ratios.map(r => { const l = mob ? W * .86 : W * .52, h = H * (mob ? .5 : .64), w = Math.min(l, h * r); return [w, w / r]; });
    pli = Math.max(0, dessous - 20);
    boutons.forEach((b, i) => { b.style.width = tailles[i][0] + 'px'; b.style.height = tailles[i][1] + 'px'; });
    cases = ranger(marge, haut, W - 2 * marge, H - haut - bas); placer();
  }
  const visee = () => { const r = section.getBoundingClientRect(); return borne(-r.top / (r.height - ecran.clientHeight), 0, 1); };
  const vers = (s, saut) => scrollTo({ top: section.getBoundingClientRect().top + scrollY + s * (section.offsetHeight - ecran.clientHeight), behavior: saut ? 'auto' : 'smooth' });
  const scroll = i => (i + .9) / (N + .9) * PART;
  let ecrits = boutons.map(() => ({})); const poser = (b, i, k, v) => { if (ecrits[i][k] !== v) { ecrits[i][k] = v; b.style[k] = v; } };
  function placer() {
    const cam = Math.min(1, p / PART) * (N + .9) - .9, fin = borne((p - PART) / (1 - PART - .04), 0, 1), mob = W < 700; let pres = -1, dmin = .5;
    boutons.forEach((b, i) => {
      const d = (i - cam) * ECART, [w] = tailles[i], cote = i % 2 ? 1 : -1; let x, y, k, o, r = 0;
      if (fin > 0) { // les photos reviennent de l'horizon, l'une après l'autre, et prennent leur place
        const t = borne((fin - i / N * .45) / .55, 0, 1), q = 1 - (1 - t) ** 3, c = cases[i]; x = c[0] * q; y = c[1] * q - H * .04 * (1 - q); k = c[2] / w * (.04 + .96 * q) * (1 + Math.sin(t * Math.PI) * .3); o = borne(t * 5, 0, 1); r = (1 - q) * cote * 40;
      } else {
        const z = 1 / Math.max(.12, 1 + d * .95), l = Math.max(0, d); k = z; const ecarte = d < 0 ? 1 + -d * 2.6 : 1; x = cote * (mob ? W * .035 : W * .17) * z * ecarte * (1 + l * .5); y = (mob ? cote * H * .05 : 0) * z + (mob ? -pli / 2 : H * .035) - (1 - Math.min(1, z)) * H * .1; r = cote * -borne(d * 15 + (mob ? 0 : 5), -14, 26);
        o = d < 0 ? borne((d + .42) / .26, 0, 1) : borne((5.2 - d) / 1.6, 0, 1); if (Math.abs(d) < dmin) { dmin = Math.abs(d); pres = i; }
      }
      const cache = o < .004; poser(b, i, 'visibility', cache ? 'hidden' : 'visible'); if (cache) return;
      poser(b, i, 'transform', `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(1400px) rotateY(${r.toFixed(2)}deg) scale(${k.toFixed(4)})`); poser(b, i, 'opacity', o.toFixed(3)); poser(b, i, 'zIndex', String(fin > 0 ? 1 : 100 - Math.round(d))); poser(b, i, 'pointerEvents', o > .4 ? 'auto' : 'none');
    });
    ligne.style.transform = `translateY(${(((cam * 340) % 170 + 170) % 170).toFixed(1)}px)`; const op = String(1 - doux(fin) * .75); if (route.style.opacity !== op) route.style.opacity = op; barre.style.transform = `scaleX(${p})`;
    const etat = fin > .35 ? N : pres; if (etat !== montre && etat >= 0) { montre = etat; const f = etat === N; legende.textContent = f ? 'Touchez une photo pour l’agrandir' : imgs[etat].alt; compte.textContent = f ? `${N} photos` : `${etat + 1} / ${N}`; tout.textContent = f ? 'Revoir' : 'Tout voir'; }
  }
  function boucle(t) { const dt = Math.min(.12, avant ? (t - avant) / 1000 : .016); avant = t; p += (vise - p) * (1 - Math.exp(-dt * (W < 700 ? 15 : 8))); if (Math.abs(vise - p) < .00015) p = vise; placer(); if (visible && p !== vise) requestAnimationFrame(boucle); else tourne = false; }
  const suivre = () => { if (!actif || !visible) return; vise = visee(); if (!tourne && p !== vise) { tourne = true; avant = 0; requestAnimationFrame(boucle); } };
  addEventListener('scroll', suivre, { passive: true }); let lw = 0, lh = 0; new ResizeObserver(() => { if (Math.abs(innerWidth - lw) > 1 || Math.abs(ecran.clientHeight - lh) > 1 || !lw) { lw = innerWidth; mesurer(); lh = ecran.clientHeight; } }).observe(ecran); addEventListener('resize', mesurer); mesurer(); document.fonts?.ready.then(mesurer);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { if (actif) imgs.forEach(i => { i.loading = 'eager'; }); if (!tourne) { p = vise = visee(); if (actif) placer(); } suivre(); } }, { rootMargin: '60% 0px' }).observe(section);
  tout.addEventListener('click', () => vers(montre === N ? 0 : 1));
  mur.addEventListener('focusin', e => { const i = boutons.indexOf(e.target.closest('button')); if (actif && i >= 0 && e.target.matches(':focus-visible') && vise < PART + .1) vers(scroll(i), true); });

  // Photo agrandie, avec la suivante et la précédente
  const vis = $('#visionneuse'), grande = $('#grande'), texte = $('#g-texte'); let n = 0;
  const montrer = i => { n = (i + N) % N; grande.src = imgs[n].getAttribute('src'); grande.alt = imgs[n].alt; texte.textContent = `${imgs[n].alt} (${n + 1} / ${N})`; };
  mur.addEventListener('click', e => { const i = boutons.indexOf(e.target.closest('button')); if (i < 0) return; montrer(i); vis.showModal(); });
  $('#prec').addEventListener('click', () => montrer(n - 1)); $('#suiv').addEventListener('click', () => montrer(n + 1)); $('#fermer').addEventListener('click', () => vis.close());
  vis.addEventListener('click', e => { if (e.target === vis) vis.close(); }); vis.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montrer(n - 1); if (e.key === 'ArrowRight') montrer(n + 1); });
  let x0 = null; grande.addEventListener('pointerdown', e => { x0 = e.clientX; }); grande.addEventListener('pointerup', e => { const d = x0 === null ? 0 : e.clientX - x0; x0 = null; if (Math.abs(d) > 40) montrer(n + (d < 0 ? 1 : -1)); });
  window.__galerie = { N, scroll, vers };
}
