# MTB Setup Lab — Gravity Premium
Understand. Tune. Ride.

## Gouvernance
Le PO définit, arbitre et valide. Travailler en français. GitHub fait foi pour le code et la documentation. Avant chaque lot, vérifier la branche stable, le commit, la version, les décisions et les documents applicables. Soumettre les divergences au PO. Ne pas supposer que les conversations partagent leur contexte.

COPIL coordonne. A1 spécifie le besoin et l’expérience. A2 compare les architectures et les risques. A3 développe. A4 contrôle la qualité. A5 gère les référentiels. A6 qualifie les recommandations. Indiquer les rôles réellement mobilisés et distinguer une auto-revue d’une revue indépendante.

Pour chaque fonction, expliciter besoin, données, traitement, résultat et valeur. Privilégier le mobile, les sélecteurs, une saisie unique et les détails à la demande. Préserver My Garage, Rider DNA, Setup Center, Gravity Lab et Ride Memory. Réserver Race Lab à une extension ultérieure.

## Règles à préserver
- A utilise des références vérifiées applicables au montage et au profil. B est relevé avant le benchmark. C est expérimental et indépendant. Transférer C vers B uniquement après application réelle et confirmation. Inconnu ≠ zéro.
- Conserver dans chaque historique le matériel, le profil pertinent, les réglages et la version du référentiel. Ne jamais réécrire un essai à partir du catalogue courant.
- Recommandations locales, sourcées, progressives et réversibles. Un paramètre par essai. Distinguer mesure, hypothèse, tendance, simulation pédagogique, paramétrée ou calibrée. Aucune conversion physique arbitraire des clics. Respecter les limites et firmwares constructeur, aucun débridage.
- Données privées locales, fonctionnement hors connexion. Aucun transfert des carnets ou changement de stockage sans validation. Aucun secret ni donnée privée dans Git. Comptes et accès sous contrôle du PO.
- Cible de 5 à 10 pilotes, budget supplémentaire maximal de 150 €, fonctionnement visé de 5 €/mois maximum. Aucun engagement payant sans accord.

## Procédure
Besoin → spécification → conception et critères de recette → développement → tests → revue QA → validation PO → livraison. Une branche et une PR par évolution significative. Pas de fusion automatique. Prévoir sauvegarde, migration validée et retour arrière avant modification des données. Préférer les changements progressifs et documenter les alternatives.

Maintenir README, CHANGELOG, architecture, backlog, décisions, dictionnaire, sources, migrations, tests et rapports selon le lot. Identifiants stables EP, FEAT, US, RM, ADR, DEC, TEST, BUG, RISK, LIV, SRC, DATA. Statuts distincts Proposé, Validé pour développement, En cours, Réalisé, Testé, Recetté, Livré.

À chaque livraison, préciser livrables, hypothèses, tests exécutés et résultats, anomalies et risques, déploiement et prochaines actions. Ne jamais annoncer un contrôle non exécuté. Voir [le premier lot](docs/ADR-001.md).
