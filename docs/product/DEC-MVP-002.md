# DEC-MVP-002 · ouverture du pilote

29 décembre 2026 · MANDAT-MVP-001 · PR #26 · 0.17.0-rc.2 (1702)

Gravity Signature est approuvé dans son principe. Seuls les correctifs, l’accessibilité et les régressions restent ouverts pour le graphisme. Google est prioritaire, GitHub facultatif, le mode local sans compte reste disponible. Pas de mot de passe, SMS ou Apple pour cette version. Les règles A/B/C et ADR-SUSP-001 restent inchangées.

## État de la recette

[Application privée](https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site/beta/ouvrir.html?build=1702) · version Sites 8. Seul le propriétaire dispose actuellement de l’accès au site. Le projet isolé mtb-lab-recette en région Paris est facturé 0 par mois à sa création. Les scripts SQL 001 et 002 ont été appliqués ensemble sous la migration 20261229125003. Ne pas les rejouer sur ce projet. Aucun changement de production. La clé publique du navigateur ne confère aucun privilège administrateur.

## Activation par le titulaire

1. Dans [Supabase Auth](https://supabase.com/dashboard/project/djnvwibwzenxiceeddqh/auth/hooks), choisir Before User Created et la fonction public.gravity_invitation_beta. Désactiver les fournisseurs inutilisés, dont email et anonyme, avant ouverture. Garder les inscriptions OAuth sur invitation. Vérifier le refus d’une adresse hors liste côté Auth avant de diffuser le lien. Le contrôle RLS par UUID reste obligatoire même si le hook est désactivé.
2. Dans URL Configuration, mettre comme Site URL et retour autorisé exact https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site/beta/ sans joker. Le retour de production réservé sera https://romuvdc-prog.github.io/mtb-setup-lab/gravity/ sur le projet de production après validation uniquement. Ne pas mélanger les deux projets.
3. Dans [Google Auth Platform](https://console.cloud.google.com/auth/overview), utiliser un projet dédié sans facturation. Branding MTB Lab, assistance et contact du titulaire. Audience externe en test, 5 à 10 testeurs invités. Accès aux données limité à openid, email et profile. Créer un client Web avec l’origine https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site et le retour Google exact https://djnvwibwzenxiceeddqh.supabase.co/auth/v1/callback. Le client de production restera distinct. Ne pas revendiquer la propriété d’un domaine tiers.
4. Dans [Providers](https://supabase.com/dashboard/project/djnvwibwzenxiceeddqh/auth/providers), saisir directement l’identifiant et le secret du client Google. Ne pas désactiver la vérification du nonce. Pour GitHub, créer une OAuth App dédiée dans Developer settings avec le même callback Supabase et saisir les deux valeurs dans le fournisseur GitHub. Ne pas transmettre de secret dans GitHub, le site ou le chat.
5. Compléter le responsable, le contact et la durée de conservation avant toute collecte réelle. La notice bêta est privée. Avant publication, prévoir une page publique accessible et la politique de confidentialité sur un domaine autorisé et vérifiable. Valider les exigences Google et la disponibilité gratuite. Aucune validation Google présumée.
6. Inviter nominativement les testeurs dans Sites après vérification des droits gratuits, sans rôle d’administration. Utiliser uniquement des carnets fictifs pendant la recette.

## Autorisation en deux temps

Depuis le SQL Editor de la recette uniquement, inscrire une adresse en minuscules par emplacement 1 à 10. Remplacer les exemples hors dépôt. Après la première connexion et vérification de l’identité auprès du pilote, approuver son UUID. Seule la deuxième étape donne accès au carnet.

```sql
insert into gravity_pilot.invites(slot,email) values(1,'pilote@example.test');
-- Après contrôle. Vérifier qu’une seule ligne est modifiée.
update gravity_pilot.invites i set pilot=u.id from auth.users u
where i.slot=1 and i.pilot is null and lower(u.email)=i.email
and u.email_confirmed_at is not null
and u.raw_app_meta_data->>'provider' in ('google','github');
```

Le carnet est indexé sur auth.uid(). Utiliser le même courriel vérifié pour bénéficier de l’association automatique Supabase. Vérifier le même UUID avant toute seconde synchronisation. Pour des adresses distinctes, conserver le premier accès et ne pas créer une deuxième invitation. Pas de fusion par adresse côté client. Récupération du compte chez le fournisseur choisi.

## Données et retrait

Exporter le carnet invité avant connexion. Sur un nouvel appareil, ouvrir la copie distante si proposée. Pour un compte vide, importer le JSON depuis Paramètres, vérifier puis activer la synchronisation explicitement. Les brouillons et thèmes séparés restent dans le mode local initial. Ils sont synchronisés entre appareils pour le compte dès leur enregistrement dans celui-ci. Les copies locales restent après déconnexion. Les modifications non enregistrées ne sont pas transférées.

Sur demande via l’invitation, vérifier le titulaire, retirer l’accès Sites, supprimer l’invitation par UUID, révoquer les sessions et supprimer définitivement l’utilisateur dans Auth de la recette. Vérifier la cascade sur le carnet et l’absence de ligne dans les invitations. Faire effacer les caches et archives sur chaque appareil après sauvegarde des autres carnets. Aucun effacement de compte réel exécuté. Retour arrière par désactivation des fournisseurs et restauration de la version privée 7 sans effacer les tables.

## Preuves et réserves

- PostgreSQL local PGlite. Invitations Google et GitHub, refus d’adresse et de fournisseur, blocage anonyme, séparation des comptes, rejet des doublons et des conflits, révocation et cascade.
- Supabase réel. tests/mvp/pilots.sql exécuté en transaction annulée. A autorisé, B refusé en lecture et écriture puis autorisé uniquement sur son carnet. Rôle authenticated et identifiants simulés. Comptages après annulation à zéro pour comptes, invitations et carnets. Aucun JWT de pilote réel testé.
- Conseiller Supabase. INFO attendue sur la liste privée RLS sans politique utilisateur. WARN sur la fonction SECURITY DEFINER accessible à authenticated. Elle ne prend aucun paramètre, fixe search_path et retourne uniquement l’autorisation du compte courant. Revue indépendante requise avant ouverture.
- Chromium local. tests/mvp/oauth.py avec SDK réel et serveurs simulés, refus et annulation, PKCE S256, scopes Google exacts, première connexion et reprise Google et GitHub. tests/mvp/accounts.py couvre la déconnexion, le second appareil, le conflit et la reprise réseau. tests/mvp/transfer.py confirme l’import local et une seule écriture après activation.
- Restent ouverts les fournisseurs et le hook réels, la vérification des deux identités liées, la purge complète, le changement de contexte Safari/PWA et la recette physique. Ne pas ouvrir aux pilotes avant ces contrôles.

[Google OAuth](https://supabase.com/docs/guides/auth/social-login/auth-google) · [Association](https://supabase.com/docs/guides/auth/auth-identity-linking) · [Hook](https://supabase.com/docs/guides/auth/auth-hooks/before-user-created-hook) · [Exigences Google](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification)

Suite de non-régression Chromium exécutée sans erreur (code 0) sur le build 1702. Contrôles et parcours à 320, 375, 390, 414, 430 et 768 px, export, restauration, validation partielle, ZEB et hors ligne. Les deux nouveaux scripts OAuth et transfert ont été exécutés séparément puis intégrés au script de contrôle. WebKit non réexécuté sur 1702.
