# MTB Setup Lab — 0.5.2 R2 / Vala Edition

LIV-052-R2 | DEC-006 / DEC-007 recentrée | candidat à la recette PO, 26/12/2026.

## Publication
Décompresser l'archive, créer `vala/README.md` sur la branche main du dépôt GitHub, puis téléverser les neuf fichiers applicatifs au même niveau dans `vala/` : index.html, style.css, app.js, model.js, store.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png. Le README, TESTS.mjs et TEST-REPORT.txt sont facultatifs sur GitHub. URL attendue : https://romuvdc-prog.github.io/mtb-setup-lab/vala/ . Ne pas écraser les autres dossiers. Aucune publication distante effectuée.

## Recette PO
1. Ouvrir Mes réglages ; confirmer chaque suspension dans Garage et saisir le poids équipé dans Profil. Vérifier A avant/arrière. A reste indisponible hors des domaines couverts ; aucune pression pneu proposée.
2. Saisir B (fourche, amortisseur, pneus) ; ouvrir le comparatif et vérifier les valeurs. Changer une pression invalide le SAG correspondant : remesurer.
3. Créer C à partir de B. Dans Lab, choisir un composant puis un réglage ; modifier uniquement C. Vérifier que A/B restent inchangés. Lire le schéma et l'explication. Vérifier les pressions pneus en bar/psi.
4. Historique : nommer et enregistrer B avec lieu, terrain et ressenti ; modifier B ; vérifier l'immuabilité de l'ancienne configuration. Rechercher la sortie, charger dans C, vérifier B inchangé.
5. Fermer puis rouvrir ; vérifier les données et le mode hors connexion après une première visite en ligne complète.
6. Exporter JSON. Tester la restauration avec confirmation. Pour une ancienne version, effectuer d'abord une sauvegarde dans cette version puis importer dans Historique. Les DB des autres versions ne sont jamais modifiées.

## Référentiel local (KB-FORK / KB-SHOCK)
Montage cible Santa Cruz Vala 1 MY25 XX AXS RSV : FOX 38 Factory GRIP X2 160 mm, FOX Float X Factory 205 × 60 mm, roue arrière 150 mm, Bosch BDU38 et pneus Magic Mary d'origine. Le pilote confirme physiquement les suspensions, peut corriger les pneus. Source : https://www.santacruzbicycles.com/fr-fr/pages/product-support/vala-1-my25 (Montages / XX AXS RSV, Réglage des suspensions, consultée le 26/12/2026).
- Pressions A avant/arrière : ligne constructeur la plus proche en livres (conversion kg exact, égalité vers ligne inférieure), pas d'interpolation ni extrapolation. Domaine avant 120–240 lb, arrière 100–260 lb. Poids équipé demandé comme convention de l'app, le tableau Santa Cruz indique poids pilote sans expliciter l'équipement. Vérifier par SAG réel.
- Fourche : LSR/HSR tirés de la tranche de poids FOX nommée, LSC 10/HSC 5 depuis fermé, SAG 15–20 %. Pression A issue du tableau spécifique Vala, non de la table générique FOX FLOAT/E-Bike+ ; pas besoin de saisir une variante de ressort pour ce montage précis. Le tableau FOX rebond est indexé par poids mais rappelle sa dépendance à la pression : recontrôler au terrain. Max 140 psi et 6 cales pour 38 FLOAT/E-Bike+ 160 mm. Source : https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm (consultée le 26/12/2026).
- Amortisseur : SAG 30 % / 18 mm et pression/rebond spécifiques Vala ; compression 5–10 publiée par Santa Cruz mais convention non explicitée dans ce tableau : affichée avec astérisque, pas de calcul d'écart ni d'application automatique. FOX indique rebond depuis fermé, compression clockwise = plus freinée, LSC active en mode Open ; max 350 psi pour Float X. Source : https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x (consultée le 26/12/2026). Pas de référence cale arrière chiffrée.
- Clics B/C depuis fermé ; amplitudes exactes de molettes à vérifier sur matériel, pas de plafond inventé. Pas de conseil chiffré sur les pneus ni le moteur ; vérifier limites pneu/jante/montage. Les limites de pression intégrées ne signifient pas que toute valeur comprise entre zéro et ces maxima soit adaptée ou sûre. C est virtuel, pas une instruction d'intervention.

## Modèle / choix
A est une référence recalculée ; B est uniquement une déclaration de réglage réel ; C est une copie modifiable. L'historique fige A/B, profil, matériel, date, lieu, terrain, ressenti. Aucun transfert automatique vers B : après essai mettre B à jour manuellement. Les schémas SVG originaux illustrent des tendances qualitatives ; ni prédiction chiffrée, ni conversion clics/coefficients, ni télémétrie, ni animations temporelles. Race Lab expert et catalogue multimarque reportés. Aucun coût supplémentaire.

## QA
`node TESTS.mjs` : 18 contrôles métier réussis, voir TEST-REPORT.txt. Syntaxe JS vérifiée. Le navigateur Chromium a refusé la navigation locale avec ERR_BLOCKED_BY_ADMINISTRATOR ; recette navigateur, IndexedDB réel, import/export UI et service worker hors connexion restent non validés. Tests unitaires exécutés avec données fictives, pas le poids ou les réglages personnels du PO. Pas de test Safari iPhone.
