# Modèle relationnel cible — v0.1.1 r2 (proposé)
Les noms suivants sont des noms logiques à figer avant migration. Les huit tables historiques et les deux tables A4 restent intactes pendant la transition.

```mermaid
erDiagram
 MARQUES ||--o{ MODELES : fabrique
 MODELES ||--o{ VARIANTES : decline
 VARIANTES ||--o{ MONTAGES : velo
 VARIANTES ||--o{ MONTAGES : equipement
 ATTRIBUTS ||--o{ DONNEES : definit
 VARIANTES ||--o{ DONNEES : caracterise
 VARIANTES ||--o{ CONNAISSANCES : documente
 SOURCES ||--o{ DONNEES : prouve
 SOURCES ||--o{ CONNAISSANCES : prouve
 SOURCES ||--o{ MONTAGES : prouve
 SOURCES o|--o{ VARIANTES : identifie
 VARIANTES ||--o| SUSPENSION_TECHNOLOGIES : legacy
 SUSPENSION_TECHNOLOGIES ||--o{ SUSPENSION_REGLAGES : legacy
 VARIANTES ||--o{ SUSP_REVISION : versionne
 SUSP_REVISION ||--o{ SUSP_INSTANCE : compose
 TECH_TYPE ||--o{ SUSP_INSTANCE : type
 SUSP_INSTANCE o|--o{ SUSP_INSTANCE : parent
 SUSP_REVISION ||--o{ SUSP_COMMAND : expose
 SUSP_INSTANCE ||--o{ SUSP_COMMAND : cible
 COMMAND_TYPE ||--o{ SUSP_COMMAND : semantique
 UNIT o|--o{ SUSP_COMMAND : unit
 SUSP_COMMAND ||--o{ SUSP_OPTION : choix
 SUSP_COMMAND ||--o{ SUSP_DEPENDENCY : depend
 SUSP_COMMAND ||--o{ SUSP_DEPENDENCY : conditionne
 SUSP_COMMAND ||--o{ SUSP_GUIDE : prescrit
 SUSP_GUIDE ||--o{ SUSP_GUIDE_VALUE : valeurs
 SUSP_REVISION ||--o{ SUSP_MEASUREMENT_DEF : definit
 SUSP_INSTANCE o|--o{ SUSP_MEASUREMENT_DEF : cible
 SUSP_MEASUREMENT_DEF ||--o{ SUSP_MEASUREMENT_EVIDENCE : preuve
 SUSP_EVIDENCE ||--o{ SUSP_MEASUREMENT_EVIDENCE : document
 SUSP_REVISION ||--o{ SUSP_FACT_REF : rattache
 DONNEES ||--o{ SUSP_FACT_REF : fait
 SUSP_INSTANCE o|--o{ SUSP_FACT_REF : cible
 SOURCES ||--o{ SUSP_EVIDENCE : extrait
 SUSP_INSTANCE ||--o{ SUSP_INSTANCE_EVIDENCE : preuve
 SUSP_EVIDENCE ||--o{ SUSP_INSTANCE_EVIDENCE : document
 SUSP_COMMAND ||--o{ SUSP_COMMAND_EVIDENCE : preuve
 SUSP_EVIDENCE ||--o{ SUSP_COMMAND_EVIDENCE : document
 SUSP_GUIDE ||--o{ SUSP_GUIDE_EVIDENCE : preuve
 SUSP_EVIDENCE ||--o{ SUSP_GUIDE_EVIDENCE : document
 PHYSICS_MODEL ||--o{ PHYSICS_BINDING : version
 SUSP_INSTANCE ||--o{ PHYSICS_BINDING : module
 SUSP_REVISION ||--o{ RELEASE_ITEM : inclut
 RELEASE ||--o{ RELEASE_ITEM : fige
 RELEASE ||--o{ RELEASE_CHANNEL : selectionne
```

