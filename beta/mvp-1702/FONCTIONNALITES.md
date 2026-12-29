# Gravity Alpine · 0.17.0-rc.2 · Démonstration publique

Cette copie du build 1702 fonctionne en mode local exclusivement. Les comptes et la synchronisation sont désactivés. Utiliser uniquement des données fictives ; ne pas importer de carnet personnel. Les données de démonstration sont isolées des autres versions par des clés dédiées.

# Gravity Alpine · 0.17.0-rc.2

1. Choisis un modèle et vérifie les cinq pièces. Le Vala 2025 est proposé avec son montage de série. Remplace chaque pièce qui diffère, indique le poids équipé et choisis le ressort uniquement si tu connais la variante.
2. Dans Garage, ouvre une suspension puis Fiche constructeur. Les valeurs personnelles se trouvent dans Préparation ou montage personnalisé.
3. Dans Réglages, A regroupe les références disponibles, les cibles et les estimations. La pression du Float X est estimée au poids. Les pneus ne reçoivent pas de pression automatique.
4. C sert à préparer le premier relevé puis les essais. Sur le vélo, vérifie les valeurs, mesure le SAG. Utilise Tout sélectionner ou coche uniquement les changements réalisés. Confirmer crée un seul relevé B. Les lignes non confirmées restent en préparation. Une nouvelle pression nécessite une nouvelle mesure du SAG.
5. Le comparatif du Garage est en lecture seule. La mention Hors cible décrit un écart, sans établir de diagnostic.
6. Prépare une sortie à partir de B. Choisis le terrain puis une commune pour charger la météo, ou saisis les conditions. Enregistre ton ressenti, consulte le bilan puis l’historique.
7. Le carnet reste local. Exporte ta sauvegarde JSON avant de changer de navigateur ou de site. Une restauration remplace les données locales après confirmation. Les brouillons C sont propres au navigateur et au vélo, hors fichier de sauvegarde.

## 0.16.1 · Apparence
Profil → Apparence et thèmes. Cinq palettes dont Carbone. Choisis le fond, les cartes et l’accent par code hexadécimal ou au sélecteur. Les réglages avancés couvrent le reflet, le relief, les bordures, le zoom et le rayon. Une couleur refusée reste en aperçu. Annuler ou fermer restaure la préférence enregistrée. Réinitialiser affiche Gravity Cuivre. Enregistrer applique le choix à tous les vélos de ce navigateur. Les préférences sont séparées du carnet JSON et de Supabase.

Les clics sans préconisation utilisent la moitié de la plage connue arrondie au supérieur dans les repères et le préremplissage. La colonne B ne change qu’après confirmation. Tester le Float X à 165 psi pour distinguer rebond FOX et compression à mi-course.


Les tests OAuth réels et la recette physique restent à effectuer. Source : commit 9616be3, PR #26, non fusionnée.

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
