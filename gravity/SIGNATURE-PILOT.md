# LIV-SIGNATURE-PILOT — Gravity Signature
Base main 901016e (Gravity 0.15.0, build 1504). Branche isolée, pas de fusion ni déploiement.
## Périmètre
Accueil, A/B/C et formulaire de suspension (C). Les styles historiques restent en place pour les autres écrans. Feuille signature.css chargée en dernier et activée uniquement lorsque le DOM affiche un écran pilote. Les changements app.js sont limités à quatre remplacements de gabarits d'affichage; aucun calcul, état, écouteur, action, clé de stockage ou donnée modifié.
## Décisions
- Paramètres PO définitifs: satin 8%, topo 9%, zoom 300%, bordure 5%, rayon 16px. Le fichier topo-crete-alpine-v3-01.svg reste inchangé.
- Grille 2x2 par défaut; quatre colonnes si la largeur intérieure de carte atteint 520px. Commandes sur une colonne commune si 350px disponibles, sinon empilées avec compteur aligné à droite.
- Barre de confirmation en flux normal (et non fixe), navigation mobile cohérente jusqu'à 820px. Enveloppe service worker spécifique au pilote pour inclure la feuille hors ligne; stockage et logique inchangés.
- Origine locale isolée pour les essais, pas de données réelles. Prévisualisation: servir ce checkout (par ex. python3 -m http.server 8080), ouvrir /gravity/index.html. Ne pas utiliser une origine de production pour la recette.
## Contrôles
Audit statique: trois feuilles héritées; quatre remplacements de gabarits contrôlés uniques. SVG: 24 tracés fermés, alternance 0.85/0.85/0.85/2.1. La correspondance visuelle avec le modèle original, l'absence de croisement, le rendu et les régressions restent à contrôler. Aucune affirmation de recette réussie.
## Recette à exécuter
320, 375, 390, 430, 768, 1280 px; Accueil, A, B, C ouvert et modale. Comparer captures de la base et du pilote; vérifier navigation, pas de débordement/texte coupé, valeurs/unités, sources, contraste AA, cibles 44 px, safe areas iOS, conservation de B après abandon de C, confirmation sélective, rechargement et hors ligne. Tests métier du dépôt à exécuter. Ne pas fusionner avant validation graphique PO puis revue A4.

## Contrôles statiques effectivement exécutés
Comparaison des arbres Git : 78 blobs historiques inchangés, aucun fichier supprimé (premier commit pilote). Le SVG comporte 8640 segments, 24 boucles fermées, alternance attendue, zéro intersection détectée entre segments non adjacents. Contrastes de couleurs pleines : texte/carbone 13:1 ; secondaire/carbone 7.27:1 ; cuivre/carbone 7.39:1 ; fond/cuivre profond 5.87:1. Ce ne sont pas des mesures du rendu complet. Recette navigateur préparée dans tests/signature-browser.mjs ; résultats et captures non encore disponibles. Le test neutralise les appels externes et utilise un carnet fictif sur origine locale distincte. Hors-ligne PWA et iOS réel restent à contrôler séparément.

Première exécution Actions 52394910755 : test.mjs échoue à la ligne 247 (undefined !== 7), après succès des premiers groupes. Le navigateur n'a pas démarré : ubuntu-latest a résolu Ubuntu 26.04, non pris en charge par Playwright 1.51.1. Correction de la recette : Ubuntu 24.04 et exécution séparée du test métier sur le commit de référence et le pilote. Aucun changement métier pour masquer l'échec.

Deuxième exécution 52395036846 : même échec test.mjs:247 (undefined !== 7) sur le commit de référence et le pilote, anomalie préexistante confirmée. 38 cycles de versions et 3030 répartitions passent dans les deux. Chromium démarre et 12 captures d'accueil sont produites, sans débordement horizontal ni cible sous 44px dans les contrôles vérifiés du pilote. Le scénario A/B/C est interrompu par le sélecteur de test ambigu (deux boutons go:settings), pas par une erreur JS applicative. Correction du sélecteur vers header nav. Captures initiales : https://github.com/romuvdc-prog/mtb-setup-lab/actions/runs/52395036846/artifacts/18092750026 .
