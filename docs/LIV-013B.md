# LIV-013B · Garage mobile 0.13.0-rc.2

Demande du PO du 28 décembre 2026. La bêta occupe uniquement /beta/ sur Pages. La PR fonctionnelle reste à valider. Aucun changement de schéma, aucun transfert du carnet de production. Aucun frais engagé.

## US-014 · Choisir son équipement
Une seule carte pour le vélo actif, sélecteur Mes vélos et cinq lignes d’équipement. La pression ouvre le réglage, le nom ouvre la fiche. Les champs du matériel sont enregistrés par fiche. Les limites et identifiants sont facultatifs. Les montages exemples nécessitent une sélection explicite. Les photos et repères FOX sont conservés.

## ADR-003 · Recette isolée
La branche de diffusion ajoute uniquement le dossier beta, copie statique de gravity avec manifeste et titre distincts. La PWA utilise le chemin /beta/ pour isoler le nom IndexedDB, le brouillon, le cache FOX et le service worker. Même origine Pages, donc séparation logique et non frontière de sécurité. Aucun import implicite. Utiliser Sauvegarde pour transférer une copie. Les vélos de démonstration restent modifiables. Supabase continue de diffuser les seuls repères FOX de l’édition 1.

## TEST-016 · Auto-revue
Tests Node existants et tests/atelier.mjs. Avec Playwright, servir la copie de gravity sous beta sur localhost:8281 puis exécuter tests/garage.py. Réseau catalogue coupé pour cette recette. Tailles 320, 375, 390, 414 et 1200 px, 6 fiches, pneu avant, changement et ajout de vélo, annulation, persistance, pression et base bêta distincte. Safari iPhone réel reste à vérifier par le PO.

## Diffusion
Ne pas fusionner la PR produit sans recette. Seule la copie de test dans beta est prévue pour l’accès public. Pour la retirer, annuler le commit de diffusion sans purger les données du navigateur. Les installations hors ligne peuvent subsister. Pour la recette, ouvrir la carte du vélo, vérifier la variante de fourche, effectuer un relevé puis rouvrir le carnet. Ne pas importer de sauvegarde sans conserver l’original.
