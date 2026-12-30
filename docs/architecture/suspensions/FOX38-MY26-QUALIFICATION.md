# LIV-A2-SUSP-QUAL-003 — Qualification FOX 38 MY2026 (8 preuves de groupe)
30/12/2026 | COPIL-005 | A2 | complément de a384010, pas de révision du contrat public ni de nouvelle fonctionnalité.
 
## Objet
A4, [LIV-QA-KB-005](https://github.com/romuvdc-prog/mtb-setup-lab/pull/21#issuecomment-8218486095), a confirmé 8/8 concordances documentaires, uniquement au niveau groupe. A2 conserve les 168 routes et le statut brouillon d'A5, et propose une couche de qualification hors ligne pour ces huit enregistrements (lot 4, SHA source 3daf2402734a8ed4a7e5e65a9983b063f04bfb9d). Cette couche est une spécification de préparation, pas un AST public validé ni un rapprochement matériel. Les 160 autres enregistrements ne sont pas validés par cet avis. Aucun inventaire des deux montages disponible dans les références consultées.
 
## Règles de qualification
| Groupe | Conditions structurées proposées | Destination / garde-fou |
|---|---|---|
| Deux plafonds air | Marque, famille, année, SKU prouvé, ressort d'origine exact et applicabilité attestée ; Rhythm distinct de FLOAT / FLOAT E-Bike+ ; aucune extension automatique à Rhythm E-Bike+ | Limite de sécurité, jamais pression cible ; contexte thermique documenté séparément, ne permet jamais de dépasser un plafond |
| SAG | Même identité exacte, ressort air original applicable ; pilote équipé, compression ouverte, course totale de la fourche | Guide de mesure, pas commande ; pas d'activation avant extension de contrat et tests A4 |
| Deux départs compression | Cartouche GRIP X ou GRIP X2 réellement montée, accès et bornes exacts, origine/sens attestés | Deux circuits séparés ; aucune déduction des bornes ni conversion en coefficient physique |
| Trois départs rebond | Cartouche GRIP / GRIP X / GRIP X2 réellement montée, tranche de poids native et masse de référence qualifiées, pression réelle et applicabilité documentées | GRIP/GRIP X : rebond générique ; GRIP X2 : LSR/HSR distincts. Aucune interpolation, extrapolation ni choix automatique des bornes de tranche ambiguës |
 
Le fichier fox38-my26-qualification.json encode les conditions typées de staging et références aux champs sources ; pas de valeurs de réglage recopiées. Une chaîne identique n'est pas une preuve d'applicabilité : manufacturerRef connu doit être associé à la preuve A5/A4, aucune jointure SKU automatique. Les drapeaux de vérification ne sont pas renseignables par un utilisateur pour obtenir une recommandation. Les conditions U (inconnues) bloquent, F exclut ; T n'autorise ni action ni publication. Les informations de mesure ou mode sont des préconditions de procédure/guide, pas toutes des conditions d'affichage.
 
## Confirmation et déduplication
Sur les huit lignes, un recoupement explicite a été identifié avec le lot 2 : fox38-26:float:max et fox:38:2026:FLOAT_E-Bike+_or_FLOAT:pressure_max, même URL de notice, même valeur/unité. Rapprochement **candidat** : conserver deux identifiants de collecte, une seule valeur métier après preuve de portée/convention et version source identiques ; ne pas compter deux sources indépendantes. Les sept autres lignes n'ont pas de correspondant évident sur les propriétés MY2026 vérifiées du lot 2 ; cela ne prouve pas leur nouveauté dans tout le référentiel.
 
Une clé métier ne doit être créée qu'après résolution exacte : (variantId, revision, attribut versionné, instance/circuit, nature, convention native, contexte canonique, unité). Plusieurs preuves peuvent appuyer la même clé ; valeurs divergentes => conflit bloquant, jamais dernier import gagnant. Clé de collecte (dataset, recordId, revision) distincte ; mêmes octets = idempotence de collecte, pas déduplication métier. Documents : URL et version identifiées, digest absent sur lot 4 ; identité de fichier et indépendance de source non prouvées. A5 complète la preuve reproductible et valide le périmètre, A4 confirme.
 
## Contrôles A2 et suite
18 cas synthétiques sur l'oracle des prédicats : types stricts, année/ressort/cartouche incompatibles, SKU/pression manquants, tranche hors domaine et frontière non qualifiée, unité erronée ; 6 assertions structurelles. Tous passent ; voir fox38-my26-qualification-checks.json. Les entrées de test ne constituent pas des réglages. Oracle limité, non validateur de production. A3 peut reprendre les règles en dry-run hors ligne, sans importer ni activer ; A4 revoit la portée et les cas négatifs ; A5 confirme la nomenclature native (notamment Rhythm E-Bike+), la masse de référence et les limites de circuits. COPIL centralise l'inventaire anonymisé, aucune demande dupliquée au PO.
 
M0 : dernier rapport Work 98bb090 confirme outillage gratuit réutilisable mais aucune restauration réelle ; aucun visa A4 bootstrap ni archive privée complète reçu. Ne pas répéter les tests synthétiques Work, maintenir NO GO M1 runtime/M2/import distant. Aucune modification de production, budget 0 EUR.
