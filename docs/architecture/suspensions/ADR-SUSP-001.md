# ADR-SUSP-001 — Référentiel universel des suspensions
Version 0.1.1 — révision 3 | 2026-12-29 | A2 | D1–D7 validées par le PO ; amendements A4 traités en conception, re-revue indépendante A4 requise ; budget strict 0 EUR.
Base : main 964d867ee134722da091249da5d48a406d07f0cc. Supabase PostgreSQL existant, PWA Gravity Signature.
Aucun déploiement, changement SQL distant ni publication de catalogue dans ce lot.

## Décisions
- D1 : composition d'instances de technologies par révision de variante, plutôt qu'une ligne par marque ou par combinaison de technologies. Catalogue de types extensible par données, vocabulaire sémantique stable. Une nouvelle capacité connue ne nécessite aucun code frontend. Un nouveau type de widget ou de modèle physique inconnu nécessite un module et des tests.
- D2 : distinguer fait (caractéristique), mesure (observation du pilote), commande (possibilité matérielle), valeur de commande (état constaté), valeur usine et guide constructeur (valeurs conditionnelles). Ne jamais confondre pression cible et mesure. Un maximum de sécurité n'est pas une plage recommandée. Les valeurs d'une commande sont propres à la variante et à sa révision.
- D3 : PostgreSQL normalisé pour identités, relations et intégrité; JSONB pour AST conditionnel versionné, paramètres spécifiques structurés et instantanés immuables. Pas d'EAV libre pour les commandes, pas de SQL/JS exécutable en données.
- D4 : garder gravity privé et les publications v1 existantes inchangées. Nouveau contrat suspension v1 sur tables de snapshots validés distinctes; canal et pointeur explicites; pas de lecture directe des tables de travail.
- D5 : moteur de domaine pur, local, injection d'un snapshot validé. Séparer rendu et résolution de capacités, validation, règles et physique. Pas de coefficients inventés à partir des clics.
- D6 : déploiement progressif en bêta derrière un flag, puis production après QA/PO. Données privées locales, historique épinglé, pas de compte obligatoire, thème actuel intact.
- D7 : migrations déjà appliquées archivées sans réexécution; pas de fichier seed brouillon dans ce dépôt public sans arbitrage explicite; corrections proposées hors répertoire automatique. Réconciliation préalable d'un historique complet et baseline de restauration.

## Architecture logique et données
Voir data-model.md, contract.schema.json, release.schema.json, implementation.md, audit-and-release.md, security-proposal.sql, test-plan.md et A4-REVIEW-BRIEF.md. Les livrables sont amendés par la révision 2 ; voir A4-RESPONSE.md (S1–S9), semantic-contract.md, publication-protocol.md, legacy-migration.md et ddl-candidate.sql. En cas d'ambiguïté, les règles normatives de la révision 2 priment sur v0.1.0 ; la révision 3 (DELIVERY-MINIMAL.md) prévaut pour budget, organisation, moyens de réalisation et délégation. Types de ressort et sous-chambres comme instances liées parent/enfant; hydraulique par circuit; butée mécanique, élastomère, hydraulique fixe ou réglable; électronique et semi-actif par nouvelles capacités et conditions firmware. Une chambre autoéquilibrée peut exister sans commande. Une commande d'atelier n'est pas présentée comme action pilote. Aucun champ non applicable n'est généré. Donnée manquante = unknown, jamais zéro, milieu de course ou plage générique. Mode saisie historique distinct et non recommandant.

## Registre des arbitrages PO

Décision explicite reçue le 29 décembre 2026 sur la proposition ADR-SUSP-001 v0.1.0 (commit 7ae16c0865dd716c149d3d4317d93015de3d0b12). Aucune observation complémentaire. Les sept principes ci-dessus sont approuvés sans réserve exprimée par le PO.

| ID | Arbitrage | Statut |
|---|---|---|
| D1 | Composition des suspensions par instances de technologies | Validé PO |
| D2 | Séparation des commandes, caractéristiques, mesures et préconisations | Validé PO |
| D3 | Modèle PostgreSQL relationnel avec révisions immuables | Validé PO |
| D4 | Publication par éditions validées, schéma interne privé | Validé PO |
| D5 | Moteur physique et recommandations indépendants du frontend | Validé PO |
| D6 | Migration progressive en conservant Gravity Signature | Validé PO |
| D7 | Réconciliation sécurisée des migrations et maintien des données brouillon hors publication | Validé PO |

## Portée de la décision et points de passage

La validation des principes n'est pas une validation des données A5, du schéma SQL exécutable, du code, des tests ou de la recette. Elle n'autorise ni fusion de la PR #22, ni déploiement, ni changement Supabase, ni publication. Le PO demande explicitement de ne pas modifier la production.

- G1 : D1–D7 validés PO — franchi.
- G2 : revue A4 réalisée sur v0.1.0, favorable sous réserves ; 5 P0 et 4 P1. Re-revue indépendante de la révision 2 attendue, aucune clôture déclarée par A2.
- G3 : A4 confirme la levée des P0 en conception et la possibilité de préparer M0/M1 isolés à 0 EUR ; les corrections non structurantes sont déléguées par le PO. Aucun GO A3 intégré avant cette re-revue. P1 à lever avant lot concerné/publication ; arbitrage PO uniquement pour décision structurante.
- G4 : spécifications détaillées, tests A3 et validation documentaire A5 ; revue QA et recette sur staging/bêta autorisée.
- G5 : autorisation explicite PO de fusion/déploiement et promotion d'édition, avec rollback et contrôles prévus.

Le PO fixe désormais RM-SUSP-BUDGET-001 : budget initial 0 EUR et budget mensuel 0 EUR, aucun engagement facturable. Les anciennes enveloppes sont annulées. Voir DELIVERY-MINIMAL.md pour trois lots, conditions de gratuité à vérifier et délégation. Aucun changement de production. A5 confirme toutes les capacités et valeurs ; aucun chiffre illustratif n'est une prescription constructeur.

## Historique
- v0.1.0 : proposition A2, revue et arbitrages demandés.
- v0.1.1 : enregistrement D1–D7 validés par le PO, sans changement des principes ni des contrats techniques ; mandat A4 préparé. Aucune action sur la production.

- v0.1.1 révision 2 : réponse individuelle aux neuf observations A4 (commentaire 8181492776), contrats prépublication et tests amendés ; DDL noyau candidate non exécutée. Voir A4-RESPONSE.md. Aucun changement de production.

- v0.1.1 révision 3 : mandat PO du 29/12/2026, 0 EUR initial/mensuel, maintien D1–D7, réalisation minimale et arbitrages structurants seulement ; neuf réponses r2 conservées, aucune clôture A4 présumée. Re-revue demandée sur le nouveau SHA.
