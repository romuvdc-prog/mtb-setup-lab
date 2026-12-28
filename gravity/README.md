# MTB Setup Lab · Gravity 0.13.0-rc.1

**Candidat en recette** · La page publique reste sur la version déployée jusqu’à validation. [Procédure et contrôles](../docs/LIV-013.md).

Dans Réglages, prépare les valeurs manquantes et vérifie chaque ligne sur le vélo. Confirme seulement les opérations effectuées. Historique conserve la version, ses écarts et son édition technique. Le catalogue FOX est téléchargé en lecture seule. Les carnets restent locaux.

[Ouvrir Gravity sur GitHub Pages](https://romuvdc-prog.github.io/mtb-setup-lab/gravity/ouvrir.html?v=1300)

**Sur iPhone** — Dans Safari, touche Partager → Sur l’écran d’accueil → Ouvrir comme app web → Ajouter. Ouvre l’icône MTB Gravity une première fois avec Internet pour mettre les photos et l’app en cache.

**Sans compte** — Le carnet est local. Si tu as déjà des essais dans Safari, utilise Sauvegarde → Exporter en JSON, puis importe la copie depuis l’app installée si ton carnet y est vide. Conserve une sauvegarde avant de supprimer l’app ou d’effacer les données. La recherche de lieux et la météo nécessitent Internet.

[![Santa Cruz Vala sur sentier](vala.webp)](https://romuvdc-prog.github.io/mtb-setup-lab/gravity/ouvrir.html?v=1300)

| Cailloux | Racines | Freinage |
| --- | --- | --- |
| ![Pierrier](t0.webp) | ![Racines](t1.webp) | ![Freinage](t2.webp) |
| **Compressions** | **Sauts** | **Gaps** |
| ![Compression](t3.webp) | ![Saut](t4.webp) | ![Gap](t5.webp) |

[Référentiel des fonctionnalités et scénarios de test](FONCTIONNALITES.md)

## Mon garage

Le bouton supérieur droit ouvre ou ferme ton profil. Indique ton poids équipé et ta taille. Les préférences du rider multiplient les poids initiaux de la pratique, puis sont ramenées à 100 points. Le logo ramène au tableau du vélo. Si un essai est en cours, le bilan reste prioritaire pour éviter de perdre la trace du changement physique.

**Mon garage** réunit le profil commun et les vélos. Chaque vélo possède son montage, ses versions, ses essais et ses préréglages par discipline. Un nouveau vélo commence sans composant prérempli. Termine l’essai engagé avant de changer de vélo. La configuration des modes moteur est prévue ultérieurement.

## Comparer A, B et C
 
Dans Mon garage, Réglages et Sortie, le même tableau affiche les pressions, le SAG et les clics du vélo actif. Touche une valeur pour ouvrir le champ correspondant. Un tiret signifie « à relever », un point indique un réglage absent de ce montage. Dans Sortie, tu peux reprendre B sans perdre le lieu ou la météo.


- **A** donne les repères fabricant disponibles. Confirme les variantes dans le garage. Pour le Float X Factory 2025, la masse équipée convertie en livres sert d’approximation initiale en psi, à ajuster en fonction du SAG. Le conseil de pression d’un pneu demande un modèle, une valeur et sa source. Vérifie que le poids et le montage correspondent toujours.
- **B** est ton relevé sur le vélo actif. À l’étape Sortie, tu peux mémoriser B et les priorités pour une pratique. Lors d’une autre sortie, reprends ce préréglage à l’étape Sortie après avoir vérifié la concordance du matériel.
- **C** est le changement soumis à essai. Après ton premier passage en B, sélectionne le symptôme. Vérifie le détail du compromis et ouvre le comparatif. Avec **Modifier C**, tu peux passer en essai libre. Un seul paramètre change et les molettes sont limitées à un clic de différence. Les pressions en essai libre sont saisies par le pilote. Une alerte signale la dernière fiche comparable par lieu, discipline, sol, obstacle et valeurs B/C. Elle ne tient pas compte de toutes les conditions ni des valeurs inconnues.

Le fil d’Ariane et les boutons de retour permettent de corriger les étapes. En quittant le bilan pour reprendre la préparation, confirme la remise du vélo en B. La fiche définitive reste enregistrée même si tu écartes C. Les données de l’appareil restent locales, sans synchronisation automatique.


## Premier essai conseillé

1. **Vélo** — touche une valeur pour la modifier. Confirme seulement les réglages réellement en place. « Repères et limites » détaille les plages et les sources.
2. **Sortie** — choisis le terrain, la pratique, le lieu, la météo et le sol. La date est préremplie. Altitude et température restent facultatives. Ouvre « Base » pour reprendre un préréglage ou comparer A et B.
3. **Ressenti** — choisis une sensation pour la fourche, une pour l’amortisseur et une pour les pneus. « Tout est top » remplit les trois choix. « Non évalué » évite de donner un avis sur un composant non testé.
4. **Conseil** — garde B ou examine un changement C. En cas de plusieurs problèmes, traite un seul point et conserve les trois observations dans la fiche. Le radar reste facultatif.
5. **Bilan** — après un passage comparable, indique Mieux, Pareil ou Moins bien. Note les sensations et le talonnage si utile. Confirme ce que tu as effectivement remis ou conservé sur le vélo. La fiche est accessible dans **Historique** et peut être imprimée ou enregistrée en PDF via le navigateur.

**Talonnage** — indique quelle suspension est concernée. Pour les deux modèles FOX 2025 pris en charge, le guide confronte pression et SAG. Un SAG trop élevé déclenche une proposition à l’arrêt de 2 psi maximum à l’avant ou 5 psi à l’arrière. Ces pas prudents sont des choix de l’application. Les cibles FOX sont de 15 à 20 % à l’avant et de 25 à 30 % à l’arrière. Remesure le SAG avant de poursuivre. Un SAG en cible ou trop faible ne déclenche aucune hausse automatique.

Le catalogue propose des exemples de montages modifiables. À l’étape Sortie, utilise Rechercher le lieu, sélectionne la commune, puis touche Charger la météo pour le jour et l’heure du lieu. Ces recherches transmettent la requête puis les coordonnées de la commune, le jour, l’heure et le fuseau à Open-Meteo. Tu peux aussi saisir les conditions manuellement sans partager le lieu.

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

- Le carnet reste sur l’appareil dans IndexedDB, base `mtb-gravity-08`. Un brouillon est conservé dans le stockage local selon les autorisations du navigateur. Les sauvegardes JSON contiennent des lieux et des données personnelles. Aucun envoi vers GitHub ne se fait depuis l’application.
- Sur la même origine, une nouvelle base cherche la 0.7, puis la 0.6 et enfin la 0.5 en lecture seule. La première écriture fixe la copie. La 0.7 est reprise avec son historique complet. La 0.6 garde ses versions et ses essais sans inventer de notes ni de météo. La 0.5 reprend les valeurs compatibles du relevé B et conserve l’archive originale. Les bases ne sont pas synchronisées. Exporte régulièrement et avant d’effacer les données du navigateur.
- `app.js` gère le parcours, `engine.js` les versions, profils et hypothèses, `radar.js` le graphique SVG, `store.js` le stockage, `style.css` et `ride.css` l’interface et l’impression. Après modification des fichiers, change la clé de cache dans `sw.js` et ajoute tout nouveau fichier à sa liste.
- Pour tester en local, exécute `python3 -m http.server 8080` à la racine et visite [le site local](http://localhost:8080/gravity/). Les modules JavaScript demandent un serveur HTTP. Pour le cache hors connexion, utilise HTTPS ou localhost et visite d’abord le site en ligne.
- Avec Node.js 22.14 ou ultérieur, lance `node test.mjs` depuis la racine. Les tests couvrent les cycles guidés, les répartitions de points, le radar, les pneus, les références et les imports. Sur téléphone, vérifie aussi la réouverture hors ligne et l’installation sur l’écran d’accueil avant de partir.
