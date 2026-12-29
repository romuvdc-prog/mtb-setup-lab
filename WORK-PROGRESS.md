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
