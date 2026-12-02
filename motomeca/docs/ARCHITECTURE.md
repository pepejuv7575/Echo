# MotoMeca Pro – Dossier de conception

Ce document couvre les livrables 1, 2, 4 et 5 du cahier des charges. Le livrable 3 (prototype) est le code du dossier `motomeca/app`.

---

## 1. Architecture

### 1.1 Vue d'ensemble

```
┌──────────────────────────── App mobile (Flutter, iOS + Android) ────────────────────────────┐
│  UI (écrans) ── State (Riverpod) ── Repositories ── Cache local (SQLite/Drift + fichiers)    │
│  Modules : Garage · Diagnostic · Fiches · Schémas · Vidéo · Entretien · IA · Outils · Forum │
│  Natif : caméra, micro, flash, capteurs, notifications locales, TTS / STT                   │
└──────────────┬──────────────────────────────────────────────────────────────┬────────────────┘
               │ HTTPS (JWT)                                                 │ HLS / téléchargements
┌──────────────▼───────────── Backend Supabase (UE) ───────────┐   ┌────────▼────────┐
│ Postgres + RLS · Auth · Storage (photos, factures)           │   │ CDN vidéo       │
│ Edge Functions : vin-decoder, plate-lookup, ai-gateway,      │   │ (Bunny/Mux/     │
│   pricing, offline-pack-builder, billing-webhooks            │   │  Cloudflare)    │
└──────────────┬────────────────────────────────────────────────┘   └─────────────────┘
               │
   Services tiers : LLM (chat, vision, audio) · fournisseurs de pièces (API) ·
   Dons (optionnel) · API d'immatriculation sous licence · cartes
```

### 1.2 Choix techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Mobile | **Flutter** | Une seule base de code, rendu identique iOS/Android, bon support du SVG interactif (`flutter_svg` + hit-testing), du hors-ligne (Drift) et de la vidéo (`media_kit`/`better_player`). |
| Prototype actuel | WebView Android + HTML/JS hors ligne | Compilable sans dépendances par GitHub Actions ; l'UI et les données JSON sont réutilisables pour valider le parcours. |
| Backend | **Supabase** (région UE) | Postgres relationnel (les données techniques sont très structurées), RLS pour protéger les données de chaque utilisateur, Storage, Auth, hébergement UE pour le RGPD. |
| Vidéo | CDN HLS avec URLs signées | Lecture adaptative, chapitres (WebVTT), téléchargement hors ligne pour tous. |
| IA | Passerelle `ai-gateway` (Edge Function) | Clés API côté serveur, quotas d'usage équitable par utilisateur, contexte moto injecté (modèle, fiches, couples), journalisation anonymisée. |
| Modèle | **100 % gratuit** | Aucun abonnement, aucune publicité, aucune fonction verrouillée. |

### 1.3 Mode hors ligne

- **Pack par moto** généré côté serveur (`offline-pack-builder`) : JSON des fiches + schémas SVG + images WebP + vidéos optionnelles, versionné et signé.
- Stockage local : Drift (SQLite) pour les données, fichiers locaux pour les médias.
- Synchronisation du carnet : file d'attente locale → envoi à la reconnexion (dernier écrit gagne, horodatage serveur).

### 1.4 Structure de la base de données (Postgres)

```sql
-- Référentiel véhicules
brand(id, name, country, logo_url)
model(id, brand_id, name, type, engine_type /*2T,4T,elec*/, cooling, final_drive)
model_variant(id, model_id, year_from, year_to, displacement_cc, market, vin_pattern, engine_code)

-- Contenu technique (versionné, sourcé)
procedure(id, slug, category, title, difficulty smallint, time_min, time_max, intro, source_id, status, version)
procedure_applicability(procedure_id, model_variant_id)              -- quelles motos
procedure_step(id, procedure_id, position, title, body, media_id, video_chapter_start_s)
procedure_tool(procedure_id, tool_id, required bool)
tool(id, name, level /*debutant..expert*/)
spec(id, model_variant_id, kind /*torque,clearance,pressure,capacity,fluid*/, label, value_num, unit, tolerance, note, source_id)
procedure_spec(procedure_id, spec_id)
safety_note(id, procedure_id, severity, body)
part(id, oem_ref, brand_id, name)                                      -- référence d'origine
part_fitment(part_id, model_variant_id, qty, diagram_id, diagram_callout)
part_equivalent(part_id, aftermarket_brand, aftermarket_ref, verified bool)
diagram(id, model_variant_id, kind /*exploded,wiring,circuit,timing*/, svg_url, source_id)
diagram_hotspot(diagram_id, element_id, part_id, wire_color, label)
video(id, procedure_id, hls_url, duration_s, lang, provider /*own,youtube*/, youtube_id)

-- Diagnostic
symptom(id, slug, label, icon)
diag_node(id, symptom_id, kind /*question,result*/, text)
diag_edge(from_node, to_node, answer_label, position)
diag_cause(id, node_id, label, frequency_pct, difficulty, cost_min, cost_max, check_text, procedure_id)
diag_cause_override(cause_id, model_variant_id, frequency_pct)        -- pannes typiques d'un modèle
fault_code(id, system /*obd,brand*/, brand_id, code, blink_pattern, label, causes, procedure_id)

-- Utilisateurs (RLS : chaque ligne appartient à user_id)
profile(user_id, locale, plan /*free,pro*/, pro_until, consent_marketing, created_at)
garage_bike(id, user_id, model_variant_id, nickname, vin_encrypted, odometer_km, purchase_date)
maintenance_plan_item(id, model_variant_id, op_code, interval_km, interval_months, procedure_id)
maintenance_log(id, bike_id, op_code, done_at, odometer_km, cost, done_by, note)
maintenance_attachment(id, log_id, storage_path, kind /*photo,invoice*/)
reminder(id, bike_id, op_code, due_km, due_date, notified_at)

-- Communauté
forum_thread(id, model_id, user_id, title, created_at)
forum_post(id, thread_id, user_id, body, media, created_at, moderation_state)
procedure_rating(procedure_id, user_id, stars, comment)
user_repair(id, user_id, model_variant_id, title, body, media, license /*CC BY-SA*/, review_state)

-- Traçabilité juridique
source(id, kind /*oem_license,partner,community,in_house*/, licensor, contract_ref, valid_until, territory)
```

