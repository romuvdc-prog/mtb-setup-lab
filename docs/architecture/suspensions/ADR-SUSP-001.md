# ADR-SUSP-001 — Référentiel universel des suspensions
Version 0.1.0 | 2026-12-29 | A2 | PROPOSÉ — validation PO et revue A4 requises.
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
Voir data-model.md, contract.schema.json, implementation.md, audit-and-release.md, security-proposal.sql, test-plan.md. Types de ressort et sous-chambres comme instances liées parent/enfant; hydraulique par circuit; butée mécanique, élastomère, hydraulique fixe ou réglable; électronique et semi-actif par nouvelles capacités et conditions firmware. Une chambre autoéquilibrée peut exister sans commande. Une commande d'atelier n'est pas présentée comme action pilote. Aucun champ non applicable n'est généré. Donnée manquante = unknown, jamais zéro, milieu de course ou plage générique. Mode saisie historique distinct et non recommandant.

## Arbitrages PO
Valider D1-D7, en particulier modèle versionné, accès public par édition validée, conservation locale et coût nul supplémentaire visé (quotas actuels à confirmer avant tout engagement), puis autoriser migrations en environnement de test uniquement. A4 valide sécurité et recette avant passage prod. A5 confirme toutes les capacités et valeurs, aucune de ce dossier ne constitue une prescription constructeur.
