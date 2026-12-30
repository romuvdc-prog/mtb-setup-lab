# MISSION A4 — Revue indépendante ADR-SUSP-001
Version 1.0.0 | 2026-12-29 | Émetteur A2 | Destinataire A4 | Statut : à prendre en charge

## Référence et mandat
Dépôt romuvdc-prog/mtb-setup-lab, PR brouillon #22 : https://github.com/romuvdc-prog/mtb-setup-lab/pull/22
Branche architecture/suspension-universal-v0.1 ; proposition technique v0.1.0 épinglée à 7ae16c0865dd716c149d3d4317d93015de3d0b12.
Le PO a validé D1 à D7 le 29/12/2026 sans observation. ADR consolidé v0.1.1. L'approbation de l'architecture n'est pas une recette.
Examiner indépendamment les livrables de la PR, relever le SHA exact examiné au début du rapport, confronter les constats au dépôt et à Supabase en lecture seule. Ne pas simplement reprendre les conclusions A2. Ne pas modifier le code de production, la base distante ou les éditions. Ne pas fusionner la PR. Aucun abonnement ni engagement financier. Mandat PO r3 : budget initial 0 EUR et mensuel 0 EUR, critères et corrections courantes délégués ; voir DELIVERY-MINIMAL.md.

## Axes de revue
| ID | Contrôle indépendant demandé | Preuve / résultat attendu |
|---|---|---|
| REV-SUSP-01 | Normalisation, clés composites, cardinalités, identité et révision, cas hybride/électronique ; absence de duplication avec les faits historiques | Diagramme et dictionnaire cohérents ; invariants et lacunes explicités |
| REV-SUSP-02 | Contrats JSON, enveloppe, type/unité, options, limites, provenance, dépendances et AST à trois états | Validation de schéma/fixtures si possible hors production ; cas négatifs ; séparation contrôles structurels/sémantiques |
| REV-SUSP-03 | Générateur dynamique et cas Öhlins RXF36 Air/Coil, FAST Ride E/Fenix 2.0, EXT e-Storia | Aucun champ non applicable ; atelier non actionnable ; pas de valeur inventée ; exactitude constructeur déléguée à A5 |
| REV-SUSP-04 | Moteurs physique/recommandations, unités SI, géométrie, dissipation, niveaux N1/N2/N3 et calibration | Cohérence du découpage ; critères scientifiques vérifiables ; aucun mapping clic-coefficient arbitraire |
| REV-SUSP-05 | RLS, droits effectifs, schéma exposé, fonctions et privilèges, rls_auto_enable(), politiques des éditions et défauts de droits | Audit en lecture seule ; distinguer alerte advisor et risque démontré ; contrôler la proposition SQL sans l'appliquer à la base distante |
| REV-SUSP-06 | Publication validée, isolation des brouillons, immutabilité, concurrence, rollback, révocation, cache hors ligne | Scénarios positifs/négatifs et protections ; contrôle fermeture transitive des références ; beta publique |
| REV-SUSP-07 | Inventaire migrations, baseline, sauvegarde/restauration, empreintes et absence de seed brouillon public | Écarts et plan de réconciliation privé ; aucun replay automatique ; corrections à proposer seulement |
| REV-SUSP-08 | Compatibilité Gravity, thèmes, PWA, A/B/C, historique, import/export, prod/beta | Identifier version effectivement disponible et SHA ; distinguer audit statique et recette runtime ; critères TEST-SUSP-013/015/019 |
| REV-SUSP-09 | Plan de tests actualisé, testabilité, couverture négative, passage des lots M0–M7, coût et portabilité | Matrice exigences/tests, tests manquants, critères de passage, risques et hypothèses |
| REV-SUSP-10 | Revue des invariants des révisions et des droits de publication | Conditions bloquantes avant développement, garde-fous DB et vérification QA |

## Livrable demandé
Rapport LIV-A4-SUSP-001 version 0.1.0 à joindre à la PR #22 (ou lien vers rapport versionné), avec :
- Références, commit examiné, périmètre et environnement ; actions réellement réalisées et preuves.
- Tableau REV-SUSP-01 à 10 : conforme / réserve / non conforme / non vérifié, justification et liens.
- Anomalies BUG-SUSP-* et risques RISK-SUSP-* : criticité bloquante/majeure/mineure, impact, correction attendue, responsable.
- Tests exécutés, résultats et tests non exécutés séparés ; ne pas assimiler un test proposé à un test réussi.
- Avis favorable, favorable sous réserves ou défavorable, conditions de levée et recommandation GO/NO-GO pour préparer M0/M1 en staging ; pas de GO production.
- Éventuels arbitrages à soumettre au PO ; ne pas modifier D1–D7 sans justification et décision.

## Règles de passage
A2 traite les réserves avec traçabilité, A4 confirme leur levée. Une réserve bloquante ouverte interdit de passer au lot concerné. Si la revue est favorable, A2 prépare les spécifications du lot M0/M1, A3 réalise les opérations réversibles en environnement isolé gratuit après accord A4 sur le périmètre ; décisions structurantes et activation publique restent réservées au PO. A5 conserve la responsabilité des preuves techniques constructeur. Aucun changement de production. Retour du rapport à A2 et au PO/COPIL.

## Seconde revue r3
Reprendre BUG-QA-SUSP-001 à 009 sur le SHA courant. Confirmer pour chaque point levée conception / preuve à produire / réserve persistante. Vérifier en particulier le plan à 0 EUR, la capacité de réaliser M0/M1 sans environnement payant et l'absence de compromis de sécurité. Confirmer le gate G0/G1 adapté à la délégation PO ; ne pas assimiler approbation de conception et recette.
