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

## Amendement A4 S8 — critères mesurables et données attendues (proposés, non exécutés)
| Test | Fixture / attente mesurable |
|---|---|
| 001–006, 021 | fixture two-controls : exactement 2 widgets, aucune pression ; variantes synthétiques air/coil/autoéquilibrée/hybride/atelier/HBC, firmware inconnu et changement mode ; vrais 5 cas attendus d'après fiches A5, pas selon nombres seed |
| 007–009 | negative-cases.json : 100% rejets attendus ; positive : 0 accepté sur grille, null non actionnable, tous cas table vérité, unité incompatible rejetée |
| 010–012 | 0 accès interne anon/auth, DML/EXECUTE/TRUNCATE refusés, SELECT historique OK pour deux rôles, 2 concurrents => 1 promotion CAS, 0 publication brouillon/fixture ; rollback révoqué refusé |
| 013–015,019,022 | 100% IDs et valeurs historiques préservés (égalité canonique export), 0 mélange canal, 0 régression tests legacy Node/E2E ; 320/390/768px sans overflow, focus et contrastes WCAG AA ; iPhone Safari + PWA installé offline/online |
| 016–017 | cas analytique coil F=k*x et gaz PV^n constant : erreur relative <=1e-6 pour évaluations statiques synthétiques ; dt/2 vs dt/4 sur scénario lisse : variation pic déplacement <=1%, énergie mécanique non croissante en amortissement libre (tolérance numérique 0,1% énergie initiale) ; exceptions événement/contact documentées ; N2/N3 refus si données manquantes ; N3 seuil d'erreur fixé AVANT calibration par protocole, validation indépendante, jamais promesse universelle |
| 018 | toutes suggestions passent validation et preuves, aucune valeur atelier/inconnue ; une variable à la fois, valeur initiale conservée et retour arrière |
| 020 | deux exécutions ETL clone : 0 diff métier second passage, FK valides, 15/65 inchangés sans promotion, 6 hashes ledger, éditions historiques identiques |
| 023 | performance cibles V1 : release compressée <=1 MiB pour lot pilote, résolution locale p95 <=100ms sur iPhone cible (30 runs, hardware/version reportés), cache cold load sur réseau test 10 Mbps/100ms RTT p95 <=3s ; si échec, diagnostiquer et arbitrer avant publication |
| 024 | registre/closure : ajout après scellement et UPDATE/DELETE/TRUNCATE interdits ; source/option/modèle modifié => nouvelle version et digest ; ancienne édition inchangée |
| 025 | preuves A5 : matrice présence/absence/inconnue, champs critiques et séquence de gonflage sourcés, doublons/ambiguïtés bloquants |
Seuils d'ingénierie proposés à validation A4 (PO seulement si compromis structurant), non données fabricant. CI pin Node/validateur JSON Schema et dépendances, seed fixe, logs command/exit/env/SHA/durée, conservation rapport et résultats négatifs. Aucun test runtime déclaré réussi par A2. Mesurer taille releases/stockage/egress/CI/staging et comparer quotas réels ; alerte à 80% du quota gratuit et arrêt avant dépassement ; budget strict 0 EUR initial et mensuel. CI gratuite vérifiée sinon local ; aucun abonnement ni ressource facturable.
