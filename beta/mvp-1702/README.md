# Démonstration publique Gravity 1702

Copie isolée du commit 9616be3 (PR #26). OAuth et synchronisation neutralisés, clés locales séparées, catalogue public édition 1. Données fictives uniquement. Ne pas utiliser pour des comptes réels. La production /gravity/ et les PR de développement restent intactes. Les tests navigateur de cette copie ne sont pas exécutés à ce stade.

## Build 1703 — recette Google
Activation du bouton Google uniquement, avec la configuration publique de recette reprise de la PR #26. Aucun accès aux carnets distants : verrou client et approbation par UUID toujours absente. Aucun secret ajouté, aucun changement de production. Les espaces locaux restent distincts et les données de démonstration sont conservées. Les imports de modules conservent leurs identifiants 1702 pour éviter les doubles instances ; le cache Service Worker est versionné 1703. Tests OAuth réels et recette indépendante non exécutés. Ne pas inviter d’autres pilotes avant validation.

## Build 1704 — correctif visuel de connexion
BUG-UX-002 / BUG-UX-003 : bouton Google blanc, logo couleur fourni par la documentation Google (URL officielle, chargement réseau, texte conservé si indisponible), action locale pleine largeur et suppression du paragraphe vide. Style limité à la boîte de connexion. Aucun changement de compte, de règles RLS, de flux PKCE ou de synchronisation. BUG-AUTH-001 (401 invalid_client) reste à résoudre dans la configuration du client OAuth. Contrôles statiques uniquement ; recette navigateur et OAuth réel non exécutés.

## Build 1705 — ouverture du carnet après OAuth
Recette réelle du 29/12/2026 : OAuth Google, hook et échange de code réussis (HTTP 200) ; compte créé et confirmé. BUG-AUTH-002 : écran d’ouverture bloqué, cause exacte côté navigateur non démontrée. Attentes Auth et IndexedDB bornées ; diagnostic de démarrage et relance non destructive ; conservation des paramètres de retour jusqu’à l’échange ; versionnement uniforme du graphe des modules ; en cas d’échec du stockage du compte, arrêt sans bascule silencieuse vers un carnet invité. Aucun changement de clés de stockage, de droits, de synchronisation ou de production. Tests ciblés avec doubles de test, recette réelle iPhone à effectuer.

## Build 1706 — retour OAuth séparé du carnet
BUG-AUTH-002 : échanges serveur HTTP 200 réitérés le 29/12/2026 à 16h33 ; diagnostic iPhone AUTH-CALLBACK. Cause exacte Safari non reproduite. Le bootstrap attend l’initialisation explicite du compte avant d’importer l’application ; plus d’attente au niveau du module compte, ni de chargement indépendant du thème. Le callback vérifie la session reçue et sa persistance, puis effectue une nouvelle navigation sans code OAuth. En cas d’échec, aucun carnet ne démarre. Le SDK fourni et les clés de stockage restent inchangés ; aucune configuration serveur ou droit modifié, synchronisation toujours verrouillée. Tests du SDK réel avec réseau et navigateur simulés ; recette Safari réelle obligatoire.

## Build 1707 — synchronisation privée (recette propriétaire)
Périmètre : carnet enregistré (profil, garage multiple, historique, A/B/C enregistré, brouillons C par vélo et thème). Brouillon de sortie non enregistré : local seulement. Activation explicite, contrôle serveur par UUID approuvé et RLS, révision optimiste, reprise réseau, restauration sur demande avec archive locale exportable. Aucun écrasement automatique en cas de conflit. Aucun changement de clés locales ni de production. Données fictives uniquement. Tests SQL hébergés avec deux identités fictives, rollback vérifié ; 7 scénarios de logique client avec doubles, pas de recette multi-appareils réelle. Revue A4 requise avant ouverture à d’autres pilotes.

## Build 1708 — stabilisation de la recette privée
BUG-SYNC-001 : états du bouton de synchronisation basés sur les tokens du thème, sans survol sombre. BUG-SYNC-002 : statut du journal partagé entre paramètres, onboarding et pied de page, état hors ligne/conflit, archive affichée si disponible. UX-SYNC-003 : consentement et restauration via dialogue intégré, annulation sans écriture ; contrôle de la révision confirmée. Aucune nouvelle fonctionnalité, aucun changement de clés locales ni de schéma/production. 11 contrôles ciblés (doubles de test et vérifications statiques) ; tests RLS transactionnels avec deux identités fictives, dont révocation ; rollback confirmé : 0 comptes de test, 1 carnet existant, 1 pilote approuvé. Recette Safari, contrastes rendus et deux identités Google réelles non testés. Revue indépendante A4 avant fusion/publication ; données fictives uniquement.

## Build 1709 — correctifs ciblés A4, NON PUBLIÉ
BUG-SYNC-004 : contrôle distant authentifié juste avant restauration, révision et mutation liées à la confirmation ; archive vérifiée, CAS du carnet, rollback local si échec, blocage persistant de la synchronisation si restauration interrompue. BUG-SYNC-002 : statut/live regions préservés dans l’onboarding, états du journal cohérents. Aucun changement de schéma, de clés locales ni de production ; aucun élargissement de la recette. GO A4 requis.

## Build 1710 — BUG-SYNC-005, candidat NON PUBLIÉ
Annuler, Fermer et Escape restent opérationnels pendant la vérification distante ; un jeton annule la confirmation avant toute écriture. À partir du premier écrit local, commandes désactivées et Escape neutralisé jusqu’à fin ou rollback. Aucun changement de fonctionnalité, de stockage ou de schéma. Revue A4 obligatoire.

## Build 1711 — candidat à la revue A4
BUG-UX-004/BUG-DOC-001 : documentation et confidentialité intégrées, version et périmètre actualisés. BUG-AUTH-003 : libellés de retour OAuth clarifiés sans changer l’accès. Aucun changement de stockage, de synchronisation, de schéma ou de droits. Aucun déploiement avant GO A4.
