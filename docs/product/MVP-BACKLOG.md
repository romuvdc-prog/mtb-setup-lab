# MANDAT-MVP-001 · décision DEC-MVP-001 du 29 décembre 2026

[DEC-MVP-002 · 1702](DEC-MVP-002.md) complète le mandat. Google prioritaire, GitHub secondaire, mode local maintenu. Gel de la direction artistique. Cette décision remplace les anciennes consignes d’activation de la recette 1701.

Référence unique du MVP. Base 964d867 (#20). Lot 1 sur feature/mvp-1701 (#26), après feature/signature-1610 (#25). Gel des extensions. Ni fusion ni production avant validation finale. Le mandat actualise le budget à zéro et autorise le compte privé. Le transfert du carnet existant reste soumis au consentement du pilote. La migration universelle reste suspendue.

|ID|Statut et critère de sortie|Dépendances et référence|Preuves et réserves|
|---|---|---|---|
|MVP-001|En recette · thèmes sans couleurs parasites|ARCH-UI-001–003, BUG-UI-005, #25 et build 1701|Chromium et WebKit, 5 thèmes et 2 palettes, contraste exhaustif en attente|
|MVP-002|En cours · compte, reprise de session et profil commun|Auth, #20|Profil simulé, Google et GitHub simulés, voir DEC-MVP-002, activation par le titulaire requise|
|MVP-003|En développement · reprise sur second appareil sans écrasement|002,012|Deux appareils simulés, conflit et retour réseau testés, transfert réel bloqué|
|MVP-004|En recette · commandes accessibles sur six largeurs|UX-UI-010/012, 1610|Parcours Chromium et WebKit, iPhone physique à vérifier|
|MVP-005|En recette · 4 univers locaux par pratique|Profil, #20|Photos locales, scène Trail testée, revue visuelle des quatre à faire|
|MVP-006|Partiel · gérer plusieurs vélos, cascade et suppression confirmée|#20,007|Trois vélos testés, filtre marque et retrait après sauvegarde testés|
|MVP-007|Partiel · variantes FOX et RockShox validées|ADR-SUSP-001, #21 #22 #24|FOX embarqué, RockShox ZEB A3 testé localement, revue A4 attendue. Aucun brouillon publié|
|MVP-008|Partiel · fiche sourcée en lecture seule|BUG-042, FEAT-DATA-045, #20|Catalogue local testé, couverture par variante incomplète|
|MVP-009|Partiel · références selon poids et variante|QA-046, #20|Tests FOX, ZEB 160 mm, voir matrice|
|MVP-010|En recette · validation sélective et SAG actualisé|UX-043/044/047, #20|Comparatif et sélection globale testés, validation partielle et conservation de C réussies|
|MVP-011|Partiel · sortie, filtres et historique figé|#20,010|Sortie et relecture testées, filtres à compléter|
|MVP-012|Partiel · isolation, effacement et hors ligne|002,003|Démarrage sans serveur sur les deux moteurs, réserve WebKit, isolation RLS locale et Supabase testée par rôles, deux comptes réels requis|
|MVP-013|En cours · contrôles avant fusion|1610, tests/mvp|Node, Chromium et WebKit, voir QA-1701, revue A4 ouverte|
|MVP-014|Bloqué · candidate complète isolée|001 à 013|Bêta intermédiaire uniquement. Aucun accord de production v1|

## État des travaux antérieurs

Gouvernance consultée sur la branche de #1, AGENTS.md absent de main. Besoin et parcours issus des livraisons #8, #10 et #12, application #20. Attribution individuelle A1/A3 non établie. A2 porte les décisions D1 à D7 dans #22. A5 a audité 15 variantes et 65 définitions dans #21. A4 a émis des réserves sur les suspensions, preuves partielles dans #24. Ne fusionner aucun de ces travaux comme publication de données. Utiliser uniquement les éditions validées via editions.js et technical.js.

## Tests et livraison 0.16.1 · 1610

Le moteur theme.js lit gravity.look.1 avec suffixe .beta séparé. Il migre le tableau en objet version 2, contrôle la luminance et applique les variables à la racine. appearance.js gère le brouillon, l’aperçu local et la sauvegarde explicite. Pour ajouter une palette après le gel, ajouter un objet id, name, bg, surface, accent dans themes puis vérifier issue avec les décorations. Les champs shine, topography, border, zoom et radius restent indépendants.

tokens.css porte les primitives --theme-*, les surfaces --surface-*, le texte --text, les commandes --control, le focus --focus, les séries --chart-a/b/c et la géométrie --radius-card. components.css regroupe les cartes, contrôles et la fenêtre. Retrait des palettes concurrentes dans style.css, ride.css, alpine.css, radar.js et ouvrir.html. #cf8c57 et #edb17f deviennent accent, #292a29 surface, #1c1e1e surface de saisie, #3c3c35 surface relevée, #dca578 reste une valeur du thème initial. SVG maître intact utilisé comme masque. 24 chemins fermés, alternance 3/1 vérifiée.

Depuis la racine, lancer node gravity/check-theme.mjs et node tests/mvp/checks.mjs puis python -m http.server 8281 --bind 127.0.0.1. Avec Playwright Python et CHROMIUM pointant sur le navigateur, lancer python gravity/test-ui.py, python gravity/test-controls.py, python tests/mvp/backup.py et python tests/mvp/trail.py LARGEUR. Profils fictifs. Météo simulée, catalogue hors ligne. Aucun essai sur données privées.

Exécutés sur Chromium à 320, 375, 390, 414, 430 et 768 px. Contrôles de sélection, curseur, case et radar avec styles calculés. Parcours de la configuration à l’historique, export et réimport JSON, migration et repli, annulation et refus de contraste, cache local. Node vérifie 38 cycles et 3 030 répartitions. WebKit non exécuté, téléchargement refusé. Pas de certification WCAG ni Safari physique. CSS, appearance.js, theme.js et radar.js passent de 74 850 à 81 204 octets, gzip par fichier de 21 452 à 23 694. Temps local médian de navigation à deux frames après le pied de page, Chromium 390 px, sept mesures alternées après chauffe, 599 puis 569 ms. Mesure variable, sans conclusion de gain.

Supabase Free confirmé, 12 203 699 octets de base, zéro utilisateur et zéro objet Storage à l’audit. Les deux tables publiques ont RLS et la lecture anonyme sans UPDATE. Schéma gravity sans USAGE pour anon et authenticated. Quotas restants de trafic, e-mails, Actions et MAU non observables dans les connecteurs. Aucun achat ni changement distant. Restaurer la version privée précédente pour revenir en arrière et conserver la sauvegarde JSON du carnet avant toute migration.

Mandat de revue A4 unique avant candidate finale · vérifier l’isolation entre comptes, conflits hors ligne, import idempotent, ADR D1–D7, variantes et sources, validation partielle, reprise du SAG et parcours Safari installé. Produire preuves, anomalies P0/P1 et verdict par exigence. Cette note est une autorevue.

## 0.17.0-rc.1 · 1701 · branche feature/mvp-1701 sur #25

[Protocole, exploitation et retour arrière](RECETTE-1701.md) · [Matrice et sources](COUVERTURE.md). Référence commune aux lignes MVP-001 à MVP-014. Le lot 1 reste ouvert. Les travaux sur le garage et le référentiel sont des réalisations intermédiaires.

Changements réalisés le 29 décembre 2026. Paramètres, profil initial du compte, scènes locales par pratique, espaces IndexedDB distincts, synchronisation conditionnelle par révision, détection des conflits, sélection en cascade, retrait de vélo après confirmation et export, plage A de la ZEB 2025. Script SQL sous docs/product/sql hors des migrations automatiques. Aucune modification du projet existant.

Tests exécutés sur code 1701 avec identités et réseau simulés. Les scripts Node et PostgreSQL en mémoire passent. Contrôles Chromium, thèmes et recharge hors ligne, parcours sur six largeurs, sauvegarde JSON, validation partielle et récupération de C, garage, Vala avec ZEB, deux comptes et reprise sur un second contexte navigateur. La première reprise produisait une écriture supplémentaire. Correction de l’empreinte métier et nouveau test réussi avec une seule écriture initiale, puis envoi d’un changement de thème à la reconnexion. L’activation OAuth réelle, les JWT de deux utilisateurs distincts, la suppression complète des données et la restauration après panne à mi-import restent à valider. Aucun test de revue indépendante exécuté. Exécuter sh tests/mvp/preflight.sh avant fusion.

[Rapport de tests du build 1701](QA-1701.md) · contrôle complémentaire WebKit du 29 décembre. La version candidate finale reste bloquée.
