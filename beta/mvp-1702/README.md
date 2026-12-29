# Démonstration publique Gravity 1702

Copie isolée du commit 9616be3 (PR #26). OAuth et synchronisation neutralisés, clés locales séparées, catalogue public édition 1. Données fictives uniquement. Ne pas utiliser pour des comptes réels. La production /gravity/ et les PR de développement restent intactes. Les tests navigateur de cette copie ne sont pas exécutés à ce stade.

## Build 1703 — recette Google
Activation du bouton Google uniquement, avec la configuration publique de recette reprise de la PR #26. Aucun accès aux carnets distants : verrou client et approbation par UUID toujours absente. Aucun secret ajouté, aucun changement de production. Les espaces locaux restent distincts et les données de démonstration sont conservées. Les imports de modules conservent leurs identifiants 1702 pour éviter les doubles instances ; le cache Service Worker est versionné 1703. Tests OAuth réels et recette indépendante non exécutés. Ne pas inviter d’autres pilotes avant validation.
