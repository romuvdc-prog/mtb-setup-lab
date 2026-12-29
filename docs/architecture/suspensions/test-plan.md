# Plan de tests et critères d'acceptation — v0.1.0
Statut : proposés, NON EXÉCUTÉS (audit lecture seule séparé).
| ID | Test | Attendu |
|---|---|---|
| TEST-SUSP-001 | Ajouter variante synthétique 2 commandes connues par data seulement | exactement 2 contrôles, aucun diff code frontend |
| TEST-SUSP-002 | Cas A RXF36 Air | commandes vérifiées, autoéquilibrage sans champ négatif indépendant |
| TEST-SUSP-003 | Cas B RXF36 Coil | aucune pression/cales air, ressort et précharge selon access |
| TEST-SUSP-004 | Cas C FAST Ride E | seules commandes documentées par A5 |
| TEST-SUSP-005 | Cas D FAST Fenix 2.0 | aucun paramétrage atelier actionnable par pilote |
| TEST-SUSP-006 | Cas E EXT e-Storia | HBC uniquement si instance réglable attestée; LOK et autres commandes sourcées |
| TEST-SUSP-007 | Bornes, pas, unités, options, zéro, null | validation commune, pas de défaut inventé, conversions réversibles |
| TEST-SUSP-008 | Conditions inconnues, cycles, injection HTML/AST, dépendance croisée | rejet ou blocage sûr, aucune exécution arbitraire |
| TEST-SUSP-009 | Mauvais millésime/config/firmware | aucun conseil incompatible; demande d'identification |
| TEST-SUSP-010 | RLS et ACL anon/auth sur gravity, DML éditions, EXECUTE event function | accès interdit; SELECT public historique OK; trigger DDL staging fonctionne |
| TEST-SUSP-011 | Publication brouillon, preuve manquante, dépendance non validée, digest incohérent | transaction refusée, pointeur inchangé |
| TEST-SUSP-012 | Deux publications concurrentes, rollback, offline | atomicité, cache vérifié, aucun mélange de révisions |
| TEST-SUSP-013 | Import legacy, réimport, garage multivélo, A/B/C, essais | idempotence, valeurs/historique préservés, ambiguïtés archivées |
| TEST-SUSP-014 | Contrat major inconnu et panne API | cache compatible/legacy explicite, pas de crash |
| TEST-SUSP-015 | UI 320/390/768 px, clavier, lecteur écran, thèmes et contraste | réutilisation tokens et composants, aucun débordement/contraste insuffisant |
| TEST-SUSP-016 | Physique coil statique, gaz polytropique, dissipation, convergence | cas analytiques, bilan énergie, unités cohérentes, seuils spécifiés avant exécution |
| TEST-SUSP-017 | Paramètres manquants, clics sans dyno, calibration hors plage | N1 explicite ou refus N2/N3; pas de conversion inventée |
| TEST-SUSP-018 | Reco limites, atelier, dépendances | proposition seulement compatible, réversible, une variable, provenance |
| TEST-SUSP-019 | Legacy prod/beta URLs et payloads inchangés | empreintes pré/post, tests smoke navigateur + PWA iPhone physique |
| TEST-SUSP-020 | Seed et migrations baseline restaurée | comptages, checks FK, rapprochement hashes, pas de double application |
| TEST-SUSP-021 | Variante hybride/électronique synthétique | composition extensible, type inconnu fail closed |
| TEST-SUSP-022 | Historique après nouvelle révision et rollback | révision et moteur épinglés, mesures intactes |
A3 : unit JS/TS (moteur et AST, sans DOM), integration SQL sur copie locale (pgTAP ou assertions), E2E Chromium/WebKit, test iPhone QA. A4 : exécuter indépendamment et conserver logs, captures, version/commit, observations, BUG/RISK, critères. A5 fournit preuves et exactitude. PO valide les décisions puis la recette, aucune promotion avant validation.