Chaque donnée technique est rattachée à une **source** (§5) : on peut retirer d'un coup tout le contenu d'un contrat qui expire.

---

## 2. Arborescence des écrans (wireframes décrits)

```
Onboarding (3 écrans : valeur, permissions, ajout moto)
└─ Barre d'onglets : Accueil · Diagnostic · Fiches · Entretien · Outils
   ├─ Accueil
   │   ├─ Carte « moto sélectionnée » (photo, modèle, km, bouton MAJ km)
   │   ├─ Bloc « Entretien à prévoir » (3 rappels les plus urgents)
   │   └─ Grille de raccourcis (Diagnostic, Codes, Fiches, Schémas, Entretien, IA, Outils, Garage)
   ├─ Mon garage → Fiche moto (infos, km, carnet, packs hors ligne) → Ajouter une moto
   │   └─ Ajout : onglets Marque/Modèle (filtre par type) · VIN (décodage) · Plaque (service sous licence)
   ├─ Diagnostic
   │   ├─ Liste des symptômes (gros boutons avec icône)
   │   ├─ Question (1 question plein écran, 2–5 réponses en gros boutons, fil d'Ariane)
   │   ├─ Résultat : causes classées (barre de fréquence, difficulté ●●●○○, coût, vérification, lien fiche)
   │   ├─ Codes défaut (recherche, filtre marque, clignotements animés)
   │   ├─ Identifier un bruit (arbre guidé ; analyse audio IA en version connectée)
   │   └─ Identifier une fuite (couleur/odeur ; photo IA en version connectée)
   ├─ Fiches
   │   ├─ Catégories → liste (difficulté, temps) – toutes les fiches sont libres
   │   └─ Fiche : en-tête (difficulté, temps, outillage) + onglets
   │       Étapes · Couples & données · Pièces · Vidéo · Schéma · Sécurité
   │       └─ Mode atelier : étape en plein écran, gros boutons ⏮ 🔊 🎤 ⏭, écran toujours allumé
   ├─ Schémas : vue éclatée (pinch-zoom, toucher une pièce → fiche pièce), électrique (filtre par fil/couleur), circuits, calage ; export PDF
   ├─ Entretien : Plan (statut OK/Bientôt/À faire) · Carnet (photos, factures, export PDF revente) · Hivernage/Remise en route
   ├─ Assistant IA : chat contextuel, micro, mode mains libres, langue
   ├─ Outils : calculateurs, lampe, niveau, minuteur, outillage, pièces & prix, garages à proximité
   ├─ Communauté : forum par modèle, partages de réparations, notes des fiches
   └─ Réglages : langues, thème, mode gants, export/suppression des données (RGPD)
```

Principes d'ergonomie : cibles tactiles ≥ 56 dp, contraste AA, thème sombre par défaut, mode gants (+20 % de texte), une action principale par écran, voix pour les mains sales.

---

## 3 bis. Modèle : application 100 % gratuite

Toutes les fonctions sont gratuites : fiches complètes, vues éclatées, vidéos guidées, plan d'entretien détaillé, export PDF, outils. Pas d'abonnement, pas de publicité, pas de compte obligatoire.
Pistes pour financer l'hébergement et la création de contenu : dons volontaires, mécénat d'équipementiers (sans placement de produit dans les fiches), contributions de la communauté, licences de données à tarif associatif.

## 4. Plan de développement

