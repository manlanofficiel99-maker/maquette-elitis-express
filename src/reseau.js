// Qualité de la connexion : décide de ce qui se charge tout seul et de ce qui attend une demande du visiteur
const lire = () => { try { return localStorage.getItem('elitis-mode'); } catch { return null; } };
export const memoriser = m => { try { localStorage.setItem('elitis-mode', m); } catch { /* navigation privée */ } };
function mesurer() {
  const c = navigator.connection; if (c?.saveData || /2g|3g/.test(c?.effectiveType || '') || (c?.downlink && c.downlink < 1)) return true;
  // Safari et Firefox ne donnent pas l'état du réseau : on regarde le temps mis par les premiers fichiers
  const f = performance.getEntriesByType('resource').filter(e => e.transferSize > 8000 && e.duration > 0); if (!f.length) return false;
  const debit = Math.max(...f.map(e => e.transferSize * 8 / e.duration)); return debit < 700; // kbit/s
}
const choix = lire();
export const leger = choix ? choix === 'leger' : mesurer();
// Un module lourd n'est téléchargé qu'une fois, et peut être redemandé après une coupure
const modules = {};
export const charger = (src, nom) => modules[src] ??= new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = () => ok(window[nom]); s.onerror = () => { delete modules[src]; s.remove(); ko(new Error('réseau')); }; document.head.append(s); });
