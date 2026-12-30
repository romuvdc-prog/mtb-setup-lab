# Deux pilotes · bêta 1711 · fiche commune

[Ouvrir la bêta](https://romuvdc-prog.github.io/mtb-setup-lab/beta/mvp-1702/ouvrir.html?build=1711) · [Critères A1](https://github.com/romuvdc-prog/mtb-setup-lab/issues/36) · [Périmètre A4](https://github.com/romuvdc-prog/mtb-setup-lab/pull/34#issuecomment-8200742465)

**Avant de commencer** — Attendre l’accord de séance A4. Deux pilotes P et Q présents et deux appareils. Vérifier 1711 dans À propos, synchronisation terminée, aucun changement en attente. Chacun exporte son propre JSON via Paramètres → Sauvegarde et restauration. Garder les fichiers séparés, lisibles et privés. Utiliser uniquement des carnets fictifs. Si un carnet contient des données à préserver, s’arrêter avant toute modification. Ne rien modifier physiquement sur le vélo.

| Étape | Action des pilotes | Observation attendue |
|---|---|---|
| 1 · 07 | Chacun note son thème, son vélo et sa version synchronisée. Dans le comparatif, modifier un brouillon C fictif et revenir via Garage puis Réglages. | Vélo et brouillon conservés, B inchangé. |
| 2 · 05 | Choisir son propre export JSON et annuler au premier écran de remplacement. Ne jamais confirmer l’import. | Même profil, garage, brouillon et historique. |
| 3 · 04 | P ouvre la bêta déjà chargée en mode avion, change le pseudo fictif en P-OFF, enregistre, revient en ligne et synchronise. | Indication hors ligne puis une seule nouvelle version, aucune duplication. |
| 4 · 02 | Après synchronisation des deux côtés, sur le même appareil, P se déconnecte. Q se connecte personnellement puis se déconnecte. P revient. Chacun choisit son propre compte Google. | Aucune trace du précédent profil, thème, garage, C ou historique, même pendant le chargement. P retrouve P-OFF. |
| 5 · 03 | Sur un second appareil sans travail local en attente, P ouvre sa copie distante après vérification de la version et sauvegarde. Sur les deux appareils synchronisés à la même version, mettre le second hors ligne. Enregistrer P-2 sur le second. Enregistrer puis synchroniser P-1 sur le premier. Reconnecter le second. | Conflit signalé, P-2 local et P-1 distant conservés. Ne pas forcer de restauration. Garder les deux copies et passer la main à A4. |

À chaque étape noter uniquement le numéro, Safari ou PWA, les versions avant/après, le résultat et le premier écart. Masquer noms, photos, adresses et identifiants. Ne jamais transmettre de jeton, export ou capture de connexion. Arrêter dès qu’une donnée étrangère, une perte, une demande de remplacement inattendue ou un mauvais build apparaît.

**Compte rendu unique** — transmettre les cinq lignes ensemble à A4. Sur appareil partagé, ne pas laisser de session Google ni de sauvegarde accessible à l’autre pilote. Si cette confidentialité est impossible, reporter l’étape 4.

## Réservé à la QA

- 01 exige des sessions réelles et des traces expurgées de refus en lecture et écriture dans les deux sens, avec témoins positifs et invariance propriétaire/révision. Deux carnets distincts ne suffisent pas. Aucun essai d’écriture croisée sur les carnets existants.
- 06 exige un protocole indépendant de refus et révocation. Aucune troisième autorisation, révocation ou mutation dans cette fiche.
- Les étapes 03, 05 et 07 sont partielles. Résolution de conflit, restauration complète, archives, panne et quota sur clone, puis parcours local et connecté Safari/PWA complet selon #36 restent à qualifier. Aucune étape de cette fiche ne vaut visa.
