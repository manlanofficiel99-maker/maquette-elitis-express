import * as THREE from 'three';
// Un téléphone reçoit sa propre version de la 3D : moins de facettes, matières simples, finesse réglée sur ce qu'il sait faire
export const petit = Math.min(innerWidth, innerHeight) < 700 || matchMedia('(pointer:coarse)').matches;
export const NETTETE = petit ? 2 : 8; // netteté des textures vues de biais
let detaille = false; export const enDetail = o => { detaille = o; }; // vrai pour les personnages vus de près
export const facettes = n => petit && !detaille ? Math.max(6, Math.round(n * .5)) : n;
// Remplace les matières réalistes, coûteuses à chaque pixel, par des matières mates de même couleur ; le métal garde ses reflets
const deja = new Map();
export function simplifier(racine) {
  if (!petit) return racine; const une = m => {
    if (!m.isMeshStandardMaterial || m.metalness > .3 || m.roughnessMap) return m; if (deja.has(m)) return deja.get(m); const n = new THREE.MeshLambertMaterial();
    for (const k of ['map', 'side', 'transparent', 'opacity', 'alphaTest', 'vertexColors', 'depthWrite', 'emissiveIntensity', 'toneMapped', 'fog']) n[k] = m[k]; n.color.copy(m.color); const noir = .03 - Math.max(n.color.r, n.color.g, n.color.b); if (noir > 0) n.color.addScalar(noir); /* sans reflet, un noir pur serait un trou */ n.emissive.copy(m.emissive); deja.set(m, n); return n;
  }; racine.traverse(o => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(une) : une(o.material); }); return racine;
}
// Finesse de l'image : mesurée avant d'afficher, puis ajustée si le téléphone peine
const lire = c => { try { return +localStorage.getItem(c) || 0; } catch { return 0; } }, ecrire = (c, v) => { try { localStorage.setItem(c, v.toFixed(2)); } catch { /* navigation privée */ } };
export function regler(nom, appliquer) {
  const c = 'elitis-finesse-' + nom, haut = Math.min(devicePixelRatio || 1, petit ? 1.5 : 1.75), bas = petit ? .9 : .8; let r = petit ? Math.min(haut, Math.max(bas, lire(c) || haut)) : haut, n = 0, somme = 0, avant = 0, inutile = 0;
  return {
    get ratio() { return r; },
    // Temps d'une image, carte graphique comprise
    etalonner(rendu, dessiner) { if (!petit) return; const g = rendu.getContext(), px = new Uint8Array(4), lireUn = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); dessiner(); lireUn(); const t0 = performance.now(); dessiner(); lireUn(); dessiner(); lireUn(); const t = (performance.now() - t0) / 2; if (t > 11) { r = Math.max(bas, r * Math.sqrt(11 / t)); appliquer(); } return t; },
    image(ecart) {
      if (!(ecart > 0) || ecart > 150) return; somme += ecart; if (++n < 24) return; const m = somme / n; n = somme = 0; if (m < 20.5 || r <= bas || inutile > 1) { avant = 0; return; }
      if (avant && m > avant * .95 && ++inutile > 1) { r = Math.min(haut, r / .72); appliquer(); return; } // la finesse n'y change rien : on la rend
      avant = m; r = Math.max(bas, r * .85); ecrire(c, r); appliquer();
    }
  };
}
