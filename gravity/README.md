# MTB Setup Lab · Gravity 0.7.0

Carnet d’essais VTT en français, utilisable sur téléphone. Application statique, sans compilation, compte ni serveur de données. Le site se trouve dans `gravity/`.

## Mettre à jour un site existant

1. Sur le site actuel, ouvre **Sauvegarde** et exporte le carnet JSON. Conserve ce fichier en privé, hors du dépôt. Note l’adresse de ton site.
2. Décompresse l’archive sur ton ordinateur. Sur une branche de travail, remplace le contenu du dossier publié `gravity/` par celui de l’archive. Ajoute aussi les deux nouveaux fichiers `ride.css` et `radar.js`. Les photos et les icônes doivent rester à côté de `gravity/index.html`.
3. Conserve ta page d’accueil, tes autres dossiers, notamment `v05/`, et la configuration de publication existante. Pour versionner les tests, copie aussi `test.mjs` au même niveau que `gravity/`. Le fichier racine `index.html` du ZIP sert uniquement à rediriger un nouveau site vers Gravity.
4. Après publication de ta branche sur GitHub Pages, ouvre le chemin `/gravity/`. Si le pied de page indique encore 0.6, ferme les onglets du site puis rouvre-le en ligne. Vérifie le garage, le nombre de fiches et le dernier réglage avant de poursuivre.
5. Si le navigateur, l’appareil ou le domaine a changé, transfère ton JSON via **Sauvegarde**. L’import remplace le carnet après confirmation. Exporte d’abord toute donnée que tu veux conserver sur la destination.

## Partir d’un dépôt vide

Dépose le contenu décompressé à la racine du dépôt. La racine doit contenir `index.html` et le dossier `gravity/`. Dans les paramètres Pages du dépôt, sélectionne la publication de la branche qui contient le projet et son dossier racine. Les chemins relatifs fonctionnent aussi sous un nom de dépôt. Aucune clé API à renseigner.

## Premier essai conseillé

1. **Sortie** — choisis Enduro, DH, Bike Park, Trail ou Jump. La date locale est préremplie. Indique le lieu, la météo et le sol. Altitude en mètres et température en °C sont facultatives. La reprise du dernier lieu reporte aussi son altitude. Aucune géolocalisation automatique.
2. **Vélo** — relève tes valeurs au départ. Les champs inconnus restent marqués par un tiret. Utilise les boutons + et − ou touche la valeur pour la saisir. Les pressions des suspensions sont en psi et celles des pneus en bar. Les clics sont comptés depuis la position fermée, sans forcer.
3. **Objectif** — pars du profil de ta pratique et répartis 100 points. Si tu as déjà roulé avec ce montage, note aussi tes sensations de départ sur 10.
4. **Essai** — choisis ton passage. Pour une première sortie, utilise **Fiche sans modification**, puis note les six axes pour établir une référence. Ensuite, le guidage propose un seul clic pour un symptôme. En essai libre, tu peux choisir une pression ou un clic à comparer.
5. **Bilan** — après un passage comparable, indique Mieux, Pareil ou Moins bien. Note les sensations et le talonnage si utile. Confirme ce que tu as effectivement remis ou conservé sur le vélo. La fiche est accessible dans **Historique** et peut être imprimée ou enregistrée en PDF via le navigateur.

**Refaire cette sortie** reprend le contexte et les priorités avec la date du jour et le réglage actif. **Réutiliser le réglage testé** reprend les valeurs de la fiche après vérification et crée une version si elles diffèrent. Le vélo ne se règle pas automatiquement.

## Ce qui est enregistré

- Fourche — modèle, pression, SAG, rebonds et compressions basse et haute vitesse, cales.
- Amortisseur — modèle, pression, SAG, rebond, compression basse vitesse, levier et cales.
- Chacun des deux pneus — modèle, pression, section, carcasse ou gomme et montage.
- Fiche — contexte, profil du vélo, poids équipé, réglages de départ et d’essai, priorités, sensations et décision. La modification ultérieure du vélo laisse ces relevés intacts.
- Historique — filtres par lieu, sol, pratique, terrain et résultat. Comparaison des écarts entre deux versions. Les essais écartés restent consultables.

## Lire le radar

