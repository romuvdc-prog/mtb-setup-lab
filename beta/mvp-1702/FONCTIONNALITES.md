# Gravity Alpine · 0.17.0-rc.2 · Build 1711

Bêta restreinte, candidate à la revue A4. Comptes Google sur invitation seulement ; synchronisation privée facultative après activation explicite. Données fictives uniquement. Les données locales restent isolées des autres versions. La recette propriétaire du 1710 a déclaré 13/13 contrôles OK ; la recette avec deux comptes reste à effectuer après autorisation A4.

1. Choisis un modèle et vérifie les cinq pièces. Le Vala 2025 est proposé avec son montage de série. Remplace chaque pièce qui diffère, indique le poids équipé et choisis le ressort uniquement si tu connais la variante.
2. Dans Garage, ouvre une suspension puis Fiche constructeur. Les valeurs personnelles se trouvent dans Préparation ou montage personnalisé.
3. Dans Réglages, A regroupe les références disponibles, les cibles et les estimations. La pression du Float X est estimée au poids. Les pneus ne reçoivent pas de pression automatique.
4. C sert à préparer le premier relevé puis les essais. Sur le vélo, vérifie les valeurs, mesure le SAG. Utilise Tout sélectionner ou coche uniquement les changements réalisés. Confirmer crée un seul relevé B. Les lignes non confirmées restent en préparation. Une nouvelle pression nécessite une nouvelle mesure du SAG.
5. Le comparatif du Garage est en lecture seule. La mention Hors cible décrit un écart, sans établir de diagnostic.
6. Prépare une sortie à partir de B. Choisis le terrain puis une commune pour charger la météo, ou saisis les conditions. Enregistre ton ressenti, consulte le bilan puis l’historique.
7. Le carnet reste local par défaut. La synchronisation facultative couvre le carnet enregistré, le thème et les brouillons C par vélo après activation. Une sortie non enregistrée reste locale. Exporte le JSON et conserve les archives avant toute migration ; le JSON standard ne couvre pas toutes les préférences et brouillons. Une restauration distante exige confirmation et archive locale.

## 0.16.1 · Apparence
Profil → Apparence et thèmes. Cinq palettes dont Carbone. Choisis le fond, les cartes et l’accent par code hexadécimal ou au sélecteur. Les réglages avancés couvrent le reflet, le relief, les bordures, le zoom et le rayon. Une couleur refusée reste en aperçu. Annuler ou fermer restaure la préférence enregistrée. Réinitialiser affiche Gravity Cuivre. Enregistrer applique le choix à tous les vélos de ce navigateur. Les préférences restent séparées du fichier JSON standard et peuvent être synchronisées si la synchronisation privée est activée.

Les clics sans préconisation utilisent la moitié de la plage connue arrondie au supérieur dans les repères et le préremplissage. La colonne B ne change qu’après confirmation. Tester le Float X à 165 psi pour distinguer rebond FOX et compression à mi-course.


## Historique technique (états au moment de chaque build, non état actuel)

Origine : commit 9616be3, PR #26.

## Build 1703 — recette Google du propriétaire
Google activé dans le client pour un test de connexion sur invitation. Synchronisation et restauration distante désactivées. Aucun test OAuth réel ni recette indépendante déclarés réussis.

## Build 1704 — correctif UX OAuth
Bouton Google avec logo couleur de la documentation officielle ; action sans compte en pleine largeur. Connexion Google en recette : 401 invalid_client à diagnostiquer côté configuration. Synchronisation toujours désactivée. Aucun test navigateur déclaré réussi.

## Build 1705 — démarrage après connexion
Connexion Google réelle réussie en base le 29 décembre 2026 ; ouverture du carnet bloquée sur iPhone. Ajout de délais bornés et diagnostic local, sans suppression de données. Synchronisation distante toujours désactivée. Le test iPhone du correctif reste nécessaire.

## Build 1706
Retour OAuth isolé du démarrage : session confirmée et persistée avant navigation propre vers le carnet. Diagnostic distinct SDK, échange, persistance, redirection. Tests simulés du SDK réel ; recette iPhone restante.

## Build 1707 — synchronisation privée facultative
Activation dans Paramètres après connexion Google. Lecture et restauration du carnet existant sur un autre appareil après confirmation, archive avant restauration, révisions et conflits protégés. Données de test uniquement. Brouillon de sortie non enregistré local. Recette réelle avec deux appareils et deux identités à effectuer.

## Build 1708 — finition synchronisation
Statut commun, contraste du bouton, consentement et restauration dans un dialogue Gravity. Tests ciblés documentés dans TEST-SYNC-1708.json. Revue A4, recette mobile et isolation de deux comptes Google réels restent nécessaires avant ouverture.

## Build 1709 — correctifs A4, candidat non publié
Confirmer une copie distante exige la même révision et la même mutation après une lecture authentifiée fraîche. Si le serveur a changé, une nouvelle confirmation est nécessaire ; si la lecture échoue, aucune modification du carnet. Le statut de synchronisation reste visible dans l’accueil, les paramètres et le pied de page. L’archive locale est conservée et la synchronisation bloquée en cas de restauration partielle non récupérée. Recette avec fixtures uniquement ; aucune ouverture avant GO A4.

## Build 1710 — annulation de restauration
Annuler, Fermer ou Escape pendant le contrôle distant laisse carnet et consentement inchangés. Pendant l’archivage et la restauration locale, l’annulation est explicitement indisponible jusqu’à fin ou rollback. Aucun changement du périmètre de recette.

## Build 1711 — candidat à la revue A4
À propos, Fonctionnalités et tests et Confidentialité s’ouvrent dans un dialogue Gravity, avec fermeture et retour explicites. Le message OAuth distingue une indisponibilité signalée d’un refus/annulation non désambiguïsé ; aucune modification des règles d’accès.
