# MTB Setup Lab · Gravity

[Ouvrir Gravity sur GitHub Pages](https://romuvdc-prog.github.io/mtb-setup-lab/gravity/ouvrir.html?build=1601)

## Version stable — Gravity 0.16.0 (build 1601)

Le lien ci-dessus ouvre la version stable locale, distincte de la bêta de qualification. La synchronisation privée Google/Supabase n'est pas activée dans ce canal.

**Sur iPhone** — Dans Safari, touche Partager → Sur l’écran d’accueil → Ouvrir comme app web → Ajouter. Ouvre l’icône MTB Gravity une première fois avec Internet pour mettre les photos et l’app en cache.

**Sans compte** — Le carnet est local. Si tu as déjà des essais dans Safari, utilise Sauvegarde → Exporter en JSON, puis importe la copie depuis l’app installée si ton carnet y est vide. Conserve une sauvegarde avant de supprimer l’app ou d’effacer les données. La recherche de lieux et la météo nécessitent Internet.

[![Santa Cruz Vala sur sentier](gravity/vala.webp)](https://romuvdc-prog.github.io/mtb-setup-lab/gravity/ouvrir.html?build=1601)

| Cailloux | Racines | Freinage |
| --- | --- | --- |
| ![Pierrier](gravity/t0.webp) | ![Racines](gravity/t1.webp) | ![Freinage](gravity/t2.webp) |
| **Compressions** | **Sauts** | **Gaps** |
| ![Compression](gravity/t3.webp) | ![Saut](gravity/t4.webp) | ![Gap](gravity/t5.webp) |

[Guide du garage, des essais et du radar](gravity/README.md)

La version historique à la racine conserve ses données. Utilise le lien Gravity ci-dessus pour accéder aux photos et au garage multivélo.

[Référentiel des fonctionnalités et tests](gravity/FONCTIONNALITES.md)


## Qualification MVP — état au 30 décembre 2026

- **Bêta restreinte** : 0.17.0-rc.2, build 1711, base vérifiée `9e236a358d36640093d7824bdd662d1181be7057` ; [déploiement Pages réussi](https://github.com/romuvdc-prog/mtb-setup-lab/actions/runs/52600654984). Deux pilotes Google autorisés au maximum. Données fictives uniquement pendant la recette. Ce canal ne constitue pas une ouverture générale ni une version v1.0.0.
- **Recette** : [matrice MVP A1](https://github.com/romuvdc-prog/mtb-setup-lab/issues/36), 14 exigences / 42 sous-contrôles : 3 validations ciblées, 28 preuves techniques ou historiques, 1 implémentation sans preuve suffisante, 10 portes bloquées. Ces nombres ne sont pas un taux de réussite. [Qualification A4](https://github.com/romuvdc-prog/mtb-setup-lab/pull/34#issuecomment-8200742465) : isolation réelle et non-régression à démontrer. Stable : assertion FLOAT X `test.mjs:247` en échec selon le rapport Work, contrat à qualifier ; pas de défaut interface déduit de cette seule assertion.
- **Référentiel** : [collecte A5](https://github.com/romuvdc-prog/mtb-setup-lab/pull/21), [contrat A2](https://github.com/romuvdc-prog/mtb-setup-lab/pull/22), [préparation A3](https://github.com/romuvdc-prog/mtb-setup-lab/pull/24). 168 entrées candidates, 28 identités (20 SKU FOX et 8 codes modèles RockShox) rapportées ; aucune promotion de ces candidats. Les valeurs inconnues, conflictuelles et non applicables ne sont pas des recommandations. Restauration réelle M0 et gates suivants non franchis. [Collecteur expérimental hors ligne](https://github.com/romuvdc-prog/mtb-setup-lab/pull/35), non publié.
- **Pilotage** : [issue COPIL #23](https://github.com/romuvdc-prog/mtb-setup-lab/issues/23). Gel du périmètre et du design, budget strict 0 EUR initial et mensuel. Revue indépendante A4 puis décision finale PO avant livraison. Ne pas fusionner les anciennes branches ou rejouer les migrations sans autorisation applicable.

Les statuts et preuves d'avancement évoluent dans le registre COPIL ; cette section est un instantané daté et non une annonce de livraison.
