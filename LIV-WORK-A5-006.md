# Appui Work à A5 • COPIL-006 • 30 décembre 2026

Sur la base de #35 à 71fa4bb86d913631d3e7053a1cfdbf965b07b883, les 16 tests existants passent mais la commande legacy du workflow échoue au lot 2 après 49 insertions. Les 73 faits FOX portent le texte manual_group_not_exact_sku. La validation appelle get sur cette chaîne.

Le correctif 71971286eb10bab8e56fdd9c2d74e728f77dca7d conserve ce niveau, le fabricant, la famille, le millésime et la configuration pour le format A5-KB-FOX-003. Il conserve le contenu brut et refuse les autres chaînes. Aucun SKU déduit. Les lots restent inchangés.

## Reproduction locale

Depuis cette branche, A2 et A5 désignent deux copies locales des PR #22 à d028054908b15fa7081778b1b770821bcab4f30b et #21 à 97c724bec3d683b1a461618d6412ff6ab3bb440d.

```sh
python3 -B -m unittest discover -s tools/a5-collector -v
python3 -B tools/a5-collector/check_qualification.py \
  "${A2:?}/docs/architecture/suspensions/fox38-my26-qualification.json" \
  "${A5:?}/data/kb-suspensions/mvp/qualification-evidence-006.json"
```

Python 3.12.16 et SQLite temporaire. 19/19 tests réussis. Reprise entre processus après deux fichiers, puis deux autres, puis quatre fichiers ignorés sur rejeu. Export identique octet par octet à une base neuve chargée en ordre inverse. Chaque entrée garde sa clé, son contenu brut, son URL et son repère.

- 49 + 85 + 54 + 8 = 196 entrées, dont 168 faits et 28 identités. Zéro collision, zéro entrée publiable.
- Les états du collecteur incluent les identités. 169 documented, 15 conditional, 5 conflict et 7 unknown. Les cinq conflits déclarés persistent malgré zéro conflit détecté entre valeurs comparables.
- 8/8 pointeurs A2 concordent avec les identifiants et périmètres du lot 4. 22/22 liens A5 distincts concordent sur jeu, identifiant, révision, fabricant, propriété, valeur, unité et URL. Ils couvrent 8 FOX et 14 RockShox. Aucune ligne ajoutée aux 196.
- Huit mutations rejetées en essais ponctuels. Côté A2, suppression du recouvrement, identifiant modifié, pointeur déplacé et preuves vides. Côté A5, unité modifiée, valeur nulle, révision booléenne et publication activée.

Le compteur de doublons comparables vaut zéro car les périmètres diffèrent. A2 et A5 signalent néanmoins le même plafond FLOAT des lots 2 et 4. Même URL, section, valeur, nature et unité. Conserver les deux traces comme une seule source potentielle, sans étendre à Rhythm. Les huit empreintes documentaires du lot 4 manquent. La comparaison ne valide ni révision de notice, ni équipement réel, ni conditions d’application.

A5 peut reprendre le correctif sur #35 après revue. A4 garde la revue documentaire indépendante. Aucun workflow lancé, aucune collecte réseau constructeur, aucune écriture distante en base, aucun changement de production ou coût.
