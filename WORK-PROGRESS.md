# WORK-NUIT-001 • 29 décembre 2026
Base main 9e236a358d36640093d7824bdd662d1181be7057. COPIL-003 #23/8200615731. Aucun workflow dans les quatre arbres consultés, aucun AGENTS.md trouvé. Aucun accès aux bases distantes.

## Lot 1 — environnement local
Debian 13 amd64, utilisateur ordinaire, libpq5, libicu76 et dépendances système présentes. Depuis la racine, dans un répertoire temporaire privé hors Git, définir D=$(mktemp -d), puis
```sh
bash tools/work-night/pg17.sh "$D/pg"
bash tools/work-night/cold.sh "$D/pg/usr/lib/postgresql/17/bin"
```
Paquets 17.12 identifiés via InRelease trixie 13.8 contrôlé par sqv et Packages.xz contrôlé par SHA-256. Aucune installation globale. Miroir susceptible de remplacer la version, ne pas supprimer les vérifications. Effacer le répertoire temporaire après usage.
Deux restaurations physiques synthétiques réussies, manifeste SHA-256, métadonnées ACL et policy, rollback DDL/DML, source intacte. Premier essai de visibilité RLS non concluant en mono-utilisateur privilégié, exclu de la preuve. smoke.sh prévu sur hôte acceptant les sockets Unix privés, démarrage refusé ici (Operation not permitted). Aucune preuve RLS applicative. Autotest A3 m0_verify_archive.py --selftest 5/5 synthétiques.
Bootstrap #2 confirmé blob 8b0c836cdbc427431a9a66585bd799ffd1eeabd2, SHA-256 52eb7e78c5ec70ab71eeddbcb2ab741c5b9bd11bec3695ed9170089a5880e8ee. A2/A3 doivent établir provenance, version, extensions, rôles, ACL, six statements et snapshot privés. Visa A4 du bootstrap puis double restauration réelle et comparaison avant M1. M0 incomplet, M1 runtime et M2 interdits. Aucun SQL métier exécuté.
Prochaine étape — croiser le contrat #22 et les candidats #21 avec le préflight #24.

## Lot 1b — résolution du refus de socket
La version finale de smoke.sh remplace la tentative Unix par deux instances 127.0.0.1 exclusivement (55432/55433), SCRAM avec mot de passe aléatoire par exécution, aucune écoute externe. Exécuter bash tools/work-night/smoke.sh "$D/pg/usr/lib/postgresql/17/bin". Deux essais réussis, dont un depuis ce chemin. Dump logique restauré dans la seconde instance, empreintes schéma/ACL/policy et lignes ordonnées égales. Deux rôles fictifs, lectures propres, écritures propres annulées, mises à jour croisées sans ligne et transfert refusé SQLSTATE 42501. Transaction DDL/DML annulée, empreinte identique. Ce contrôle remplace la tentative RLS mono-utilisateur, sans portée sur les politiques Gravity. Environnement disponible pour répétition, pas de validation de compatibilité avec la version distante. M0 réel reste arrêté.
