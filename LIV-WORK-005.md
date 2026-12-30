# LIV-WORK-005 • 30 décembre 2026

[Mandat](https://github.com/romuvdc-prog/mtb-setup-lab/issues/23#issuecomment-8218208399) · [Suivi](WORK-PROGRESS.md) · [Fiche et observations](tools/work-005/RECETTE.md)

## A1-R02 et Float X

[Sources main](https://github.com/romuvdc-prog/mtb-setup-lab/tree/9e236a358d36640093d7824bdd662d1181be7057). [18 cas isolés](tools/work-005/results.json) puis [8 essais navigateur](tools/work-005/browser-results.json). Dans Chromium 156 à 390 × 844, profil neuf à chaque cas, données fictives préparées par store.js dans IndexedDB. Pages servies depuis les fichiers locaux via interception Playwright, ressources externes bloquées et service worker neutralisé. Clics Réglages, A, C, Préremplir les champs libres. Lecture du brouillon local et comparaison intégrale de B avant/après.

| Pressions du garage fictif | C avant / arrière, bar, constat sur 1601 et 1711 |
|---|---|
| Aucune | vide / vide |
| Deux valeurs sans source | vide / vide |
| Deux sources compatibles | 2 / 2,1 |
| Minimum avant supérieur à la valeur proposée | vide / 2,1 |

B inchangé dans les huit cas. Les valeurs de secours de preload() restent internes sur ce parcours. Les essais ne couvrent pas tous les écrans. Rebond C à 7 sur la fixture 165 psi dans les huit cas. La suite historique échoue toujours ligne 247 sur references(), avant intervention du helper. [Revue indépendante du contrat par A4](https://github.com/romuvdc-prog/mtb-setup-lab/issues/36#issuecomment-8218498124). Aucun correctif applicatif.

## Référentiel et migration

[Couverture](tools/work-night/coverage.json) · [Résultats](tools/work-night/qa.json). #21 3daf240, #22 a384010, #24 7ec17ac. Les 54 routes complémentaires concordent désormais avec les fichiers épinglés. La révision positive est contrôlée côté source, le mapping ne porte pas de révision individuelle. 168 routes ne valent ni 168 faits uniques ni des références approuvées. Le contrôle Work n'est pas un adaptateur d'import. A3 reste responsable du dry-run. Aucun résultat de validation métier ajouté.

Binaires locaux de la veille réutilisés, instances recréées puis détruites. SHA-256 du candidat #2 inchangé. Pas de restauration de données réelles avant accord A4 sur la référence et le protocole privé, présence des six originaux et snapshot catalogue complet. [Protocole A2](https://github.com/romuvdc-prog/mtb-setup-lab/blob/a38401089ce48dbcdf06e1c8d39ea6e94c22a4e5/docs/architecture/suspensions/M0-PROVENANCE-002.md). NO GO M1 runtime et M2. Aucune base distante sollicitée.

## Reproduction depuis la racine

Node 24, Python 3.12 avec Playwright et Chromium headless-shell déjà disponibles. CHROMIUM désigne le chemin absolu du binaire si nécessaire.

```sh
node tools/work-005/controls.mjs
python tools/work-005/browser.py
D=$(mktemp -d)
bash tools/work-night/inputs.sh "$D/in"
python -B tools/work-night/qa.py "$D/in"
```

La dernière commande requiert jsonschema 4.26.0 et retourne 1 sur le stable. Les scripts de la nuit sur cette branche suivent les nouvelles révisions. Pour reproduire la campagne du 29, utiliser b8d7ee1. Aucun workflow, coût supplémentaire, fusion, modification du produit ou de production. Prochaine preuve attendue selon A4, une séance privée sur les deux appareils. Aucun test de droits croisés HTTP ni révocation, Safari ou PWA revendiqué.
