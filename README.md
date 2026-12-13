# 🎵 Harmonica Facile

Application Android **100 % gratuite, hors ligne, sans publicité** pour apprendre l'harmonica diatonique 10 trous (Richter, Do par défaut, 12 tonalités au choix).

## Fonctionnalités
- **20 tablatures intégrées** (domaine public ou compositions originales), dont **6 chants de Noël** : Vive le vent, Douce nuit, Mon beau sapin, Nous vous souhaitons un joyeux Noël, Joie dans le monde, Les anges dans nos campagnes.
- Code couleur : **bleu = souffler**, **orange = aspirer**, **violet = bend**, **rose = overblow**.
- **Défilement automatique** avec tempo réglable, métronome visuel + sonore, décompte, lecture de la mélodie par synthétiseur.
- **Éditeur** de tablatures avec clavier harmonica, aperçu en direct, sauvegarde locale, export/import.
- **Harmonica interactif** : touchez un trou pour entendre la note, bends et overblows, tableau complet des notes.
- **Guides illustrés** : tenue, Pucker vs Tongue Blocking, respiration, bends pas à pas, overblows.
- **Accordeur** via le micro (analyse locale FFT + YIN) avec mode cible pour travailler les bends.

## Stack
React 18 + Vite + Tailwind CSS + Capacitor 7 (Android). Icônes Lucide embarquées, polices système, sons générés par la Web Audio API : aucune ressource réseau.

## Compiler l'APK

### Option A — Automatique avec GitHub (rien à installer)
Chaque `push` sur la branche `main` lance le workflow `.github/workflows/build-apk.yml`.
1. Onglet **Actions** du dépôt → attendre la coche verte (≈ 5-8 min).
2. Onglet **Releases** → télécharger `HarmonicaFacile.apk`.
3. Relancer manuellement : Actions → « Compiler l'APK Android » → **Run workflow**.

### Option B — Sur votre ordinateur (Windows / Mac / Linux)
Prérequis : [Node.js 22 LTS](https://nodejs.org) et [Android Studio](https://developer.android.com/studio) (ouvrez-le une fois pour installer le SDK).

```bash
npm install
npm run android:init      # build web + création du projet android/ + permissions micro
npm run android:open      # ouvre Android Studio
```
Dans Android Studio : **Build › Build App Bundle(s) / APK(s) › Build APK(s)**.
L'APK se trouve dans `android/app/build/outputs/apk/debug/app-debug.apk`.

Après une modification du code : `npm run android:sync` puis recompiler.

En ligne de commande (sans ouvrir Android Studio) :
- Windows : `cd android` puis `gradlew.bat assembleDebug`
- Mac / Linux : `cd android && ./gradlew assembleDebug`

(Java 21 requis : utilisez celui fourni avec Android Studio, dossier `jbr`, via la variable `JAVA_HOME`.)

## Installer sur le téléphone
1. Copiez l'APK sur le téléphone (câble USB, Google Drive, e-mail…) ou téléchargez-le depuis la page Releases.
2. Ouvrez-le ; Android demande d'autoriser l'installation d'applications inconnues pour cette source : acceptez.
3. Au premier lancement de l'accordeur, autorisez le micro.

## Syntaxe des tablatures
| Symbole | Signification |
|---|---|
| `4` | souffler trou 4 |
| `-4` ou `(4)` | aspirer trou 4 |
| `-4'` `-3''` `-3'''` | bend ½ ton, 1 ton, 1 ton ½ |
| `8'` `10''` | bend soufflé |
| `6o` / `-7o` | overblow / overdraw |
| `5:2` `-4:0.5` | durée en temps |
| `_` | silence |
| `\|` | barre de mesure |
| `# texte` | section ou paroles |
