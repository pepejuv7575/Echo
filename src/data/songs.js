// =============================================================
//  Bibliothèque de tablatures intégrée (harmonica diatonique en Do)
//  Toutes les mélodies sont du domaine public ou des compositions
//  originales écrites pour cette application.
//
//  Syntaxe : 4 = souffler, -4 = aspirer, ' = bend, o = overblow,
//            :2 = durée en temps, _ = silence, | = barre de mesure,
//            # = commentaire / section
// =============================================================

export const DIFFICULTIES = ['Débutant', 'Intermédiaire', 'Avancé'];
export const CATEGORIES = ['Noël', 'Blues', 'Folk', 'Rock', 'Classique', 'Country'];

export const SONGS = [
  // ---------------------------------------------------------- DÉBUTANT
  {
    id: 'au-clair-de-la-lune',
    title: 'Au clair de la lune',
    origin: 'Chanson traditionnelle française (XVIIIe s.)',
    category: 'Folk',
    difficulty: 'Débutant',
    bpm: 90,
    beatsPerBar: 4,
    notes: 'Se joue dans le registre aigu (trous 6 à 8). Attention : au trou 8, la note soufflée est plus haute que la note aspirée.',
    tab: `# Au clair de la lune, mon ami Pierrot
7 7 7 -8 | 8:2 -8:2 | 7 8 -8 -8 | 7:4
# Prête-moi ta plume pour écrire un mot
7 7 7 -8 | 8:2 -8:2 | 7 8 -8 -8 | 7:4
# Ma chandelle est morte, je n'ai plus de feu
-8 -8 -8 -8 | -6:2 -6:2 | -8 7 -7 -6 | 6:4
# Ouvre-moi ta porte pour l'amour de Dieu
7 7 7 -8 | 8:2 -8:2 | 7 8 -8 -8 | 7:4`
  },
  {
    id: 'frere-jacques',
    title: 'Frère Jacques',
    origin: 'Comptine traditionnelle française',
    category: 'Folk',
    difficulty: 'Débutant',
    bpm: 100,
    beatsPerBar: 4,
    notes: 'Idéal pour apprendre à enchaîner souffle et aspiration sur les trous 4, 5 et 6.',
    tab: `# Frère Jacques, frère Jacques
4 -4 5 4 | 4 -4 5 4
# Dormez-vous ? Dormez-vous ?
5 -5 6:2 | 5 -5 6:2
# Sonnez les matines, sonnez les matines
6:0.5 -6:0.5 6:0.5 -5:0.5 5 4 | 6:0.5 -6:0.5 6:0.5 -5:0.5 5 4
# Ding, ding, dong ! Ding, ding, dong !
4 3 4:2 | 4 3 4:2`
  },
  {
    id: 'ode-a-la-joie',
    title: 'Ode à la joie',
    origin: 'Ludwig van Beethoven — 9e Symphonie (1824)',
    category: 'Classique',
    difficulty: 'Débutant',
    bpm: 100,
    beatsPerBar: 4,
    notes: 'Mélodie très connue, presque uniquement en notes conjointes sur les trous 3 à 6.',
    tab: `5 5 -5 6 | 6 -5 5 -4 | 4 4 -4 5 | 5:1.5 -4:0.5 -4:2
5 5 -5 6 | 6 -5 5 -4 | 4 4 -4 5 | -4:1.5 4:0.5 4:2
-4 -4 5 4 | -4 5:0.5 -5:0.5 5 4 | -4 5:0.5 -5:0.5 5 -4 | 4 -4 3:2
5 5 -5 6 | 6 -5 5 -4 | 4 4 -4 5 | -4:1.5 4:0.5 4:2`
  },
  {
    id: 'when-the-saints',
    title: 'When the Saints Go Marching In',
    origin: 'Gospel traditionnel américain',
    category: 'Folk',
    difficulty: 'Débutant',
    bpm: 110,
    beatsPerBar: 4,
    notes: 'Un classique de La Nouvelle-Orléans. Tenez bien les notes longues sans forcer.',
    tab: `# Oh when the saints…
4 5 -5 6:4
# …go marching in
4 5 -5 6:4
# Oh when the saints go marching in
4 5 -5 6:2 5:2 4:2 5:2 -4:4
# Oh Lord, I want to be in that number
5 5 -4 4:3 4 5:2 6:2 6 -5:3
# When the saints go marching in
5 -5 6:2 5:2 4:2 -4:2 4:4`
  },
  {
    id: 'vive-le-vent',
    title: 'Vive le vent (Jingle Bells)',
    origin: 'James Lord Pierpont (1857)',
    category: 'Noël',
    difficulty: 'Débutant',
    bpm: 120,
    beatsPerBar: 4,
    notes: 'Le refrain le plus célèbre de Noël ! Beaucoup de « 5 » soufflés : gardez un souffle léger.',
    tab: `# Refrain
5 5 5:2 | 5 5 5:2 | 5 6 4:1.5 -4:0.5 | 5:4
-5 -5 -5:1.5 -5:0.5 | -5 5 5 5:0.5 5:0.5 | 5 -4 -4 5 | -4:2 6:2
5 5 5:2 | 5 5 5:2 | 5 6 4:1.5 -4:0.5 | 5:4
-5 -5 -5:1.5 -5:0.5 | -5 5 5 5:0.5 5:0.5 | 6 6 -5 -4 | 4:4`
  },
  {
    id: 'oh-susanna',
    title: 'Oh! Susanna',
    origin: 'Stephen Foster (1848)',
    category: 'Country',
    difficulty: 'Débutant',
    bpm: 110,
    beatsPerBar: 4,
    notes: 'Un standard country/folk joyeux, parfait pour travailler la régularité.',
    tab: `4:0.5 -4:0.5 | 5 6 6 -6:1.5 6:0.5 | 5 4:1.5 -4:0.5 5 5 | -4 4 -4:2
4:0.5 -4:0.5 | 5 6 6 -6:1.5 6:0.5 | 5 4:1.5 -4:0.5 5 5 | -4 -4 4:2
# Refrain
-5:2 -5 -6:2 -6 6 6 | 5 4 -4:2
4:0.5 -4:0.5 | 5 6 6 -6:1.5 6:0.5 | 5 4:1.5 -4:0.5 5 5 | -4 -4 4:2`
  },
  {
    id: 'clementine',
    title: 'Oh My Darling, Clementine',
    origin: 'Chanson traditionnelle américaine (1884)',
    category: 'Country',
    difficulty: 'Débutant',
    bpm: 110,
    beatsPerBar: 3,
    notes: 'Valse à 3 temps. Le 3 soufflé (Sol) descend sous le 4 : visez bien le trou.',
    tab: `4 4 4:2 3:2 | 5 5 5:2 4:2 | 4 5 6:2 6:2 -5 5 -4:3
-4 5 -5:2 -5:2 5 -4 5:2 4:2 | 4 5 -4:2 3:2 -3 -4 4:3`
  },
  {
    id: 'blues-debutant',
    title: 'Mon premier blues',
    origin: 'Composition originale (Harmonica Facile)',
    category: 'Blues',
    difficulty: 'Débutant',
    bpm: 84,
    beatsPerBar: 4,
    notes: 'Grille de blues en 12 mesures en 2e position (« cross harp ») : sur un harmonica en Do, on joue en Sol. Jouez « shuffle » (balancé).',
    tab: `# I (Sol) — mesures 1 à 4
-2 -2 -3 -4 | -4 -3 -2:2 | -2 -2 -3 -4 | -4 -3 -2:2
# IV (Do) — mesures 5-6 · I (Sol) — mesures 7-8
4 4 -4 5 | 5 -4 4:2 | -2 -2 -3 -4 | -4 -3 -2:2
# V (Ré) · IV (Do) · I (Sol) · V (Ré)
-4 -5 -6:2 | 5 -4 4:2 | -2:2 -3 -2 | -1 -1 -1:2`
  },

  // ---------------------------------------------------------- INTERMÉDIAIRE
  {
    id: 'douce-nuit',
    title: 'Douce nuit (Stille Nacht)',
    origin: 'Franz Xaver Gruber (1818)',
    category: 'Noël',
    difficulty: 'Intermédiaire',
    bpm: 66,
    beatsPerBar: 3,
    notes: 'Jouez lentement et tout en douceur. Monte jusqu\'au trou 9 aspiré : bon exercice du registre aigu.',
    tab: `6:1.5 -6:0.5 6 5:3 | 6:1.5 -6:0.5 6 5:3
-8:2 -8 -7:3 | 7:2 7 6:3
-6:2 -6 7:1.5 -7:0.5 -6 | 6:1.5 -6:0.5 6 5:3
-6:2 -6 7:1.5 -7:0.5 -6 | 6:1.5 -6:0.5 6 5:3
-8:2 -8 -9:1.5 -8:0.5 -7 | 7:3 8:3
7:1.5 6:0.5 5 6:1.5 -5:0.5 -4 | 4:6`
  },
  {
    id: 'mon-beau-sapin',
    title: 'Mon beau sapin (O Tannenbaum)',
    origin: 'Mélodie traditionnelle allemande (XVIe s. / 1824)',
    category: 'Noël',
    difficulty: 'Intermédiaire',
    bpm: 84,
    beatsPerBar: 3,
    notes: 'La note -3 (Si) demande une aspiration bien centrée et détendue.',
    tab: `# Phrase A
3 | 4:0.75 4:0.25 4 -4 | 5:0.75 5:0.25 5:1.5 5:0.5 | -4:0.5 5:0.5 -5 -3 | -4 4:2
# Phrase B (deux fois)
6:0.5 6:0.5 5 -6 | 6:0.5 -5:0.5 -5:2 | -5:0.5 -4:0.5 6 -5 | 5:3
6:0.5 6:0.5 5 -6 | 6:0.5 -5:0.5 -5:2 | -5:0.5 -4:0.5 6 -5 | 5:3
# Phrase A
3 | 4:0.75 4:0.25 4 -4 | 5:0.75 5:0.25 5:1.5 5:0.5 | -4:0.5 5:0.5 -5 -3 | -4 4:2`
  },
  {
    id: 'we-wish-you',
    title: 'Nous vous souhaitons un joyeux Noël',
    origin: 'Chant traditionnel anglais (We Wish You a Merry Christmas)',
    category: 'Noël',
    difficulty: 'Intermédiaire',
    bpm: 112,
    beatsPerBar: 3,
    notes: 'Se joue dans le registre aigu (trous 6 à 9).',
    tab: `6 | 7 7:0.5 -8:0.5 7:0.5 -7:0.5 | -6 -6 -6
-8 -8:0.5 8:0.5 -8:0.5 7:0.5 | -7 6 6
8 8:0.5 -9:0.5 8:0.5 -8:0.5 | 7 -6 6:0.5 6:0.5
-6 -8 -7 | 7:3`
  },
  {
    id: 'joie-dans-le-monde',
    title: 'Joie dans le monde (Joy to the World)',
    origin: 'Lowell Mason d\'après G. F. Haendel (1839)',
    category: 'Noël',
    difficulty: 'Intermédiaire',
    bpm: 96,
    beatsPerBar: 4,
    notes: 'Commence par une gamme descendante complète du trou 7 au trou 4 : excellent exercice.',
    tab: `7:2 -7:1.5 -6:0.5 | 6:3 -5 | 5:2 -4:2 | 4:3
6 | -6:3 -6 | -7:3 -7 | 7:3
7 | 7 -7 -6 6 | 6:1.5 -5:0.5 5:2
7 | 7 -7 -6 6 | 6:1.5 -5:0.5 5:2
5 5 5 5 | 5:0.5 -5:0.5 6:3
-5:0.5 5:0.5 | -4 -4 -4 -4:0.5 5:0.5 | -5:3
5:0.5 -4:0.5 | 4 7:2 -6 | 6:1.5 -5:0.5 5 -5 | 5:2 -4:2 | 4:4`
  },
  {
    id: 'les-anges',
    title: 'Les anges dans nos campagnes',
    origin: 'Noël traditionnel français (XVIIIe s.) — version simplifiée',
    category: 'Noël',
    difficulty: 'Intermédiaire',
    bpm: 100,
    beatsPerBar: 4,
    notes: 'Le « Gloria » est une longue vocalise : respirez avant chaque phrase et gardez un souffle régulier.',
    tab: `# Couplet
5 5 5 6 | 6:1.5 -5:0.5 5:2 | 5 -4 5 6 | 5:1.5 -4:0.5 4:2
5 5 5 6 | 6:1.5 -5:0.5 5:2 | 5 -4 5 6 | 5:1.5 -4:0.5 4:2
# Gloria
5:2 -6:0.5 6:0.5 -5:0.5 5:0.5 | -5 6 5 -4
-4:2 6:0.5 -5:0.5 5:0.5 -4:0.5 | 5 -5 -4 4
# in excelsis Deo
3 4 -4 5 | -4:2 4:2
# Gloria (reprise)
5:2 -6:0.5 6:0.5 -5:0.5 5:0.5 | -5 6 5 -4
-4:2 6:0.5 -5:0.5 5:0.5 -4:0.5 | 5 -5 -4 4
3 4 -4 5 | -4:2 4:2`
  },
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    origin: 'John Newton (1779), mélodie « New Britain » (1829)',
    category: 'Folk',
    difficulty: 'Intermédiaire',
    bpm: 76,
    beatsPerBar: 3,
    notes: 'Registre aigu (trous 6 à 9). Au trou 8 et 9, le souffle est plus haut que l\'aspiration.',
    tab: `6 | 7:2 8:0.5 7:0.5 | 8:2 -8 | 7:2 -6 | 6:2
6 | 7:2 8:0.5 7:0.5 | 8:2 -8 | 9:5
8 | 9:1.5 8:0.5 9:0.5 8:0.5 | 7:2 6 | -6:1.5 7:0.5 7:0.5 -6:0.5 | 6:2
6 | 7:2 8:0.5 7:0.5 | 8:2 -8 | 7:5`
  },
  {
    id: 'berceuse-brahms',
    title: 'Berceuse de Brahms',
    origin: 'Johannes Brahms — Wiegenlied, op. 49 n°4 (1868)',
    category: 'Classique',
    difficulty: 'Intermédiaire',
    bpm: 84,
    beatsPerBar: 3,
    notes: 'Contient un saut d\'octave (4 → 7). Jouez très doucement.',
    tab: `5:0.5 5:0.5 6:2 | 5:0.5 5:0.5 6:2 | 5:0.5 6:0.5 7 -7 | -6 -6 6
-4:0.5 5:0.5 -5:2 | -4:0.5 5:0.5 -5:2 | -4:0.5 -5:0.5 -7:0.5 -6:0.5 6 -7 | 7:3
4:0.5 4:0.5 7:2 | -6:0.5 -5:0.5 6:2 | 5:0.5 4:0.5 -5 6 -6 | 6:3
4:0.5 4:0.5 7:2 | -6:0.5 -5:0.5 6:2 | 5:0.5 4:0.5 -5 5 -4 | 4:3`
  },
  {
    id: 'scarborough-fair',
    title: 'Scarborough Fair',
    origin: 'Ballade traditionnelle anglaise',
    category: 'Folk',
    difficulty: 'Intermédiaire',
    bpm: 88,
    beatsPerBar: 3,
    notes: 'Mélodie modale (mode de ré dorien) jouée en 3e position sur un harmonica en Do.',
    tab: `-4:2 -4 | -6:2 -6 | -6 5:1.5 -5:0.5 | 5 -4:2
-6 7:2 | -8 7:2 | -6 -7 6 | -6:3
-8:2 -8 | -8:2 7 | -6:2 -6 | 6 -5:2 | 5 4:2
-4:2 -6 | 6:2 -5 | 5 -4 4 | -4:3`
  },
  {
    id: 'boogie-rock',
    title: 'Boogie rock du garage',
    origin: 'Composition originale (Harmonica Facile)',
    category: 'Rock',
    difficulty: 'Intermédiaire',
    bpm: 132,
    beatsPerBar: 4,
    notes: 'Motif « boogie » rock’n’roll sur une grille de 12 mesures, 2e position (Sol). Jouez en croches bien régulières.',
    tab: `# I (Sol) × 4 mesures
-2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5 | -2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5
-2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5 | -2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5
# IV (Do) × 2 · I (Sol) × 2
4:0.5 5:0.5 6:0.5 -6:0.5 7:0.5 -6:0.5 6:0.5 5:0.5 | 4:0.5 5:0.5 6:0.5 -6:0.5 7:0.5 -6:0.5 6:0.5 5:0.5
-2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5 | -2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5
# V (Ré) · IV (Do) · I (Sol) · final
-4:0.5 -5:0.5 -6:0.5 -7:0.5 7:0.5 -7:0.5 -6:0.5 -5:0.5 | 4:0.5 5:0.5 6:0.5 -6:0.5 7:0.5 -6:0.5 6:0.5 5:0.5
-2:0.5 -3:0.5 -4:0.5 5:0.5 -5:0.5 5:0.5 -4:0.5 -3:0.5 | -2:2 _:2`
  },

  // ---------------------------------------------------------- AVANCÉ
  {
    id: 'greensleeves',
    title: 'Greensleeves',
    origin: 'Chanson traditionnelle anglaise (XVIe s.)',
    category: 'Classique',
    difficulty: 'Avancé',
    bpm: 76,
    beatsPerBar: 3,
    notes: 'Mélodie en mineur : bend -6\' (Sol♯), bend soufflé 9\' (Fa♯) et overblow 5o (Fa♯). Un vrai défi !',
    tab: `# Couplet
-6 | 7:2 -8 | 8:1.5 -9:0.5 8 | -8:2 -7 | 6:1.5 -6:0.5 -7 | 7:2 -6 | -6:1.5 -6':0.5 -6 | -7:2 -6' | 5:2
-6 | 7:2 -8 | 8:1.5 -9:0.5 8 | -8:2 -7 | 6:1.5 -6:0.5 -7 | 7:1.5 -7:0.5 -6 | -6':1.5 5o:0.5 -6' | -6:3 | -6:2
# Refrain
9:3 | 9:1.5 9':0.5 8 | -8:2 -7 | 6:1.5 -6:0.5 -7 | 7:2 -6 | -6:1.5 -6':0.5 -6 | -7:2 -6' | 5:2
9:3 | 9:1.5 9':0.5 8 | -8:2 -7 | 6:1.5 -6:0.5 -7 | 7:1.5 -7:0.5 -6 | -6':1.5 5o:0.5 -6' | -6:3 | -6:2`
  },
  {
    id: 'blues-des-bends',
    title: 'Le blues des bends',
    origin: 'Composition originale (Harmonica Facile)',
    category: 'Blues',
    difficulty: 'Avancé',
    bpm: 76,
    beatsPerBar: 4,
    notes: 'Blues lent en 2e position utilisant les bends -1\', -2\', -2\'\', -3\', -3\'\' et -4\'. Vérifiez chaque bend avec l\'accordeur.',
    tab: `# I (Sol) — mesures 1 à 4
-2 -3' -3 -4 | -4' -4 -3:2 | -2 -3'' -3' -2 | -2:4
# IV (Do) — mesures 5-6
4 -4' -4 5 | -5 5 -4:2
# I (Sol) — mesures 7-8
-3 -3' -2:2 | -2'' -2:3
# V (Ré) · IV (Do) · I (Sol) · turnaround
-4 -5 -6 -5 | 5 -4 4:2 | -2 -3'' -3' -2 | -1' -1 -1:2`
  },
  {
    id: 'express-de-minuit',
    title: 'L\'express de minuit (train blues)',
    origin: 'Composition originale (Harmonica Facile)',
    category: 'Blues',
    difficulty: 'Avancé',
    bpm: 150,
    beatsPerBar: 4,
    notes: 'Imitation de train : rythme « chug » régulier sur les trous 1-2, sifflet avec bend -4\' et overblow 4o.',
    tab: `# Le train démarre
-2:0.5 -2:0.5 2:0.5 2:0.5 -2:0.5 -2:0.5 2:0.5 2:0.5 | -2:0.5 -2:0.5 2:0.5 2:0.5 -2:0.5 -2:0.5 2:0.5 2:0.5
-1:0.5 -1:0.5 1:0.5 1:0.5 -1:0.5 -1:0.5 1:0.5 1:0.5 | -2:0.5 -2:0.5 2:0.5 2:0.5 -2:0.5 -2:0.5 2:0.5 2:0.5
# Le sifflet
-4':2 -4:2 | -5 4o -4:2 | -4':2 -4:2 | -3'' -3' -2:2
# Pleine vitesse
-2:0.5 -2:0.5 2:0.5 2:0.5 -2:0.5 -2:0.5 2:0.5 2:0.5 | -3:0.5 -3:0.5 3:0.5 3:0.5 -3:0.5 -3:0.5 3:0.5 3:0.5
-2:0.5 -2:0.5 2:0.5 2:0.5 -2:0.5 -2:0.5 2:0.5 2:0.5 | -4':2 -4:2
# Arrivée en gare
-4 -3 -2 -1' | -1:2 _:2`
  }
];
