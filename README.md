# Élan — application de motivation

Application web statique en anglais, français, espagnol, italien, allemand, portugais et arabe. L'anglais est la langue initiale ; chaque personne peut ensuite choisir sa langue dans l'en-tête, et ce choix est conservé sur son appareil. L'arabe utilise une mise en page de droite à gauche. Une fois ouverte depuis un serveur HTTPS, l'application peut être installée sur téléphone et continuer à fonctionner hors connexion grâce au service worker.

## Structure

- `index.html` : page du site
- `manifest.webmanifest` : nom, icônes et comportement de l'application installée
- `service-worker.js` : mise en cache des fichiers nécessaires au mode hors connexion
- `src/css/input.css` : entrée Tailwind et thème
- `assets/css/style.css` : CSS Tailwind généré, utilisé par la page
- `assets/icons/` : icônes de l'application et de l'écran d'accueil
- `src/js/app.js` : citations quotidiennes, historique et favoris
- `src/js/i18n.js` : traductions, détection et choix de la langue
- `src/js/reflection-corpus-*.js` : corpus original de pensées dans les sept langues
- `src/js/reflection-corpus.js` : validation et assemblage déterministe du corpus
- `package.json` : commande de génération du CSS

## Utilisation

Pour voir la page sans installation, ouvre `index.html`. Pour tester ou déployer le mode PWA, sers le dossier depuis `localhost` ou un hébergement HTTPS. Les service workers ne fonctionnent pas en ouvrant directement un fichier `file://`.

Lors de la première visite, une connexion est nécessaire pour charger le site et remplir son cache. Ensuite, le service worker conserve la page, le CSS, le JavaScript et les icônes pour permettre une ouverture hors connexion. Sur iPhone/iPad, utilise « Partager », puis « Sur l'écran d'accueil » ; sur Android, choisis « Installer l'application » dans le menu du navigateur.

Pour modifier le design et régénérer le CSS Tailwind, installe les dépendances une fois avec `npm.cmd install`, puis lance `npm.cmd run build` dans PowerShell.

## Citations et historique

Une réflexion originale est générée localement pour chaque date, dans la langue choisie (anglais par défaut), autour de quatre thèmes : sagesse et temps, argent et abondance, nature humaine, et maîtrise de soi. Les textes s'inspirent de questions universelles de sagesse sans reprendre de passages bibliques ni attribuer de fausses citations. Chaque pensée assemble trois fragments du même thème, choisis parmi 40 formulations pour chaque partie : 4 × 40³ donne 256 000 combinaisons, soit environ 701 ans avant le retour du cycle. Ce nombre garantit l'absence de texte complet identique pendant le cycle, pas l'absence absolue de ressemblances d'idées; aucune réserve finie ne peut être infinie. La même date donne le même texte sur le site et dans les notifications. À la première visite, la date de départ du journal est enregistrée dans le navigateur. L'historique de chaque personne commence ce jour-là et s'enrichit ensuite au fil des jours ; les favoris, la langue choisie et le rituel sont eux aussi conservés sur son appareil.

Les notifications quotidiennes affichent le thème, la pensée, l'icône de la marque et une action pour l'ouvrir. Les navigateurs et systèmes d'exploitation décident eux-mêmes de la présentation finale; l'image et le bouton d'action ne sont donc pas disponibles partout.

## Rappels quotidiens

L'envoi quand le site est fermé nécessite un Worker Cloudflare et une base D1. L'interface de rappel reste cachée tant que l'URL de l'API n'est pas renseignée. Les rappels utilisent l'heure et le fuseau du téléphone, et les notifications Web nécessitent l'autorisation de la personne. Sur iPhone/iPad, il faut iOS 16.4 ou ultérieur et ajouter Élan à l'écran d'accueil avant l'activation. Le navigateur doit également prendre en charge les notifications Push.

### Déployer le service Cloudflare

1. Crée un compte Cloudflare gratuit, puis ouvre PowerShell dans `notifications-api`.
2. Connecte Wrangler avec `npx.cmd wrangler login`.
3. Crée la base avec `npx.cmd wrangler d1 create elan-notifications`. Copie l'identifiant affiché dans `wrangler.jsonc`, dans le champ `database_id` de la base D1.
4. Applique le schéma distant avec `npm.cmd run db:remote`.
5. Génère des clés VAPID avec `npm.cmd run vapid:keys`. Garde la sortie privée et ne la partage pas. Enregistre chaque valeur avec `npx.cmd wrangler secret put VAPID_PUBLIC_KEY` puis `npx.cmd wrangler secret put VAPID_PRIVATE_KEY`; colle la valeur correspondante lorsque Wrangler la demande.
6. Déploie avec `npm.cmd run deploy` et copie l'adresse `workers.dev` affichée.
7. Dans `index.html`, renseigne cette adresse dans le `content` de `<meta name="elan-notifications-api">`, puis republie le site sur GitHub Pages.

Après publication, ouvre Élan en HTTPS, active le rappel et choisis l'heure. Les tâches planifiées tournent toutes les cinq minutes : la notification peut donc arriver avec quelques minutes de décalage. Le forfait gratuit Cloudflare a des quotas et n'est pas illimité. Pour les tests du Worker, lance `npm.cmd test`; `npm.cmd run db:local` prépare sa base D1 locale.
