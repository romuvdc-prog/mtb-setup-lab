# LIV-WORK-NUIT-001 — Gravity • 29 décembre 2026

[Mandat COPIL-003](https://github.com/romuvdc-prog/mtb-setup-lab/issues/23#issuecomment-8200615731) · [Suivi](WORK-PROGRESS.md) · [COPIL](tools/work-night/COPIL.md) · [Tests](tools/work-night/qa.json) · [Couverture](tools/work-night/coverage.json)

**Outillage PostgreSQL local opérationnel. M0 réel incomplet. M1 runtime, M2, publication et fusion restent bloqués.** Aucun appel à une base distante, aucune invitation, édition de produit ou dépense. Coût additionnel 0 € initial et mensuel. Durée de vie des instances limitée à la commande. Aucun job lancé dans Actions, aucune tâche différée. Les trois workflows répertoriés sont analysés dans le suivi.

## Preuves et décisions

| Lot | Exécution et limites |
|---|---|
| [Environnement](https://github.com/romuvdc-prog/mtb-setup-lab/commit/2dbc66a5614b64aaf798b0130ccf92cd0ac5e101) | PostgreSQL natif 17.12. Deux copies à froid depuis une source fictive arrêtée, fichiers comparés par SHA-256 avant démarrage, métadonnées et rollback, source inchangée. Le mode mono-utilisateur ne qualifie pas les droits effectifs. |
| [Serveurs isolés](https://github.com/romuvdc-prog/mtb-setup-lab/commit/4642498703d64aa9212b256fd56d2604cd5ae30a) | Socket Unix refusé. Deux instances temporaires sur boucle locale SCRAM. pg_dump et pg_restore, empreintes schéma et données identiques. Deux rôles fictifs ne voient et ne modifient que leur ligne, transfert de propriété refusé dans les deux sens. Retour arrière DDL et DML synthétique vérifié. Aucun script SQL A2/A3 exécuté. |
| [Correspondances](https://github.com/romuvdc-prog/mtb-setup-lab/commit/a86aaf5bb289a1aaaeb3d4ade7b112e376d7d121) et [actualisation](https://github.com/romuvdc-prog/mtb-setup-lab/commit/635b376b8b09643712b592fff613bc79cc144cff) | 168 lignes de collecte dont 114 routées individuellement, 18 avec propriété connue seulement, 36 réparties sur 14 clés sans règle. 20 SKU candidats et 8 codes modèles, aucun rapprochement automatique. 5 conflits, 15 conditionnelles, 7 inconnues. 45 entrées de sources sans empreinte documentaire, doublons de documents possibles. Contrôle de présence et cohérence, aucune certification documentaire. Seconde passe en mémoire sans ajout, aucune preuve d’idempotence SQL M3. |
| [Suites](https://github.com/romuvdc-prog/mtb-setup-lab/commit/8a85c1ee8dd6eec5352652ee14e6934f9ce555b9) | Dernière campagne sur 24 fichiers JSON, 13 mutations et 3 entrées JSON invalides rejetées. A3 10/10, L1 32/32, vérificateur synthétique 5/5, bêta 1711 sync 61/61 et docs 12/12. Ces simulations ne clôturent ni BUG-AUTH-003 ni TEST-MULTI-01..07. Aucun test iPhone réel cette nuit. |
| Stable 1601 | Échec reproductible [test.mjs ligne 247](https://github.com/romuvdc-prog/mtb-setup-lab/blob/9e236a358d36640093d7824bdd662d1181be7057/test.mjs#L247). Le test attend 7 sur references().rear.lsr, champ absent. Le calcul délégué dans [app.js](https://github.com/romuvdc-prog/mtb-setup-lab/blob/9e236a358d36640093d7824bdd662d1181be7057/gravity/app.js#L140) donne 7 pour la fixture via le helper. A3/A4 doivent confirmer le contrat attendu. Aucune conclusion de défaut de l’interface à partir de cette seule assertion. |

## Reproduire et reprendre

Debian 13 amd64, utilisateur non privilégié, bibliothèques PostgreSQL système, curl, tar, dpkg-deb, Bash, Node 24, Python 3.12 et jsonschema 4.26.0. Les deux premières commandes bash téléchargent uniquement les archives publiques épinglées. Utiliser un répertoire neuf et des entrées de confiance. Ne fournir aucun dump réel à ces scripts.

```bash
D=$(mktemp -d)
W=tools/work-night
bash "$W/pg17.sh" "$D/pg"
bash "$W/inputs.sh" "$D/in"
bash "$W/replay.sh" "$D/in" "$D/pg/usr/lib/postgresql/17/bin" >"$D/qa.json"
# La suite stable entraîne actuellement le code 1. Examiner stderr et le JSON.
python -B "$W/audit.py" "$D/in" >"$D/review.json"
python "$W/copil.py" "$D/qa.json" >"$D/COPIL.md"
```

Dernier replay exécuté, empreintes et agrégats conformes, QA identique à la sortie versionnée, code 1. COPIL utilise l’API publique GitHub en lecture, sans jeton. Les listes et têtes sont actualisées, les décisions nécessitent une relecture. Le détail des lignes reste local. Supprimer le répertoire temporaire après revue.

1. A2/A3 doivent comparer la provenance du [bootstrap candidat](https://github.com/romuvdc-prog/mtb-setup-lab/blob/abab4f254732ce81ed4a7454c5641dbaf5ceed6e/supabase/migrations/202612280001_catalogue.sql) avec l’historique, les rôles, extensions, versions, ACL et DDL normalisée. SHA-256 candidat dans WORK-PROGRESS.md. A4 doit approuver indépendamment la référence. Le hash calculé ne vaut pas visa.
2. Sur un poste privé approuvé et compatible, réunir les six entrées originales et le snapshot hors Git. Utiliser le vérificateur existant de #24 avec le manifeste et le hash approuvé. Si une pièce manque, arrêter. Deux restaurations réelles distinctes et comparaison des FK, comptes, ACL, éditions et empreintes avant décision A4 sur M1. BUG-QA-SUSP-010 reste à confirmer en exécution autorisée. Aucun M2 anticipé.
3. En parallèle, A2/A5 traitent les clés de coverage.json et les risques de chevauchement documentaire. A3/A4 poursuivent la recette restreinte sur 1711. Aucun arbitrage PO nouveau identifié. Le GO final reste réservé au PO.
