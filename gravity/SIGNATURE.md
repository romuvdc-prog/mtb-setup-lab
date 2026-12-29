# Gravity Signature · 0.15.1 · pilote 1505

Base main 901016e. La production reste sur 1504 jusqu’à validation. Seuls l’accueil configuré, les vues A/B/C et l’édition des suspensions adoptent Signature. Aucun changement de schéma, de stockage ou de validation métier.

## Changements

- Les styles hérités de .delta, .component et .segments ajoutaient des espacements, une bordure ou des largeurs asymétriques. Le thème est limité à body.signature. Une seule fiche par suspension, avec accès au garage et ouverture native.
- Surfaces #202221, fond #111313, cuivre #DCA578. Rayon 16 px, reflet 8 %, bordure 5 %. SVG original topo-01-complet.svg inchangé, 24 tracés fermés, trois traits fins puis un épais. Zoom 300 %, opacité 9 %.
- Grille 2 × 2 puis quatre colonnes à partir de 760 px. Unités liées aux valeurs, origine précisée sous les mesures. Miniatures existantes filtrées. Sélecteur égalitaire, navigation allégée.
- Cache 1505. Le parcours de sortie, les aides météo et les fiches historiques attendent l’accord graphique.

## Recette

Chromium et WebKit Linux, 320, 375, 390, 430, 768 et 1280 px. Aucun dépassement de la page A/B/C. Au bas de C, centre cliquable pour Sauvegarde, Vérifier et Reprendre B. Essai Vala FLOAT 75 kg, confirmation de la seule pression avant, modification de C, retour via le garage. A et B restent à 89 psi, C à 90 psi. Même résultat hors ligne après rechargement Chromium. Vérification des scénarios Node, export et réimport JSON. Le parcours de sortie a été testé avec météo simulée.
 
Contrastes calculés sur #343632 pour le sable, le secondaire et le cuivre respectivement 9,92, 5,55 et 5,64 pour 1. Texte du bouton sur #BD845A à 5,73 pour 1. Contrôles ponctuels. Aucune certification WCAG. La requête Supabase a été bloquée dans WebKit local, le catalogue embarqué est resté disponible. Vérifier Safari, PWA installée, clavier et plein soleil sur iPhone.
