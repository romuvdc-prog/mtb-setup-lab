# MTB LAB Gravity · Référentiel fonctionnel 0.13.0-rc.2

## Atelier
- REG-05 · Dans Réglages, préparer puis cocher trois changements. Vérifier que seules ces lignes entrent dans la version. Recommencer pour les autres.
- REG-06 · Contrôler que la première saisie sans valeur antérieure ne produit aucun écart chiffré.
- REF-01 · Vérifier l’édition dans Réglages et Historique puis redémarrer hors connexion.

## Application installable sans compte

- APP-01 · Ajouter Gravity à l’écran d’accueil depuis Safari puis ouvrir l’icône. Aucune connexion à un compte ne doit être demandée.
- APP-02 · Après un premier chargement complet, passer en mode avion et rouvrir l’app. Vérifier les photos et le carnet.
- DB-01 · Dans le garage, choisir une version de vélo et vérifier que les équipements enregistrés pour ce montage sont proposés. Les cases inconnues restent à compléter.
- DB-02 · Corriger le logiciel moteur et le pneu arrière. Enregistrer et recharger. Le montage personnel conserve ces valeurs sans modifier le catalogue.
- DB-03 · Sauvegarder un réglage puis une sortie. Retrouver la sortie et les versions dans la même app après fermeture et réouverture.
- DB-04 · Ouvrir deux onglets puis modifier le premier. Une sauvegarde depuis le second doit inviter à recharger le carnet.
- DB-05 · Importer une sauvegarde JSON et vérifier les nombres de sorties et de versions. La confirmation remplace le carnet local.
- GEO-01 · À la deuxième étape de la sortie, rechercher une commune et vérifier le département ou la région avant de la sélectionner.
- MET-01 · Choisir la date et l’heure du lieu, charger la météo et corriger la température si besoin. Contrôler que changer de jour retire la météo récupérée.
- MET-02 · Si la recherche échoue, poursuivre la saisie manuelle. L’enregistrement du carnet reste local.


Chaque code désigne une fonction stable. Les lignes ci-dessous indiquent ce qui doit se produire pour valider un test. Elles ne constituent pas une attestation de test sur ton vélo. Utilise des valeurs fictives dans une session séparée pour les essais logiciels.

## Comment remonter une anomalie

Copie cette ligne et complète les colonnes. Utilise **OK**, **Écart**, **Bloqué** ou **Non testé**. Pour une évolution, précise le comportement souhaité et conserve le code de la fonction concernée.

| Version | Code | Téléphone et navigateur | Vélo et conditions | Action | Attendu | Observé | Statut |
|---|---|---|---|---|---|---|---|
| 0.12.0 | RES-04 | … | … | Tout est top | Trois avis positifs, aucun changement proposé | … | Non testé |

## Profil et garage

| Code | Test | Résultat attendu |
|---|---|---|
| PRO-01 | Ouvrir pour la première fois puis enregistrer le profil | Poids équipé, taille et pratique sont conservés. Le garage s’ouvre. |
| PRO-02 | Modifier les préférences et la pratique | Les priorités de départ totalisent 100 points. |
| GAR-01 | Ajouter un vélo puis revenir au premier | Le profil est partagé. Les composants, versions et fiches restent distincts. |
| GAR-02 | Ouvrir Fourche puis revenir et choisir Amortisseur | Une seule fiche est visible. Débattement à la roue et course de tige sont distincts. |
| GAR-03 | Changer le modèle d’un pneu | Les anciennes valeurs liées au modèle ne servent pas de recommandation constructeur. |
| GAR-04 | Enregistrer moteur, couple et version du logiciel | Les caractéristiques restent attachées au vélo actif. |
| GAR-05 | Renseigner une butée et des limites de pression | Les valeurs personnelles s’appliquent aux composants correspondants. Une plage inversée est refusée. |
| GAR-06 | Toucher une pression relevée dans le garage | Le champ correspondant s’ouvre dans Réglages, sauf essai en cours ou modifications à sauvegarder. |

## Documentation et réglages

| Code | Test | Résultat attendu |
|---|---|---|
| DOC-01 | Choisir le modèle FOX 38 Factory GRIP X2 2025, 75 kg, puis la variante | A affiche 89 psi pour FLOAT ou 98 psi pour FLOAT E-Bike+. Sans variante, aucune pression avant n’est déduite du moteur. |
| DOC-02 | Choisir le FLOAT X Factory 2025 et 75 kg | A affiche 165 psi, un repère de rebond de 7 clics et 25–30 % de SAG. |
| DOC-03 | Ouvrir Repères et limites | Consulter les plages, les milieux, les valeurs FOX disponibles et les liens vers les notices. Les minimums inconnus sont indiqués. |
| DOC-04 | Sélectionner une autre année ou un autre modèle de suspension | Aucun préréglage FOX spécifique n’est calculé pour ce composant. |
| REG-01 | Partir sans relevé de clics pour les deux FOX | Préparer le brouillon. Priorité aux références applicables, sinon milieux indicatifs. Aucun transfert automatique dans B. |
| REG-02 | Déclarer 11 clics de rebond réellement disponibles à l’arrière | La plage devient 0–11 et le milieu passe à 6 si la valeur est libre. |
| REG-03 | Ouvrir une base sans pression de pneu relevée | 1,5 bar AV et 1,7 bar AR sont proposés si les limites saisies le permettent. Une référence compatible et sourcée prime sur ces valeurs. |
| REG-04 | Saisir zéro clic puis enregistrer | Le zéro est conservé dans B et ne devient pas un milieu. |
| REG-05 | Toucher une valeur à l’étape Vélo puis fermer sans valider | La valeur initiale reste inchangée. Valider ne modifie que le brouillon. |
| REG-06 | Changer une pression de suspension | Le SAG du côté concerné est à remesurer. Aucun SAG cible ne devient une mesure. |
| REG-07 | Enregistrer une version manuelle et changer le poids du profil | Le relevé validé reste intact. Le repère théorique est recalculé. |

