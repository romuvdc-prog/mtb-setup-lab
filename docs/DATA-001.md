# DATA-001 à DATA-007 · Dictionnaire de saisie
Bleu dans Excel = obligatoire. Les contraintes conditionnelles figurent sous chaque tableau.

## marques

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
nom | TEXT | oui | Nom commercial normalisé

## modeles

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
marque_id | TEXT | oui | Identifiant de la table marques
domaine | TEXT | oui | Catégorie technique du modèle ou de la variante · BIKE,FORK,SHOCK,TYRE,MOTOR
famille | TEXT | non | Gamme commerciale
nom | TEXT | oui | Nom commercial normalisé

## sources

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
titre | TEXT | oui | Titre de la publication
url | TEXT | oui | Lien HTTPS vers le document original
version_doc | TEXT | non | Édition ou indice du document
collecte | date | oui | Date de consultation AAAA-MM-JJ

## variantes

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
modele_id | TEXT | oui | Identifiant de la table modeles
domaine | TEXT | oui | Catégorie technique du modèle ou de la variante · BIKE,FORK,SHOCK,TYRE,MOTOR
millesime | INTEGER | non | Année modèle applicable
generation | TEXT | non | Génération commerciale ou technique
declinaison | TEXT | oui | Version précise du produit
ref_fabricant | TEXT | non | Référence fabricant exacte
source_id | TEXT | non | Identifiant de la table sources
statut | TEXT | oui | Étape du contrôle. Commencer en brouillon · brouillon,controle,valide

Source requise au statut valide.

## montages

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
velo_id | TEXT | oui | Identifiant de la table variantes
type_velo | TEXT | oui | Constante BIKE pour contrôler le lien · BIKE
poste | TEXT | oui | Position sur le montage constructeur · fourche,amortisseur,pneu_av,pneu_ar,moteur
equipement_id | TEXT | oui | Identifiant de la table variantes
domaine | TEXT | oui | Catégorie technique du modèle ou de la variante · BIKE,FORK,SHOCK,TYRE,MOTOR
source_id | TEXT | non | Identifiant de la table sources
page_doc | TEXT | non | Page ou section de la preuve
statut | TEXT | oui | Étape du contrôle. Commencer en brouillon · brouillon,controle,valide

Source requise au statut valide.

## attributs

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
domaine | TEXT | oui | Catégorie technique du modèle ou de la variante · BIKE,FORK,SHOCK,TYRE,MOTOR
libelle | TEXT | oui | Nom du paramètre, par exemple gomme ou firmware
unite | TEXT | oui | Unité explicite ou sans unité si approprié
format_valeur | TEXT | oui | Type attendu par l’attribut · nombre,texte

## donnees

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
variante_id | TEXT | oui | Identifiant de la table variantes
domaine | TEXT | oui | Catégorie technique du modèle ou de la variante · BIKE,FORK,SHOCK,TYRE,MOTOR
attribut_id | TEXT | oui | Identifiant de la table attributs
format_valeur | TEXT | oui | Type attendu par l’attribut · nombre,texte
nombre | numeric | non | Valeur numérique dans l’unité de l’attribut
texte | TEXT | non | Valeur pour un attribut textuel
nature | TEXT | oui | Origine de la valeur, distincte du statut de contrôle · constructeur,usine,conseil,mesure,hypothese,retour
convention | TEXT | non | Sens des clics, référence de mesure ou méthode
conditions | TEXT | non | Domaine de validité et conditions de mesure
source_id | TEXT | non | Identifiant de la table sources
page_doc | TEXT | non | Page ou section de la preuve
revision | INTEGER | oui | Numéro entier positif par série de valeurs
statut | TEXT | oui | Étape du contrôle. Commencer en brouillon · brouillon,controle,valide

Source requise au statut valide. Valeur, convention et conditions également obligatoires. Respecter le format de l’attribut.

## connaissances

Champ | Type | Requis | Définition
---|---|---|---
id | TEXT | oui | Code stable unique dans la table
variante_id | TEXT | non | Identifiant de la table variantes
sujet | TEXT | oui | Thème technique ou symptôme
explication | TEXT | oui | Synthèse pédagogique avec limites
conditions | TEXT | non | Domaine de validité et conditions de mesure
source_id | TEXT | non | Identifiant de la table sources
page_doc | TEXT | non | Page ou section de la preuve
statut | TEXT | oui | Étape du contrôle. Commencer en brouillon · brouillon,controle,valide

Source requise au statut valide.
