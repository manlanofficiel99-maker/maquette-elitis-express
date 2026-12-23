// Garde le site en mémoire : la deuxième visite s'ouvre tout de suite, même si le réseau coupe
const VERSION = 'elitis-4322995553', IMAGES = 'elitis-images-220e4b26', BASE = ["./","css/style.css?v=fa61a364","js/app.js?v=b1c73320","fonts/archivo-latin-wdth-italic.woff2","fonts/archivo-latin-wdth-normal.woff2","img/logo-clair.webp","img/gazelle.webp","img/icone.png","img/logo.webp","img/memorial-640.webp"], PDF = 'js/pdf.js?v=31836471';
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('elitis-') && n !== VERSION && n !== IMAGES).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Le module du billet se met de côté quand la connexion le permet, pour créer le PDF même hors ligne
self.addEventListener('message', e => { if (e.data === 'pdf') e.waitUntil(caches.open(VERSION).then(c => c.match(PDF).then(r => r || c.add(PDF))).catch(() => {})); });
const garder = async (nom, req, rep) => { if (rep.ok && rep.type === 'basic') { const c = await caches.open(nom); await c.put(req, rep.clone()); } return rep; };
async function page(req) { // réseau d'abord, mémoire après 2,5 s
  const reseau = fetch(req).then(r => garder(VERSION, './', r)); reseau.catch(() => {});
  const lent = new Promise(ok => setTimeout(ok, 2500)).then(() => caches.match('./')); return Promise.race([reseau, lent.then(r => r || reseau)]).catch(async () => (await caches.match('./')) || Response.error());
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { if (/\/(index\.html)?$/.test(u.pathname)) e.respondWith(page(e.request)); return; }
  const nom = u.pathname.includes('/img/') ? IMAGES : VERSION;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => garder(nom, e.request, x))));
});