## Sortie et ressentis

| Code | Test | Résultat attendu |
|---|---|---|
| SOR-01 | Ouvrir Vélo | Un seul tableau. Aucun terrain, second relevé ni bloc Mon montage. |
| SOR-02 | Valider une base préchargée | Le choix entre confirmation des valeurs et utilisation des seuls relevés est proposé. |
| SOR-03 | Ouvrir Sortie et choisir une photo | Six passages disponibles. Le lieu, la date, la pratique, la météo et le sol sont demandés à cette étape. Altitude et température restent facultatives. |
| SOR-04 | Reprendre le dernier lieu | L’altitude associée est reprise. La date de la nouvelle sortie est conservée. |
| SOR-05 | Mémoriser une base par pratique et la reprendre | Le montage doit correspondre. Les valeurs sont vérifiées avant reprise. |
| SOR-06 | Utiliser Retour ou le fil d’Ariane | La saisie se retrouve à l’étape précédente. En cours d’essai, confirmer d’abord la remise en B. |
| RES-01 | Choisir le ressenti de fourche | Une seule réponse, adaptée au passage, ou Top ou Non évalué. |
| RES-02 | Choisir le ressenti d’amortisseur | Le choix est indépendant de la fourche. |
| RES-03 | Choisir le ressenti des pneus | Une réponse pour la paire avec distinction avant ou arrière selon le problème. |
| RES-04 | Appuyer sur Tout est top | Trois Top, aucune proposition C, accès à l’enregistrement de B. |
| RES-05 | Signaler trois problèmes | Les trois réponses sont archivées. Un seul équipement est travaillé à la fois. |

## Conseils et bilan

| Code | Test | Résultat attendu |
|---|---|---|
| ABC-01 | Ouvrir le comparatif | A = référence constructeur, B = réglage effectif au départ, C = proposition d’amélioration. C est absent sans essai. |
| CON-01 | Freinage, fourche qui plonge, 9 clics de compression BV | C indique 8 clics. La butée fermée à 0 interdit de fermer davantage. |
| CON-02 | Talonnage arrière, 175 psi et 34 % de SAG, limite suffisante | Le contrôle à l’arrêt propose au plus 180 psi et demande une nouvelle mesure. |
| CON-03 | Signaler un talonnage avec SAG en cible ou trop faible | Aucune augmentation automatique. Un contrôle du matériel est proposé. |
| CON-04 | Signaler une perte de grip du pneu | En présence d’une référence pertinente, examiner un petit pas vers elle. Sinon contrôler le montage et saisir les valeurs manuellement. |
| CON-05 | Signaler un choc de jante ou un talonnage en même temps qu’un autre symptôme | Priorité au contrôle du matériel. Aucune incitation à reproduire le choc. |
| CON-06 | Modifier C ou lancer un essai libre | Une seule variable change et une molette évolue d’un clic maximum. |
| RAD-01 | Modifier un des six axes du radar | La répartition conserve 100 points. Les effets affichés sont des estimations. |
| BIL-01 | Voter Mieux puis conserver C | Une version est créée et la fiche conserve B, C et la décision. |
| BIL-02 | Voter Moins bien et revenir à B | L’essai est archivé et le réglage de départ est actif. |
| BIL-03 | Conserver B sans modification | Les trois ressentis et le contexte restent consultables sans essai artificiel. |
| BIL-04 | Interrompre un essai | Le retour au réglage initial est confirmé. La fiche est marquée Interrompu. |

## Historique et données

| Code | Test | Résultat attendu |
|---|---|---|
| HIS-01 | Filtrer par pratique, lieu, terrain, sol ou résultat | Seules les fiches correspondantes s’affichent. |
| HIS-02 | Comparer deux versions | Les différences apparaissent par composant et par valeur. |
| HIS-03 | Réutiliser une version ou refaire une sortie | Les valeurs reprises restent vérifiables. Une nouvelle sortie démarre à la date du jour. |
| HIS-04 | Imprimer une fiche | Le contexte, les ressentis, le résultat et les réglages figurent sur la fiche. |
| DAT-01 | Exporter puis réimporter une sauvegarde dans une session de test | Vélos, relevés, versions et fiches restent associés. |
| DAT-02 | Recharger une sortie non terminée | Le brouillon local ou l’essai engagé est récupéré sur le même navigateur. |
| DAT-03 | Ouvrir une fois en ligne puis revenir hors connexion | L’application mise en cache peut s’ouvrir sur un navigateur compatible. Les liens externes nécessitent le réseau. |

## Périmètre des données

Les plages de clics sont des repères ajustables. Les butées du matériel installé et le marquage le plus restrictif priment. Les pressions des pneus dépendent notamment du pneu et de la jante. Les limites de saisie informatiques ne sont pas des prescriptions constructeur.

- [FOX 36 et 38, manuel 2025](https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm)
- [FOX FLOAT X, manuel 2025 et tableau de rebond](https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x)
- [FOX, réglages disponibles sur le FLOAT X](https://ridefox.com/pages/fox-float-x)
- [ENDURO, amplitudes mesurées sur la FOX 38 GRIP X2](https://enduro-mtb.com/en/fox-38-grip-x2-best-mtb-fork-test/)

## Évolutions hors version

| Code | Piste |
|---|---|
| EVO-01 | Catalogue multimarque par référence et millésime |
| EVO-02 | Météo et altitude automatiques |
| EVO-03 | Configuration des modes moteur |
| EVO-04 | Télémétrie réelle et analyse avancée |

