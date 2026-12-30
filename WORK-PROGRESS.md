# COPIL-006 • Appui A5 • 30 décembre 2026

Branche Work issue de #35 à 71fa4bb86d913631d3e7053a1cfdbf965b07b883. Échec reproduit au lot 2 malgré les 16 tests initiaux au vert. Adaptation du périmètre historique FOX et trois tests de régression. 19/19 réussis avec Python 3.12.16. Rejeu local complet 49 + 85 + 54 + 8. Aucun changement de collecte, de données candidates ou de workflow.

Reprise avec python3 -B -m unittest discover -s tools/a5-collector -v. Examiner séparément les recouvrements documentaires entre lots avant toute conclusion de qualification.

## Contrôle croisé

[Rapport et commandes](LIV-WORK-A5-006.md). 8 pointeurs A2 et 22 liens A5 concordants sur les champs contrôlés. Reprise par A5 sur la branche de #35 après revue du correctif Work. A4 conserve la qualification indépendante. Aucun GO de publication.
