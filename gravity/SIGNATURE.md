# Gravity Signature 0.15.1 · build 1506

La version reprend les trois vues pilotes du build 1505. Le thème est étendu au Garage, au profil, à la sortie et à l’historique. La fiche de sortie distingue contexte, ressenti et configuration. Les choix de pratique et d’état du sol sont regroupés sur deux lignes. Une seule aide météo.

## Référentiels
Lecture anonyme des éditions FOX et de la publication technique validée numéro 1. La production cible explicitement cette édition de gravity_catalog_beta, identique à la copie embarquée. Les futures éditions bêta ne sont pas adoptées automatiquement. Contrôles de cohérence avant cache. Aucun changement de schéma ni envoi de carnet. La sauvegarde et la restauration JSON restent locales.

## Tests
Chromium en local avec requêtes réelles vers Supabase, deux HTTP 200 et états synchronisés, puis rechargement hors connexion, contrôle A/B/C et test d’export et restauration JSON. Parcours de sortie sous Chromium 320 px et WebKit 414 px avec météo simulée. Suite Node de non-régression. Essais Safari et PWA installée sur téléphone physique à effectuer.