| Phase | Durée indicative | Contenu |
|---|---|---|
| **0 – Prototype** (ce dépôt) | fait | Parcours complet hors ligne : garage, VIN, diagnostic 8 symptômes, 4 fiches, 5 schémas, entretien, outils, mains libres. |
| **MVP (V1)** | 4–6 mois | Flutter iOS/Android, Supabase, comptes, 20 modèles les plus vendus FR/BE, 40 fiches par modèle (entretien courant + freins + transmission + électricité de base), vidéos maison sur 15 fiches, rappels push, carnet avec photos/factures + export PDF, hors ligne par moto, RGPD complet. |
| **V2** | +4 mois | IA (chat contextuel, photo, audio), vues éclatées avec références d'origine, schémas électriques complets, comparateur de prix et liens fournisseurs, recherche par plaque, 100 modèles, 6 langues. |
| **V3** | +6 mois | Communauté (forum, partages modérés, notes), fiches moteur lourdes (réfection 2T/4T, boîte), anciennes et électriques, espace pro (multi-motos clients, devis). |
| **V4** | continu | Interface OBD Bluetooth (lecture/effacement de codes, données en direct), partenariats concessions, marketplace de pièces. |

Équipe MVP : 2 développeurs mobiles, 1 backend, 1 designer, 1 mécanicien-rédacteur, 1 vidéaste à temps partiel, 1 responsable contenu/licences.

---

## 5. Obtenir les données techniques légalement

Les manuels d'atelier, microfiches et schémas constructeur sont protégés par le droit d'auteur et souvent par le droit des bases de données. **Ils ne doivent pas être copiés, scannés ni récupérés automatiquement sans licence.** Les sources légales possibles :

1. **Licences constructeurs et importateurs** : contrats de licence pour les données d'atelier. Dans l'UE, le règlement (UE) n° 168/2013 (véhicules de catégorie L) oblige les constructeurs à donner aux opérateurs indépendants accès aux informations de réparation et d'entretien, contre une redevance raisonnable. Négocier un droit de rediffusion pour une application grand public est un contrat à part.
2. **Éditeurs de données techniques** : les éditeurs de revues et de bases techniques moto (type RTM / ETAI, Haynes, Clymer, fournisseurs de données pour garages). On achète une licence API/données avec un territoire et une durée définis.
3. **Équipementiers et fabricants de pièces** : catalogues de compatibilité et fiches de montage (chaînes, freins, filtres, batteries…). Ils les fournissent souvent volontiers parce que ça fait vendre leurs pièces. C'est aussi la source des **équivalents de références**.
4. **Contenu maison** : mécaniciens salariés qui démontent, mesurent, photographient et filment sur de vraies motos (achetées ou prêtées par des concessions partenaires). Les textes, photos, vidéos et schémas redessinés appartiennent alors à MotoMeca. Les valeurs numériques (couples, jeux) sont des faits, mais leur **compilation** depuis un manuel protégé reste risquée : vérifier ou mesurer, et sourcer.
5. **Communauté** : partages publiés sous licence explicite (ex. CC BY-SA ou licence accordée à MotoMeca dans les CGU), modérés et vérifiés par un mécanicien avant d'être mis en avant. Pas de scans de manuels acceptés.
6. **Vidéos YouTube** : intégration par le lecteur officiel (API IFrame / YouTube Data API) seulement, conformément aux CGU YouTube. Pas de téléchargement hors ligne des vidéos tierces : le hors-ligne est réservé aux vidéos maison.
7. **Données ouvertes** : codes OBD génériques (SAE J2012 / ISO 15031-6, libellés génériques), décodage WMI/VIN (ISO 3779, listes publiques de WMI).
8. **Immatriculation** : uniquement via un prestataire agréé (accès SIV en France, DIV en Belgique), avec le consentement de l'utilisateur.

Gouvernance : la table `source` relie chaque donnée à son contrat (territoire, date de fin) ; une revue juridique a lieu avant chaque nouveau type de contenu ; une procédure de retrait existe pour les signalements.

### RGPD (rappel)

Hébergement UE, minimisation des données (VIN chiffré, plaque jamais stockée en clair), consentements séparés (compte, marketing, analyse), export et suppression du compte depuis l'app, registre des traitements, DPA signés avec les sous-traitants (Supabase, LLM, CDN, paiement), audio et photos envoyés à l'IA non conservés par défaut.

---

## Questions ouvertes (à valider avec le porteur du projet)

1. Marché de lancement : France + Belgique en premier (données SIV/DIV, prix en €) ?
2. Financement de l'app gratuite : bénévolat/communauté, dons, mécénat d'équipementiers sans publicité ?
3. Budget pour les licences de données et la production vidéo : il détermine le nombre de modèles couverts au MVP.
4. Cible prioritaire : particuliers débutants, passionnés ou garages ? Cela change l'ordre des fonctions (espace pro, multi-clients).
