# Élan — application de motivation

Application web statique en français. Une fois ouverte depuis un serveur HTTPS, elle peut être installée sur téléphone et continuer à fonctionner hors connexion grâce au service worker.

## Structure

- `index.html` : page du site
- `manifest.webmanifest` : nom, icônes et comportement de l'application installée
- `service-worker.js` : mise en cache des fichiers nécessaires au mode hors connexion
- `src/css/input.css` : entrée Tailwind et thème
- `assets/css/style.css` : CSS Tailwind généré, utilisé par la page
- `assets/icons/` : icônes de l'application et de l'écran d'accueil
- `src/js/app.js` : citations quotidiennes, historique et favoris
- `package.json` : commande de génération du CSS

## Utilisation

Pour voir la page sans installation, ouvre `index.html`. Pour tester ou déployer le mode PWA, sers le dossier depuis `localhost` ou un hébergement HTTPS. Les service workers ne fonctionnent pas en ouvrant directement un fichier `file://`.

Lors de la première visite, une connexion est nécessaire pour charger le site et remplir son cache. Ensuite, le service worker conserve la page, le CSS, le JavaScript et les icônes pour permettre une ouverture hors connexion. Sur iPhone/iPad, utilise « Partager », puis « Sur l'écran d'accueil » ; sur Android, choisis « Installer l'application » dans le menu du navigateur.

Pour modifier le design et régénérer le CSS Tailwind, installe les dépendances une fois avec `npm.cmd install`, puis lance `npm.cmd run build` dans PowerShell.

## Citations et historique

Une pensée déterministe est générée localement pour chaque date. La même date donne toujours la même citation. Le générateur combine des modèles et des banques de phrases, sans API. À la première visite, la date de départ du journal est enregistrée dans le navigateur. L'historique de chaque personne commence ce jour-là et s'enrichit ensuite au fil des jours ; les favoris et le rituel sont eux aussi conservés sur son appareil.
