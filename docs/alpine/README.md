# LIV-015 · Gravity Copper & Carbon
Version candidate 0.15.0-rc.1, build 1501. Base GitHub d1b34a6. Auto-revue de conception, développement et QA. La validation PO reste ouverte. L’avis du coach sur la RC2 ne couvre pas cette version.

[Bêta privée](https://mtb-setup-lab-alpine-rc15.moderndolphin128.chatgpt.site) · [Guide de recette](../../beta/FONCTIONNALITES.md)

## Avant et après
À gauche RC2, à droite Alpine. Parcours automatisé avec un profil fictif et les valeurs générées par le moteur, sans injection de pressions dans l’interface.

![Accueil](H.svg)
![Réglages](B.svg)
![Vérification](V.svg)
![Garage](G.svg)

## Design system
Les variables de beta/alpine.css définissent la palette, le fond, les dégradés, les bordures et les états tactiles. Les vues existantes conservent leurs grilles, le moteur et le stockage. Les composants réutilisables sont alpineCard, identity, metrics, quad, segments, datasheet et verifyList. Les 3 illustrations sont extraites des maquettes PO. Le fichier topo-crete-alpine-v3-01.svg correspond octet pour octet au maître topo-01-complet.svg, empreinte Git 7ebe59b57d9fdc86455346cea9f68bc2e05ff4c3. Recadrage CSS sans mosaïque, masque latéral, aucun tracé de substitution. Contrôle visuel sur captures, sans prétention de correspondance au pixel près.

## Backlog et périmètre
- UX-043 et UX-044 réalisés. C sert à la saisie initiale. Ensuite B s’ouvre par défaut. La comparaison montre A, B et C en lecture seule. La confirmation groupée crée un relevé. Les autres modifications restent en C. Si la base change, consulter Ancien essai à vérifier dans C. Le dernier brouillon incompatible est conservé localement pour consultation, sans fusion automatique.
- BUG-042 et DATA-045 réalisés sur le périmètre de série documenté. L’identification précise d’une préparation, le firmware Bosch, les butées OEM et les pneus réellement installés restent à confirmer. Aucune valeur de pression de pneu n’est déduite du montage.
- QA-046 réalisée sur A et le comparatif. Le poids équipé converti en livres reste une estimation de départ du FLOAT X. Les écarts aux plages de SAG sont affichés comme Hors cible dans le comparatif. UX-047 à arbitrer en recette, sans action automatique.
- À poursuivre après validation, enrichissement de nouvelles familles, synchronisation des vélos complets et des barèmes de réglage hors périmètre actuel. Le contrôle des paramètres inconnus reste limité par les bornes de saisie historiques de l’application.

## DATA-045 · Modèle et dictionnaire
Avant intervention, huit tables internes dans gravity, 84 données, zéro montage. RLS non activée sur ces tables internes, aucun droit de lecture anonyme détecté. La table publique gravity_editions avec RLS fournit les tranches FOX, la compression et la cible arrière. L’édition 1 et son cache sont conservés. Une table de publication dédiée évite de changer le dernier document reçu par les versions stables.

La migration 20261228194606_gravity_catalog_beta.sql a été testée avec ROLLBACK puis appliquée une fois avec autorisation. Ne pas la rejouer sur le même projet. Les tables internes marques → modeles → variantes alimentent montages (vélo, poste, équipement), donnees (valeur, contexte, convention, validation), attributs (unité, type) et sources (document, URL, date). Famille et variante sont séparées. Pas de donnée pilote. Lecture anonyme et authentifiée de la projection technique publique uniquement, sans écriture, RLS active. Le canal bêta est un endpoint distinct, lisible publiquement avec clé publiable. Il ne contient pas de secret. Correction par nouvelle édition additive, sans écrasement. En cas de retour arrière, réutiliser les fichiers RC2 et laisser la projection inactive.

| Champ | Définition |
|---|---|
| edition | Entier croissant, immutable |
| contenu.bike | Identifiant stable vala-xx, Vala 1 MY25 XX AXS RSV |
| parts | Variante, poste, marque, modèle, année de nomenclature et source. Les équipements d’origine ne certifient pas le montage réel. |
| facts | max en psi, travel et length en mm, lsr/hsr/lsc/hsc en clics, spacers en cales, lever en positions, width en pouces |
| Attribut | value, unit, scope, rule, source, doc, page si disponible, date et status. Absence de clé pour une inconnue. |
| Stockage | IndexedDB mtb-gravity-beta-013 inchangé. Cache mtb-beta-technical-1 distinct du cache FOX. Brouillon par vélo hors sauvegarde JSON. |

Publication initiale de 5 postes et 15 attributs. Les deux Magic Mary et le BDU38 correspondent à la fiche Santa Cruz. La variante de ressort du f38 n’est pas inférée du moteur. Les plafonds et clics viennent de la fiche de série. Les réglages conseillés restent dans gravity_editions. technical.js vérifie les publications, conserve la dernière copie acceptée et complète les pièces du catalogue embarqué. Une référence supplémentaire du même type peut être ajoutée par une nouvelle édition complète avec identifiant distinct. Les règles propres à un modèle inédit et les nouveaux montages guidés nécessitent encore une intégration. L’application continue à fonctionner avec la copie embarquée si le réseau et le cache sont absents.

## Sources techniques vérifiées le 28 décembre 2026
- [Santa Cruz Vala 1 MY25, rubrique XX AXS RSV](https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25)
- [FOX 38 2025, pression et cales](https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm) et [réglages GRIP X2](https://ridefox.com/pages/fox-38)
- [FOX FLOAT X 2025, pression et levier](https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x) et [réglages Factory](https://ridefox.com/pages/fox-float-x)

## Plan de recette et résultats
Sur une copie de travail, utiliser Node 24, Python et Playwright avec CHROMIUM défini sur le navigateur et un serveur HTTP local à la racine du dépôt sur 127.0.0.1:8281. Le test alpine.py appelle la projection Supabase réelle. Les tests de parcours simulent la météo. MOCK_EDITION=1 permet de simuler la publication FOX dans mobile.py. Les scénarios utilisent des contextes jetables. La vérification géométrique requiert Shapely, uniquement pour le test.

| Cas | Preuve obtenue |
|---|---|
| TEST-014-02/03/11 | tests/alpine.py, REST réel, deux fiches synchronisées et relecture hors ligne |
| 04/05 | test-alpine.mjs, tests/data.mjs et garage.py, contrôles et consultation des fiches sans ressaisie. Préparation spécifique à vérifier sur matériel réel. |
| 06/07/08/09/17 | alpine.py, trail.py, trois états, B par défaut après validation, comparatif, pression modifiée dans C après rechargement, sélection partielle |
| 10 | tests/backup.py, export et restauration JSON. Simulation RC2 → Alpine sur la même origine, objet IndexedDB identique après mise à jour et hors ligne |
| 12 | tests/parcours.py, garage.py, trail.py 320 et 390, historique et parcours complet, API météo simulée et échec simulé |
| 13/14/15 | tests/alpine.py, mobile.py et atelier.mjs, estimation distinguée, saisies inconnues, panne et cache |
| 16 | tests/data.mjs, nouvelle fiche de test en mémoire, vérification de la limite, refus des brouillons et des éditions antérieures. Pas de publication de données fictives. |

Commandes Node réussies pour test-alpine.mjs, offline.mjs, tests/atelier.mjs et tests/data.mjs. Tests Python réussis sous Chromium mobile simulé, garage de 320 à 1200 px. tests/geometry.py a contrôlé 24 anneaux simples fermés disjoints, traits de 0,85 et 2,1. Comparaison visuelle avec les deux maquettes. Contrôle axe-core sur cinq états de l’application, aucune violation signalée pour color-contrast, button-name, label et target-size. Les dégradés, photographies et états non couverts ne permettent pas de conclure à une certification WCAG AA complète.

Recette sur téléphone physique restante. La prévisualisation privée a une origine distincte, elle ne lit pas les données locales de GitHub Pages. Le contrôle automatisé porte sur les fichiers servis localement. L’ouverture après authentification sur la prévisualisation privée et l’installation sur iPhone restent à valider par le PO.

WebKit Linux avec WEBKIT=1, parcours tests/trail.py réussi à 320 et 390 px, sans débordement horizontal détecté sur les étapes contrôlées.
