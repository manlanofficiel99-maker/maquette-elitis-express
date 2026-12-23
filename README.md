# Maquette de site pour Elitis Express

Maquette de démonstration, non officielle, préparée pour être présentée à la compagnie de transport Elitis Express (ligne Ouagadougou – Bobo-Dioulasso).
Le logo, les photos et les images tirées des vidéos appartiennent à Elitis Express et à leurs auteurs ; leur usage reste à valider avec eux.
Les tarifs, horaires et prix affichés sont à confirmer par la compagnie.

- `docs/` : le site publié (HTML, CSS, JavaScript, sans serveur)
- `src/` : les sources ; `npm install` puis `npm run build` reconstruit `docs/js`
- `outils/` : construction, serveur local (`node outils/serveur.cjs`) et tests
- `hebergement/` : en-têtes de sécurité et de cache pour Netlify, Cloudflare (`_headers`) ou Apache (`.htaccess`)

Le jour de l'adoption : vider `MAQUETTE` dans `src/modele.js`, retirer les mentions de `docs/index.html` et la balise `noindex`.
