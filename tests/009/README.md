# TEST-009 · Catalogue Enduro et Gravity 2022–2026

**But.** Vérifier les relations sur la base de recette du lot DEC-001, sans alimenter le catalogue publié. Aucune modification du site ni migration. Branche issue de la PR nº 2 au commit abab4f2.

## Exécution sur Supabase
1. Ouvrir le [classeur](Gravity-TEST-009.xlsx). Catalogue présente les références et les liens documentaires. Relations affiche les associations fictives. Recette permet de comparer les résultats. Les cinq dernières feuilles détaillent les enregistrements.
2. Sur le projet de recette doté des tables gravity, ouvrir une requête SQL vide et y copier **tout** [TEST-009.sql](TEST-009.sql), du début à ROLLBACK inclus. Ne pas sélectionner seulement quelques lignes. Exécuter une fois. Le script nécessite les droits d’administration et ne change aucun droit.
3. Attendre 11 lignes OK. Si l’éditeur ne montre que le statut de la dernière instruction, ne pas retirer ROLLBACK. Exécuter le fichier dans un client qui affiche chaque résultat, par exemple psql avec arrêt sur erreur. En cas d’erreur dans une session persistante, exécuter ROLLBACK dans cette session. Ne jamais valider la transaction manuellement.
4. Le jeu est annulé automatiquement. La requête de lecture suivante doit renvoyer zéro sur une base sans autre jeu q9.

~~~sql
select count(*) from gravity.variantes where id like 'q9-%';
~~~

## Périmètre et limites
Les 20 marques ont chacune un modèle. Chaque équipement est réutilisé deux fois sur des vélos différents. Les couples sont arbitraires, parfois de périodes distinctes. Ils ne constituent ni un montage réel, ni un conseil technique. Le profil, les réglages, les pneus, les sources de valeurs techniques et la publication ne sont pas testés.

La période couvre cinq années civiles. Une année de publication prouve la présence du modèle à cette date, sans présumer de son millésime. Pour les gammes couvrant plusieurs années, un millésime représentatif est choisi. Les URL figurent dans le classeur et sources.json. Les libellés de variantes sont des repères de test. Toutes les variantes et associations restent en brouillon. Une URL technique ne constitue pas une preuve de compatibilité. Ne pas importer les feuilles directement.

La simulation réutilise les codes sc, fox, vala et fox-38 si déjà présents. Une collision de nom avec un code différent doit être examinée, sans modifier le catalogue existant. Réserver les codes q9- au test.

## QA
Depuis ce dossier, lancer python construire.py avec Python 3.10+ et openpyxl. Le générateur utilise la migration du dépôt et l’amorce imports/initial.sql. SQLite en mémoire teste le sous-ensemble SQL portable sur deux états initiaux, deux passages chacun. Les 11 indicateurs sont vérifiés ainsi que le rejet de quatre anomalies (poste incompatible, mauvais domaine de composant, doublon de poste et validation sans source). Les contenus des cinq tables sont comparés avant et après annulation. Classeur rouvert et dimensions vérifiées. Pas de test PostgreSQL, Excel mobile ou revue indépendante à ce stade.

Prochaine recette distincte : plusieurs modèles par marque, variantes homonymes sur deux millésimes, équipement personnalisé et révisions techniques. Un seul modèle par marque ne valide pas ces cas.
