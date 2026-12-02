# MotoMeca Pro (branche `motomeca-pro`)

Assistant mécanique moto pour Android, **100 % gratuit** : sans abonnement, sans publicité, et tout fonctionne hors ligne.

## Télécharger l'APK
Onglet **Releases** du dépôt → dernière version « MotoMeca Pro » → `MotoMecaPro.apk`.
L'APK est recompilé automatiquement par GitHub Actions à chaque push sur cette branche.

## Ce que contient le prototype
- **Mon garage** : plusieurs motos (23 marques, 73 modèles), kilométrage, décodage VIN (constructeur + année)
- **Diagnostic** par arbre de décision : 8 symptômes, causes classées par fréquence avec difficulté, coût et vérification
- **Codes défaut** OBD génériques, avec recherche
- **28 fiches complètes** (transmission, freinage, moteur 2T/4T jusqu'à la réfection, électricité, alimentation, suspensions, partie cycle, refroidissement, accessoires) : étapes, couples, pièces et équivalents, sécurité
- **Vidéo guidée pour chaque fiche** : lecture animée étape par étape, pièce animée sur la vue éclatée, voix off, sous-titres, chapitres, ralenti, boucle
- **22 vues éclatées / schémas interactifs**, export PDF
- **Plan d'entretien détaillé** par kilométrage jusqu'à 48 000 km, rodage, échéances liées au temps, export PDF
- **Mode atelier mains libres** : lecture vocale des étapes, commandes vocales « suivant / précédent / répète / couples / stop »
- **Entretien** : rappels selon le km et la date, carnet avec photos de factures et export PDF pour la revente, listes d'hivernage et de remise en route
- **Outils** : rapport de transmission, cylindrée, mélange 2T, conversions, lampe torche, niveau à bulle, minuteur, outillage par niveau
- **Recherche et assistant hors ligne** : loupe 🔍 sur tous les écrans, recherche dans tout le contenu (étapes, couples, pannes, codes, pièces, outils, modèles), tolère fautes et accents (« plakette », « demare pas »), filtres, recherche vocale, liens directs vers l'étape ou la pièce exacte ; l'assistant répond directement aux questions de couple ou de code
- Thème sombre/clair, mode gants, 100 % hors ligne, données locales uniquement (RGPD)

⚠️ Les valeurs techniques sont **indicatives** : le manuel constructeur du modèle fait foi.

## Structure
```
motomeca/app/src/main/java/.../MainActivity.java   pont natif (flash, voix, vibration, liens)
motomeca/app/src/main/assets/                      interface + données (HTML/CSS/JS)
motomeca/docs/ARCHITECTURE.md                      architecture, BDD, écrans, plan, stratégie données
```
