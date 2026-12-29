# Gravity Experience · 0.17.0-rc.1 · build 1701

**Version intermédiaire privée.** Base technique #25. Pas de publication sur GitHub Pages et pas d’écriture dans la base Supabase existante. Ne pas importer de véritable carnet pendant les essais.

## Recette iPhone

1. Ouvrir la [bêta](https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site/beta/ouvrir.html?build=1701) dans Safari. Vérifier le build. Les données de la production ont une autre origine et restent sur l’appareil.
2. En local, sélectionner Santa Cruz, Vala, 2025 et XX AXS RSV. Vérifier la nomenclature avant de renseigner poids et ressort. Ne pas supposer la variante de ressort.
3. Dans Réglages, consulter A et B. Préremplir C, confirmer une seule ligne et rouvrir le comparatif. B doit contenir seulement le relevé confirmé. Les autres modifications doivent rester dans C.
4. Ouvrir Paramètres via le pilote. Choisir Nuit polaire, modifier le rayon, essayer un accent identique au fond. Enregistrement bloqué, aperçu visible. Annuler puis enregistrer une palette valide. Recharger.
5. Faire une sortie fictive, retrouver le bilan dans Historique. Exporter le JSON, vérifier sa présence dans Fichiers puis restaurer. Installer sur l’écran d’accueil et répéter après une ouverture en ligne puis en mode avion. Vérifier les derniers champs avec le clavier ouvert.

Les essais GitHub réels nécessitent un fournisseur configuré et une base de recette isolée. Avec deux comptes fictifs, ouvrir le même compte sur deux appareils, activer explicitement la synchronisation, modifier hors ligne puis provoquer un conflit. Vérifier que la copie locale reste disponible avant tout choix et qu’après déconnexion aucune donnée de ce compte ne s’affiche dans le second.

## Compte et isolation

Supabase Auth JS 2.121.0 sous licence MIT, copie compilée pour navigateur avec esbuild 0.28.2. Pas de CDN. Flux GitHub PKCE, récupération d’accès par GitHub. Les jetons sont gérés par le SDK sur cette origine. Le navigateur stocke le carnet privé dans IndexedDB et les brouillons, préférences et métadonnées de synchronisation dans des clés par utilisateur. Session locale valide nécessaire. Après expiration hors réseau, la reconnexion est requise. L’appareil doit rester protégé, les données du navigateur ne constituent pas un coffre chiffré. La déconnexion ne supprime pas le cache local. Ne pas utiliser sur un poste public.

Un enregistrement par propriétaire, révision croissante, identifiant de mutation et écriture conditionnelle. La file compacte les modifications déjà enregistrées en un instantané. Reprise au lancement, en ligne et sur demande. Les conflits bloquent le transfert. La restauration distante demande confirmation et crée une archive locale avant remplacement. Les modifications de formulaire non enregistrées et la sortie en cours ne voyagent pas automatiquement. Le JSON ne contient pas les préférences graphiques et les brouillons séparés. Import d’un ancien carnet par export puis import confirmé, sans fusion ni cumul des lignes. Ne pas effacer l’original.

## Activation réservée à l’environnement de test

- Vérifier une instance Supabase de recette gratuite et disponible. Les paramètres publics dans editions.js identifient encore le projet existant. Ne pas activer OAuth ni exécuter le SQL de test sur la production. Le module account-config.js isole les paramètres Auth publics de la recette.
- Pour cette instance uniquement, enregistrer une [application OAuth GitHub](https://github.com/settings/developers). Le callback est celui affiché par Supabase Auth, de forme https://REF.supabase.co/auth/v1/callback. Le titulaire saisit le Client ID et le secret dans le fournisseur GitHub de Supabase. Aucun secret dans le dépôt, dans la conversation ou dans l’interface de l’application.
- Autoriser uniquement le retour exact https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site/beta/ et tester la conservation de la session sur Safari. Restreindre les pilotes de recette avant ouverture. Le site privé actuel est réservé au PO. Vérifier la politique de redirection et le contrôle d’accès avant invitation.
- Relire docs/product/sql/001-carnets-beta.sql avec A4. Script additif non appliqué. Deux identités simulées sur PostgreSQL local ne remplacent pas des sessions réelles. Prévoir une procédure d’effacement administrateur validée et tester l’effacement complet avant tout carnet réel.
- [GitHub OAuth](https://supabase.com/docs/guides/auth/social-login/auth-github), [sessions](https://supabase.com/docs/guides/auth/sessions), [PKCE](https://supabase.com/docs/guides/auth/sessions/pkce-flow), [SMTP limité](https://supabase.com/docs/guides/auth/auth-smtp), [offre gratuite](https://supabase.com/pricing). Aucune dépense engagée. Les quotas restants par service et le risque de pause demeurent à vérifier avant ouverture.

## Retour arrière

Exporter chaque carnet accessible. Sur le site privé rétablir la version 6, commit 12eb288. Ne pas vider IndexedDB ou les stockages locaux. La version 6 n’ouvre pas les carnets par compte. Vérifier les exports avant tout changement. Si un serveur de test est activé, suspendre les accès et archiver les instantanés conformément aux demandes des pilotes. Ne supprimer aucune table. Pas de retour arrière SQL nécessaire actuellement.

## Exécution locale

Installer dans un environnement de développement isolé Playwright Python, Chromium, Node 24 et @electric-sql/pglite 0.6.4 pour les tests uniquement. Depuis la racine, servir gravity et un alias de ce dossier sous /beta/ sur 127.0.0.1 port 8281. Définir CHROMIUM vers le binaire. Lancer les scripts de tests/mvp et gravity/test-*.py. Donner à trail.py une largeur CSS. Le script rls.mjs crée une base en mémoire. Pour reconstruire le SDK depuis la racine avec les versions indiquées, utiliser esbuild tests/mvp/auth-entry.js --bundle --platform=browser --format=esm --minify --outfile=gravity/vendor/auth.js et conserver la licence. Aucun workflow payant activé.
