// Qualité de la connexion : décide de ce qui se charge tout seul et de ce qui attend une demande du visiteur
const lire = () => { try { return localStorage.getItem('elitis-mode'); } catch { return null; } };
export const memoriser = m => { try { localStorage.setItem('elitis-mode', m); } catch { /* navigation privée */ } };
function mesurer() {
  const c = navigator.connection; if (c?.saveData) return 'économiseur de données activé';
  // « 3g » peut seulement vouloir dire que le serveur est loin : on ne retient que le manque de débit
  if (c?.effectiveType && (/2g/.test(c.effectiveType) || c.downlink < .45)) return 'connexion très lente';
  // Première visite, Safari, Firefox : débit réel, en n'additionnant que le temps où des données arrivent
  let duree = 0, fin = 0, octets = 0; performance.getEntriesByType('resource').filter(e => e.transferSize > 4000 && e.responseEnd > 0).sort((a, b) => a.responseStart - b.responseStart).forEach(e => { duree += Math.max(0, e.responseEnd - Math.max(fin, e.responseStart)); fin = Math.max(fin, e.responseEnd); octets += e.transferSize; });
  return duree > 250 && octets * 8 / duree < 450 ? 'connexion très lente' : ''; // kbit/s
}
const choix = lire();
export const raison = choix ? choix === 'leger' ? 'choisie par vous' : '' : mesurer(), leger = !!raison;
// Un module lourd n'est téléchargé qu'une fois, et peut être redemandé après une coupure
const modules = {};
export const charger = (src, nom) => modules[src] ??= new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = () => ok(window[nom]); s.onerror = () => { delete modules[src]; s.remove(); ko(new Error('réseau')); }; document.head.append(s); });
// Une coupure ne doit pas supprimer la 3D : on réessaie, et dès que le réseau revient
export const insister = async (src, nom, essais = 4) => { for (let i = 1; ; i++) try { return await charger(src, nom); } catch (e) { if (i >= essais) throw e; await new Promise(ok => { const t = setTimeout(ok, 1500 * i); addEventListener('online', () => { clearTimeout(t); ok(); }, { once: true }); }); } };
