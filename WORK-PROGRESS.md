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

## Lot 2 — croisement hors ligne
Depuis la racine, bash tools/work-night/inputs.sh "$D/in" récupère les révisions publiques épinglées hors dépôt. Puis python -B tools/work-night/audit.py "$D/in" et python -B tools/work-night/test_audit.py "$D/in". Sortie détaillée à conserver localement. coverage.json ne contient que les agrégats. Lot 3 du JSON = complément documentaire LIV-A5-004.
A3 10/10 réexécutés. A2 114 routes individuelles concordantes et 20 SKU candidats, 5 conflits et 11 conditionnelles. Complément de 46 lignes, 8 codes distincts sans SKU, aucune route individuelle, 15 propriétés déjà nommées et 31 lignes sur 14 clés absentes du dictionnaire A2. Sept inconnues explicites. Trois groupes de tests dont 13 mutations et trois JSON invalides, tous rejetés comme prévu. Deux passages identiques en mémoire sur 160 clés (lot, id), aucune insertion supplémentaire. Ce sont des lignes documentaires, recoupements entre lots possibles. Aucune validation constructeur, empreinte documentaire, déduction de compatibilité, publication ou preuve ETL M3.
Reprise A2/A5 — traiter missing_rules, qualifier chaque portée et obtenir les preuves SKU/source avant nouvelle revue A4. Prochain lot Work — orchestrer les suites 1711 et consigner le premier échec historique sans modifier le produit.

## Lot 3 — suites déterministes
Relancer inputs.sh vers un chemin neuf pour inclure 1710. python -B tools/work-night/qa.py "$D/in" > "$D/qa.json" (Python 3.12.16, jsonschema 4.26.0, Node 24.24.0). 23 fichiers JSON sur les quatre arbres contrôlés, 5/5 et 32/32 synthétiques, 61/61 sync et 12/12 docs sur 1711 avec révisions 1708/1709/1710. Code retour global 1 volontairement conservé à cause de test.mjs:247 (main). Le helper floatXRebound appelé par gravity/app.js:140 renvoie 7, references().rear.lsr est absent. Une exécution diagnostique ad hoc en mémoire substituant le helper à cette assertion a atteint la fin. Le script versionné maintient la suite originale et un diagnostic séparé. A3/A4 doivent arbitrer le contrat du test, aucun changement produit. Aucun test de sessions réelles.
Prochain lot — rapport COPIL sur lectures publiques uniquement.

## Lot 4 — COPIL et nouvelle tête A5
La tête #21 f7319e2 ajoute exclusivement fox38-my26-confirmations.json. Campagne rejouée avec ce complément (lot 4 du rapport), huit lignes, zéro SKU. Totaux révisés 24 JSON, 168 clés de collecte, 114 routes individuelles, 18 similitudes de propriété uniquement, 36 sans règle. Aucune valeur technique intégrée. Même échec historique. Les résultats des lots 2/3 portent sur la révision A5 précédente.
python tools/work-night/copil.py tools/work-night/qa.json écrit le rapport Markdown sur stdout. Exécuté via REST public sans jeton, seul le statut de dépôt est dynamique. Les réserves humaines sont explicitement à requalifier. GitHub déclare trois workflows. audit-1601.yml sur qa/gravity-1601-apparence et signature-pilot.yml sur feat/gravity-signature-pilote réagissent aux pushes de leurs branches respectives, contents read, ubuntu-24.04, 12 minutes. Le premier tolère l’échec historique, le deuxième compare des versions du pilote graphique. Pages dynamique hors périmètre. Aucun dispatch, dépense ou fusion.
Reprise — transmettre les résultats à #23, #24 et A4. Ne pas exécuter M1/M2.

## Lot 5 — livraison
Contrôle des 12 fichiers des cinq premiers commits par relecture GitHub, identiques aux copies locales. replay.sh rejoué, contrôles PG positifs et qa.json identique octet pour octet, sortie 1 pour le stable. Commandes, limites et point de reprise dans [LIV-WORK-NUIT-001](LIV-WORK-NUIT-001.md). Aucun processus différé. Attendre les preuves M0 et le visa A4.

## 30 décembre • COPIL-005 • lot 1
[Mandat](https://github.com/romuvdc-prog/mtb-setup-lab/issues/23#issuecomment-8218208399). Reprise du même kit 17.12 sans téléchargement. Disponibilité confirmée avec cold.sh et smoke.sh, deux restaurations à froid, dump logique et contrôles synthétiques positifs. SHA-256 du candidat #2 inchangé. M0 réel suspendu selon M0-PROVENANCE-002 de #22, aucun visa A4 ni archive complète constatés. Aucun accès aux bases distantes. [Séance commune](tools/work-005/RECETTE.md) à relire par A4, non exécutée. Prochaine tâche indépendante — fixtures ciblées A1-R02 et Float X.

## COPIL-005 • lot 2 • A1-R02 et Float X
node tools/work-005/controls.mjs, Node 24, 18/18 sur les sources 1601 et 1711 de main 9e236a3. Le script épingle six fichiers et exécute les blocs réels setupReference et action aider dans un contexte de test avec doubles de rendu et de persistance. Aucun écran navigateur ni JWT. Première assertion trop étroite corrigée dans le test seulement pour accepter null comme absence explicite du repère sur équipement incompatible.
Les deux pressions de secours internes de preload ne sont pas injectées par aider sans source. Source vide, pression déjà saisie, modèle incompatible, limite et sources séparées testés. Aucun carnet modifié. Les deux appels preload dans chaque app.js servent à comparer un brouillon ou à construire une variable de documentation. Le rendu de documentation pneus lit a et non base. Aucun visa de conformité visuelle.
test.mjs:247 reste rouge, undefined au lieu de 7. Le chemin setupReference applique le helper distinct et alimente C à 7 pour la fixture 165 psi. Frontière de pression et modèle incompatible contrôlés. A3/A4 doivent statuer sur le contrat avant toute correction. Reprise — adapter le contrôle de concordance Work au mapping A2 002, sans produire un second adaptateur.

## COPIL-005 • lot 3 • concordance Work actualisée
Nouvelles entrées inputs.sh #21 3daf240 et #22 a384010, #24 7ec17ac inchangée. Le contrôle existant couvre les 54 routes complémentaires, chemins scopeRef par index, révisions sources positives, qualification des huit codes sans inférer de SKU, année documentaire distincte. 168 routes structurelles, aucune promotion. Le préflight A3 historique reste limité à 114 lignes. 19 mutations rejetées et trois entrées JSON invalides, 25 fichiers JSON lisibles. Suites L1 32/32, M0 synthétique 5/5, bêta simulée 61+12 réussies. Sortie globale 1 maintenue pour le test historique. A4 a communiqué le protocole #34/8218511454 et la revue #36/8218498124 pendant ce lot. Reprise — éprouver le dispatch navigateur et aligner la fiche sur ce protocole unique.

## COPIL-005 • lot 4 • 30 décembre 2026
[Rapport](LIV-WORK-005.md) et [registre unique de séance](tools/work-005/RECETTE.md) aligné sur A4. Huit scénarios navigateur Chromium réussis, deux versions et quatre cas par version. Profil navigateur jetable à chaque fois. Reprise avec A3/A4 sur preuves réelles, aucun scénario complet TEST-MULTI déclaré réussi. M0 toujours suspendu. Aucun job de fond.
