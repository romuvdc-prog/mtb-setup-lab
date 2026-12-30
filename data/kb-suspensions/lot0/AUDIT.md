# LIV-A5-001 — Audit lot 0, v0.1.0
Date 2026-12-29. Projet Supabase lbwpjgsqmlhfpnembxvz. État: audit structurel exécuté; revue documentaire partielle; aucune publication. Base Git main 964d867ee134722da091249da5d48a406d07f0cc.
## Résultats réels
15 variantes, 65 réglages, 15 sources liées. FOX 8/34; Öhlins 3/13; FAST 3/12; EXT 1/6. 0 réglage non brouillon, 0 doublon de clé, 0 pression ressort coil, 0 commande pilote de butée incompatible (sur codes testés). 49 numériques sans bornes complètes, 3 listes sans options, 14 références fabricant absentes, 8 sources sans version.
## Audit par identifiant
| ID | Conclusion / réserve |
|---|---|
| kb-f36-26 | 120 psi confirmé; 4 commandes GRIP X2 confirmées; limites clics et cales par débattement à extraire |
| kb-f38-26 | 140 psi FLOAT/E-Bike+ confirmé, Rhythm distinct; 4 commandes GRIP X2 confirmées; limites par variante |
| kb-f40-26 | 120 psi confirmé; 4 commandes GRIP X2 confirmées; limites par variante |
| kb-floatsl-evol-26 | 350 psi confirmé; compression/levier à identifier précisément |
| kb-floatsl-nonevol-26 | 300 psi confirmé; appartenance Factory non établie; compression/levier à identifier |
| kb-floatx-26 | 350 psi confirmé; LSC et levier manquants pour Factory non-remote; vérifier remote; cales à documenter |
| kb-x2-26 | 350 psi confirmé; quatre commandes présentes; levier selon déclinaison; cales selon course |
| kb-dhx2-26 | quatre commandes confirmées; précharge absente; levier à identifier |
| kb-oh36-air | 160 mm, réf. FGMTB 3616 2011; 3 chambres annoncées, Ramp-up puis principale p.5; SAG 10–15% p.6; HSC contradictoire p.11; 15 vs 14–16 clics LSC/rebond fiche/p.13 |
| kb-oh36-coil | fiche confirme coil et hydraulique; manuel commun HSC contradictoire et 14–16 clics; vérifier ressorts, précharge et course spécifique |
| kb-oh22-dh | référence MTBM 2232 à confirmer dans variante; HSC 3 niveaux, LSC 16 clics annoncés, LSR 7 vs 6; butée élastomère; précharge et entretoises à documenter |
| kb-fenix2 | HBO interne, VDP, LSC/MSC/LSR externes, HSC interne et mode montée; plages inconnues |
| kb-ride-d | LSC/MSC/LSR externes, HSC interne, HBO interne; plages inconnues |
| kb-ride-e | levier open/flow/climb, LSR, HBO interne; plage inconnue |
| kb-estoria | manuel p.2 confirme LSC/HSC/R/HBC/LOK et précharge max 2 mm; R n'établit pas LSR spécifique; clics et positions LOK inconnus; pression du réservoir n'est pas pression du ressort |
## Registre sources / anomalies
Les 15 sources enregistrées ont été recherchées et consultées, sauf URL initiale TTX22m.2 inaccessible (équivalent régional officiel ci-dessous). Pas de contrôle exhaustif de chaque page ni extraction d'empreinte.
- FOX: https://tech.ridefox.com/bike/owners-manuals/3089/fork--2026-36mm ; https://tech.ridefox.com/bike/owners-manuals/3103/fork--2026-38mm ; https://tech.ridefox.com/bike/owners-manuals/3102/fork--2026-40mm ; https://tech.ridefox.com/bike/owners-manuals/3098/shock--2026-float-sl-and-float-x ; https://tech.ridefox.com/bike/owners-manuals/3023/shock--2026-float-x2 ; https://tech.ridefox.com/bike/owners-manuals/3090/shock--2026-dhx2 (version MY2026, consultées 2026-12-29).
- Öhlins: voir KB-FORK-INDEX; manuel 07258-07_7 [PDF](https://ohlins.com/storage/B799A00056AAEF9DE3E7BAB002F50562A6D1BA21B2998148273DF3D42E6199C0/4def7de90bca493cb2a999f99d34bdbf/pdf/media/fe3f1b241587489f98caf3f73ccd9139/OM_07258-07_7_MI_RXF36_m.2_AirCoil_TTX18.pdf), pages 5–6, 9, 11, 13 visualisées. TTX22m.2 [fiche régionale](https://www.ohlins.com/en-it/bicycle/rear-shocks/ttx22m-2-coil-tm-225x75-am) Features vs Details. Bloquer les plages conflictuelles, pas d'arbitrage arbitraire.
- FAST et EXT: liens KB-SHOCK-INDEX; pages officielles et PDF e-Storia p.2 consultés. Versions web non déclarées.
## Import vérifié
Script import-draft.sql: 8 nouvelles lignes dans gravity.donnees, nature constructeur, revision 1, brouillon; 7 limites de pression FOX, 1 débattement Öhlins. Deuxième exécution 0 insertion. checks.sql exécuté: 8 lignes, 0 non-brouillon, 0 provenance de base manquante, 0 valeur/révision invalide, 0 doublon logique sur les lignes vérifiées, 0 pression coil et 0 butée externe incompatible. Aucun changement de schéma ni UPDATE ni DELETE ni publication. Les valeurs sont corroborées à l'échelle des documents, pas validées pour production. Le script ne garantit pas les imports concurrents de différentes clés; A2 doit définir l'identité logique et la stratégie de révision.
## Handoff A2/A4
A2: vérifier contrat, historique de technologies/réglages, nombre de positions distinct des clics, accessibilité et dépendances par dimension; distinguer absence vs inconnu; source par fait et non par ensemble composite; version/empreinte des documents et conflits. Pas de modification structurelle avant validation.
A4: revoir huit insertions, exécuter checks.sql, vérifier absence d'exposition brouillon via API/RPC; contrôle des droits directs: anon/authenticated n'ont pas SELECT sur gravity.donnees, aucune vue directe trouvée; public.gravity_catalog_beta est séparée et n'a pas été modifiée. La recette applicative et la vérification exhaustive des 65 réglages restent à faire.
Collecte automatisée, dictionnaire final, normalisation globale, couverture SKU et publication non réalisés. Aucun coût supplémentaire engagé.
