# LIV-A5-AUTO-009 — Preuves de tests du lot v0.1
29/12/2026 — MANDAT-A5-002. Exécution locale isolée; aucune base distante, aucun document constructeur téléchargé par le code, aucune Action lancée.
## Environnement réel
Python 3.13.5, pdftotext 25.06.0, Git. Git clone/ls-remote impossible dans le runtime local (DNS GitHub inaccessible), d'où lecture et dépôt via le connecteur GitHub puis comparaison des blobs. Aucun achat ou installation de package Python.
- collector.py blob Git ce2da9ea5a500372791ad599a4ae8b18dfccde2e (local = GitHub).
- test_collector.py blob Git 846e4d6458173acdac300b9fcb9d433a52194b23 (local = GitHub).
- nouveau jeu FOX réel blob b7433c4e214c3f14f3208e8add90317b313e2b35 (local = GitHub).
## TEST-A5-AUTO-001 à 016 — python -m unittest -v
Sortie réelle :
```
test_ambiguous_html_unknown (test_collector.CollectorTests.test_ambiguous_html_unknown) ... ok
test_changed_doc (test_collector.CollectorTests.test_changed_doc) ... ok
test_coil_pressure (test_collector.CollectorTests.test_coil_pressure) ... ok
test_collision_preserves_original (test_collector.CollectorTests.test_collision_preserves_original) ... ok
test_cross_source_duplicate_and_conflict (test_collector.CollectorTests.test_cross_source_duplicate_and_conflict) ... ok
test_discovery_filters (test_collector.CollectorTests.test_discovery_filters) ... ok
test_html_table (test_collector.CollectorTests.test_html_table) ... ok
test_html_text (test_collector.CollectorTests.test_html_text) ... ok
test_idempotence (test_collector.CollectorTests.test_idempotence) ... ok
test_network_blocked_before_request (test_collector.CollectorTests.test_network_blocked_before_request) ... ok
test_pdf (test_collector.CollectorTests.test_pdf) ... ok
test_promotion_rejected (test_collector.CollectorTests.test_promotion_rejected) ... ok
test_resume_cli (test_collector.CollectorTests.test_resume_cli) ... ok
test_rights_missing (test_collector.CollectorTests.test_rights_missing) ... ok
test_transaction_rollback (test_collector.CollectorTests.test_transaction_rollback) ... ok
test_unknown_non_null (test_collector.CollectorTests.test_unknown_non_null) ... ok

Ran 16 tests in 3.561s
OK
```
Le PDF est une fixture synthétique générée par le test, pas un manuel constructeur. Aucun scraping ni OCR. Le test réseau vérifie le refus avant création de l'opener, pas le chemin autorisé ou la conformité complète des conditions d'utilisation.

## TEST-A5-AUTO-017 — CLI sur nouveau lot métier réel
Sur la copie locale exacte du fichier data/kb-suspensions/mvp/fox38-my26-confirmations.json :
```
{"collisions":0,"inserted":8,"repeated":0}
{"skipped":"9f0837c71a860b0da5d8e0d2984eba3e8e4dea7ec1ca5cf3aa257cced3783adc"}
{'comparable_duplicates': 0, 'comparable_value_conflicts': [], 'eligible_publication': 0, 'identity_collisions': 0, 'states': {'documented': 8}, 'total': 8}
scope_count 6
8/8 candidate rows exported, zero eligible
```
Les 8 faits sont candidats documentaires, pas des valeurs validées A4. SQLite local seulement.

## TEST-A5-AUTO-018 — audit structurel indépendant de la CLI (JavaScript/V8)
Relecture des quatre blobs exacts sur GitHub au SHA f7319e2ac3700f567d0ec64b715fc32432fe1175, audit structurel JS (pas Python sur la totalité). 196 clés distinctes (dataset,id,revision), source et localisation présentes, états compatibles, inconnues/conflits sans valeur, pression numérique et unité lorsque applicable, absence de pression ressort coil : 0 anomalie détectée sur ces assertions. Inventaire 35 URL FOX/SRAM dédupliquées, toutes verrouillées.
| Fichier | Blob | Faits | Identités |
|---|---|---:|---:|
| lot1/evidence-candidates.json | 67375966a59083807db4e4197a69d3730711cf80 | 41 | 8 |
| lot2/fox-evidence-2024-2027.json | 93cfeafaebd74a13f386c7f38556e401aba3d9e6 | 73 | 12 |
| mvp/fox-rockshox-candidates.json | 3644eca87cbba7ccb317f132988a5eb75d0f5166 | 46 | 8 |
| mvp/fox38-my26-confirmations.json | b7433c4e214c3f14f3208e8add90317b313e2b35 | 8 | 0 |
Le dry-run Python complet du corpus n'a pas été exécuté dans le runtime local: absence de checkout réseau. Workflow candidat prépare cette exécution sur fichiers du dépôt, mais n'est pas activé. Ne pas déclarer PASS Python 196/196.

## Non exécuté / risques / prochain gate
- A4 revue indépendante du code, des droits, des tests, de la sécurité réseau et de la provenance; contrôle documentaire réel des valeurs antérieures non revendiqué.
- Exécution du workflow, validation syntaxique par GitHub, reprise entre runners, fréquence planifiée et quotas effectifs non testés. Pas d'artefact, cache ou service payant engagé.
- Adaptateurs FOX/SRAM sur documents réels autorisés, tableaux complexes, PDF image, comparaison de versions, normalisation exhaustive, mapping A2 complet et validation sémantique métier à compléter.
- Le code ne prouve pas l'autorisation juridique; aucune source en mode réseau authorized. Aucun traitement de données privées ni de configurations custom. Aucun accès Supabase par le collecteur, aucune activation et aucun GO production.
Statut : réalisé / testé localement sur périmètre ci-dessus, à recetter par A4. Budget supplémentaire 0 EUR.