## Dictionnaire (PK, FK, UQ; tous les objets internes dans gravity)
| Table | Clés et champs essentiels | Règles |
|---|---|---|
| marques/modeles/variantes | id text, FKs marque/modele, domaine, millesime, generation, declinaison, ref_fabricant, statut | conserver identifiants; variante = combinaison matérielle suffisamment précise; OEM/tune/firmware si nécessaire |
| montages | id, velo_id, equipement_id, poste, domaine, source_id, statut | FK composite domaine; montage d'origine distinct du vélo réel |
| attributs/donnees | attribut id, domaine, format, unité; donnée id, variante, valeur, nature, convention, conditions, source, page, revision, statut | conserver faits, établir correspondance unique pour les bornes des commandes; ne pas maintenir deux autorités |
| connaissances/sources | sujet, explication, source/page/statut; source id, titre, url, version, collecte | sources versionnées ou métadonnées figées dans preuve |
| suspension_technologies/reglages | legacy, PK variante / variante+code | lecture de transition seulement après bascule |
| susp_revision | PK(variante_id,rev), domaine FK (variante,domaine), statut, completeness, created_at, reviewer, validated_at, supersedes_rev | rev > 0; domaine FORK/SHOCK; révision validée immuable; nouvelle révision pour correction |
| tech_type | PK(code,version), famille, schema_params_version, libellé, description | code stable; air, coil, hybrid, air.chamber, damping.circuit, bottomout, friction, electronic, etc. |
| susp_instance | PK(variante_id,rev,instance_key), type_code+type_version FK, parent_key FK même révision, role, params jsonb, availability AST, ordre | instances multiples; parent sans cycle; chambre positive/négative/ramp, equalization independent/automatic/unknown; pas de champ pression implicite |
| command_type | PK(code,version), quantity_kind, type_value, widget_kind, description pédagogique, canonical_unit FK, semantic_version | ex spring.pressure, rebound.low, compression.mid, bottomout.hydraulic, lever; nouveau type connu ou module requis |
| unit | PK(code,version), dimension, symbol, conversion_to_si définie | psi/bar/Pa, mm/m, N/mm, lbf/in, click, position; conversions dimensionnelles testées; pas de conversion click -> coefficient |
| susp_command | PK(variante_id,rev,command_key), instance_key FK même révision, type_code+type_version FK, libelle, description, access pilot/workshop/info, value_type, unit_code+unit_version FK, range_kind, min,max,step numeric, advertised_clicks int, positions_count int, counting_origin, positive_direction, order_index, availability AST, validation_status, editable, safety_flags | range_kind bounded/unbounded/not_applicable/unknown; bornes inclusives; pas >0; unité compatible; positions != intervalles; origine et direction obligatoires pour clics; aucune plage inventée; absence de preuve = non éditable |
| susp_option | PK(variante_id,rev,command_key,option_key), label, ordre, meaning, availability AST | FK command; codes stables indépendants du texte |
| susp_dependency | PK(variante_id,rev,command_key,depends_on_key), kind | deux FK command même révision; graphe acyclique; AST référence uniquement ces clés ou contexte déclaré |
| susp_guide | PK(variante_id,rev,guide_key), command_key FK, nature factory/manufacturer, context AST, priority, status | version et conditions; guides ne remplacent pas valeurs relevées |
| susp_guide_value | PK(variante_id,rev,guide_key,value_key), value_type, number/bool/option_key ou intervalle, unit | exact XOR, FK option si enum; applicabilité explicite; valeurs dans limites et pas sauf intervalle cible justifié |
| susp_measurement_def | PK(variante_id,rev,metric_key), instance_key FK nullable, metric_type, label, unit_code FK, method | définition de mesure, jamais une commande; valeurs observées uniquement dans carnet local |
| susp_measurement_evidence | PK(metric composite,evidence_id,field_path) | FK mesure + preuve |
| susp_fact_ref | PK(variante_id,rev,fact_id), instance_key nullable, data_id FK | référence donnees (révision et variante correspondantes) sans copie; mesure locale non publiée; faits liés aux commandes éventuelles par preuve/règle de projection |
| susp_evidence | PK evidence_id, source_id FK, source_title,url,doc_version,locator,checked_at, applicability, digest facultatif | métadonnées immuables, page ou section, pas de copie intégrale non autorisée |
| susp_instance_evidence | PK(instance composite, evidence_id, field_path) | FK instance + preuve; établit technologie et attributs |
| susp_command_evidence | PK(command composite, evidence_id, field_path) | FK commande + preuve; plage, sens et accès sourcés séparément |
| susp_guide_evidence | PK(guide composite, evidence_id, field_path) | FK guide + preuve |
| physics_model | PK(model_code,model_version), required_inputs_schema, output_schema, level, assumptions | registre code local autorisé, pas de code distant |
| physics_binding | PK(instance composite, model_code,model_version), parameter_refs, calibration_id nullable, applicability | FK modèle et instance; données sources requises, pas de mapping clic/coef sans calibration |
| release | PK(release_id), schema_version, digest, manifest, created_at, validated_by | immuable, uniquement révisions validées |
| release_item | PK(release_id,variante_id), rev FK, digest | un seul état par variante/édition, fermeture transitive de toutes références |
| release_channel | PK(channel), release_id FK | pointeur beta/prod changé atomiquement après autorisation, rollback = repointage |
| public.suspension_editions_v1 | PK(release_id), payload JSONB, sha256, schema_version, published_at | snapshot figé, lecture seule RLS; aucune donnée de travail, toutes éditions publiques déjà validées |
| public.suspension_channels_v1 | PK(channel), release_id FK | lecture seule publique, écritures service contrôlé |

FK composite systématique sur variante/révision pour toute association. Index sur FK et recherche marque/modèle/année; aucune suppression en cascade de révision publiée. Éviter références polymorphes sans FK. Valeur et limites numériques en NUMERIC; sérialisation JSON avec précision contrôlée. Révision figée via rôle publication + trigger; validation transactionnelle contrôle cohérence multi-tables, cycles, sources, exactitude des types et statut des dépendances. Les faits legacy doivent être épinglés par ID immuable ou version, pas seulement par libellé. Ne jamais modifier les faits historiques utilisés dans une édition.

## Données locales (hors Supabase)
GarageComponent(instanceId, variantId, revision, releaseId, customIdentity), SetupVersion(id, timestamp, equipmentSnapshot, commandValues, measures, engineVersion), Trial(id, beforeId, afterId, outcome, context), MeasuredValue(metricId, value, unit, time, method). Les commandes et mesures sont des dictionnaires par clé stable, pas des colonnes. Snapshot historique ou copie immuable; absence != null (inconnu) != 0. Restauration ancienne version exige confirmation compatibilité avec matériel courant, aucune conversion implicite. Migration old keys par table de correspondance versionnée, sinon conserver raw legacy.

## Amendement S1
Voir A4-RESPONSE.md S1 (autorité, alias, gel transitif), ddl-candidate.sql (noyau FK/trigger), semantic-contract.md et publication-protocol.md. Nouveau registre context_type versionné, bundle digest, calibration versionnée, snapshot de faits/provenances figé, preuves par propriété. release_channel interne décrit désormais l'événement de promotion, public.suspension_channels_v1 est l'unique pointeur autoritatif ; pas de duplication éditable. DDL candidate non exhaustive : A3 complète les relations du diagramme et invariants avant migration.