| Axe | Question à se poser |
| --- | --- |
| Confort | Les petits chocs remontent-ils dans les mains ou les pieds ? |
| Dynamisme | Le vélo répond-il à la relance et à l’impulsion ? |
| Maintien | Le vélo garde-t-il sa hauteur au freinage et en appui ? |
| Traction | La roue arrière transmet-elle le couple sans patiner ? |
| Stabilité | Le vélo garde-t-il sa ligne à vitesse élevée ? |
| Précision | La roue avant se place-t-elle où tu le souhaites en virage ? |

Les **100 points** définissent l’importance relative des axes. À chaque modification, les autres axes compensent proportionnellement, avec arrondi entier. Pour transférer des points entre deux axes, choisis un axe dans **Compenser sur**, puis ajuste l’autre. Changer de pratique recharge son profil de départ.

Les surfaces du radar de comparaison sont des **notes sur 10**. Le bleu correspond à tes notes de départ, ou à une base simulée de 5/10 si elles manquent. L’orange illustre une hypothèse pédagogique de −1, 0 ou +1 par axe selon le cas ou le sens du changement. Le vert représente tes notes après essai si tu les as saisies. Le score pondéré additionne les produits note × points et divise le total par 100. Il dépend des priorités du jour. Compare à priorités et conditions proches.

Le radar ne lit aucun capteur. Il ne chiffre ni un effet mécanique réel ni la probabilité de talonnage. En essai libre, l’amplitude de l’écart de pression ne modifie pas l’intensité projetée. Les notes de référence ou d’une version retenue peuvent être reprises au prochain départ avec la même version. Vérifie-les si le terrain change.

## Matériel et prudence

Profil modifiable du Santa Cruz Vala XX AXS RSV, 75 kg équipé, Bosch CX Gen 5 déclaré à 120 Nm, FOX 38 Factory GRIP X2 2025 en 160 mm et FOX Float X Factory 2025. Les 163 mm déclarés à l’arrière correspondent au débattement à la roue. Renseigne séparément la course réelle de la tige pour le SAG arrière. Ces données personnelles ne certifient pas la compatibilité du montage.

La table de départ de la fourche est issue du [manuel FOX 36/38 2025](https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm). Vérifie le modèle, le ressort FLOAT ou FLOAT E-Bike+ et le poids équipé avant de l’utiliser. Voir aussi le [manuel du Float X 2025](https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x). Les plages de saisie sont des contrôles logiciels. Respecte les limites spécifiques du fabricant et les butées physiques. Vérifie la pression et le SAG avant d’affiner l’hydraulique. Teste à l’arrêt puis à allure maîtrisée sur une section connue. Si le vélo talonne franchement, présente une fuite ou fait un bruit inhabituel, cesse l’essai et fais contrôler le matériel.

## Données, migration et développement

- Le carnet reste sur l’appareil dans IndexedDB, base `mtb-gravity-07`. Un brouillon est conservé dans le stockage local selon les autorisations du navigateur. Les sauvegardes JSON contiennent des lieux et des données personnelles. Aucun envoi vers GitHub ne se fait depuis l’application.
- Sur la même origine, une nouvelle base cherche d’abord la 0.6 puis la 0.5 en lecture seule. La première écriture fixe la copie. La 0.6 garde ses versions et ses essais sans inventer de notes ni de météo. La 0.5 reprend les valeurs compatibles du relevé B et conserve l’archive originale. Les bases ne sont pas synchronisées. Exporte régulièrement et avant d’effacer les données du navigateur.
- `app.js` gère le parcours, `engine.js` les versions, profils et hypothèses, `radar.js` le graphique SVG, `store.js` le stockage, `style.css` et `ride.css` l’interface et l’impression. Après modification des fichiers, change la clé de cache dans `sw.js` et ajoute tout nouveau fichier à sa liste.
- Pour tester en local, exécute `python3 -m http.server 8080` à la racine et visite [le site local](http://localhost:8080/gravity/). Les modules JavaScript demandent un serveur HTTP. Pour le cache hors connexion, utilise HTTPS ou localhost et visite d’abord le site en ligne.
- Avec Node.js 22.14 ou ultérieur, lance `node test.mjs` depuis la racine. Les tests couvrent les cycles guidés, les répartitions de points, le radar, les pneus, les références et les imports. Sur téléphone, vérifie aussi la réouverture hors ligne et l’installation sur l’écran d’accueil avant de partir.

