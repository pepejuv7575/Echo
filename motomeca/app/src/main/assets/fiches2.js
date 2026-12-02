/* MotoMeca Pro – fiches complémentaires (toutes gratuites).
 * Chaque étape peut désigner une pièce (hp) de la vue éclatée : elle est animée dans la vidéo guidée.
 * Valeurs techniques GÉNÉRIQUES et indicatives : le manuel du modèle fait foi.
 */
"use strict";
(function () {
  const st = (t, d, hp) => ({ t, d, hp });

  // Pièce animée pour chaque étape des 4 premières fiches
  const HP = {
    kitchaine: [null, "chaine", "cache", "pignon", "chaine", "axe", "couronne", "pignon", "axe", "chaine", "tendeur", "axe", "cache"],
    plaquettes: [null, "plaquettes", "axe", "corps", "plaquettes", "pistons", "pistons", "plaquettes", "corps", "purge", "disque"],
    vidange: [null, "carter", "carter", "filtre", "carter", "filtre", "carter", "mano", null],
    batterie: ["batt", "batt", "reg", "batt", "batt", "batt"]
  };
  Object.keys(HP).forEach((id) => FICHES[id].steps.forEach((s, i) => { if (HP[id][i]) s.hp = HP[id][i]; }));

  Object.assign(FICHES, {
    tension: {
      t: "Réglage de la tension de chaîne", needs: "chaine", diff: 1, time: "15 – 30 min",
      intro: "À contrôler tous les 1 000 km environ. Une chaîne trop tendue abîme les roulements de boîte et de roue ; trop détendue, elle peut sauter.",
      tools: ["Règle ou mètre ruban", "Clé pour l'écrou d'axe et les tendeurs", "Clé dynamométrique", "Béquille d'atelier (selon méthode du manuel)"],
      steps: [
        st("Mettre la moto dans la position du manuel", "Le manuel précise la position de mesure : béquille latérale, roues au sol, ou béquille d'atelier. Elle change la valeur de flèche à respecter.", null),
        st("Trouver le point le plus tendu", "Faites tourner la roue arrière lentement (point mort) et repérez l'endroit où la chaîne est la plus tendue : une chaîne s'use de façon irrégulière.", "chaine"),
        st("Mesurer la flèche", "Au milieu du brin inférieur, poussez la chaîne vers le haut puis vers le bas : l'écart total est la flèche. Comparez avec la valeur du manuel.", "chaine"),
        st("Desserrer l'écrou d'axe", "Desserrez l'écrou d'axe juste assez pour que la roue puisse coulisser, et les contre-écrous des tendeurs.", "axe"),
        st("Régler les tendeurs", "Tournez les deux vis de tendeur du même nombre de quarts de tour. Vissez pour tendre, dévissez pour détendre (puis poussez la roue vers l'avant).", "tendeur"),
        st("Vérifier l'alignement", "Les repères gravés doivent indiquer la même graduation à gauche et à droite. Une roue désalignée use le kit et dégrade la tenue de route.", "tendeur"),
        st("Serrer l'axe au couple", "Serrez l'écrou d'axe au couple, puis revérifiez la flèche : elle diminue souvent un peu au serrage.", "axe"),
        st("Bloquer et graisser", "Bloquez les contre-écrous des tendeurs, goupille neuve si écrou crénelé. Nettoyez et graissez la chaîne.", "chaine")
      ],
      specs: [["Flèche de chaîne", "souvent 20–40 mm (trails/enduros 40–60 mm)", "spec"], ["Écrou d'axe arrière", "≈ 65–130 N·m (plus sur monobras)", "torque"], ["Contre-écrous de tendeurs", "≈ 15–30 N·m", "torque"]],
      parts: [["Goupille fendue (écrou crénelé)", "Pièce d'origine", "Goupille inox au bon diamètre"], ["Graisse chaîne", "—", "Motul, Ipone, Castrol, Wurth…"]],
      safety: ["Moteur toujours COUPÉ pendant le contrôle : ne faites jamais tourner la roue au moteur.", "Ne roulez pas avec l'écrou d'axe desserré."],
      video: "reglage tension chaine", schema: "transmission"
    },

    courroie: {
      t: "Remplacement de la courroie de transmission", diff: 4, time: "3 – 6 h",
      intro: "Concerne la courroie secondaire des customs et de certaines routières. Sur beaucoup de modèles, il faut déposer le bras oscillant ou le carter primaire : lisez le manuel avant de commencer. (Pour un scooter, la courroie de variateur est une autre opération.)",
      tools: ["Béquille d'atelier / cric moto", "Jeu de douilles et clés Torx/Allen", "Clé dynamométrique", "Jauge de tension de courroie (pèse-courroie)", "Gants, cales"],
      steps: [
        st("Inspecter la courroie", "Cherchez les dents manquantes, fissures, effilochage, cailloux incrustés, et l'usure des poulies. Une seule dent manquante impose le remplacement.", "courroie"),
        st("Caler la moto", "Moto stable sur cric, roue arrière décollée, batterie débranchée si le manuel le demande.", null),
        st("Déposer les protections", "Retirez la protection de courroie et, selon le modèle, l'échappement côté courroie.", "carter"),
        st("Déposer la roue arrière", "Desserrez l'axe, détendez les tendeurs et dégagez la roue en notant l'ordre des entretoises.", "axe"),
        st("Libérer le passage de la courroie", "La courroie est d'un seul tenant : selon le modèle, déposez le bras oscillant ou le carter primaire et la poulie avant pour la faire passer. Photographiez chaque étape.", "pav"),
        st("Contrôler les poulies", "Remplacez une poulie dont les dents sont pointues ou creusées : elle détruirait la courroie neuve.", "par"),
        st("Poser la courroie neuve", "Ne pliez jamais la courroie à angle vif et ne la faites pas passer en force sur la poulie : les fibres internes casseraient.", "courroie"),
        st("Régler la tension", "Mesurez la flèche sous la force indiquée par le manuel (pèse-courroie), à froid, dans la position prescrite. Vérifiez l'alignement.", "tendeur"),
        st("Remonter et serrer", "Remontez dans l'ordre inverse, serrez l'axe et les fixations au couple, remontez les protections.", "axe"),
        st("Essai et contrôle", "Roulez quelques kilomètres prudemment puis recontrôlez la tension.", "courroie")
      ],
      specs: [["Flèche de courroie", "selon manuel, sous une force donnée (ex. 4,5 kg)", "spec"], ["Écrou d'axe arrière", "≈ 90–130 N·m (très variable)", "torque"]],
      parts: [["Courroie de transmission", "Référence d'origine via le VIN", "Gates, Bando… (même nombre de dents et largeur)"], ["Poulies (si usées)", "Pièce d'origine", "Adaptables selon modèle"]],
      safety: ["Bras oscillant ou carter primaire déposé : la moto doit être parfaitement calée.", "Une courroie pliée à angle vif est fragilisée même sans trace visible : ne la montez pas."],
      video: "remplacement courroie transmission moto", schema: "courroie"
    },

    cardan: {
      t: "Vidange du couple conique (cardan)", diff: 2, time: "30 – 45 min",
      intro: "Les motos à cardan ont une huile spécifique dans le couple conique arrière (et parfois dans la boîte et le carter d'arbre).",
      tools: ["Bac de vidange", "Clé ou douille pour les bouchons", "Seringue ou flacon à bec", "Clé dynamométrique"],
      steps: [
        st("Rouler quelques kilomètres", "L'huile tiède s'écoule mieux. Moto droite sur béquille centrale ou d'atelier.", null),
        st("Desserrer d'abord le bouchon de remplissage", "Toujours ouvrir le remplissage AVANT la vidange : si le bouchon est grippé, vous ne vous retrouvez pas carter vide.", "remplissage"),
        st("Vidanger", "Retirez le bouchon de vidange (souvent aimanté), laissez couler et inspectez : une pâte métallique fine est normale, des éclats non.", "vidange"),
        st("Remettre le bouchon de vidange", "Joint ou rondelle neuve, serrage au couple.", "vidange"),
        st("Remplir", "Versez l'huile de pont préconisée (type hypoïde, ex. GL-5, viscosité du manuel) jusqu'au niveau prescrit : bord inférieur de l'orifice ou quantité exacte.", "conique"),
        st("Fermer et contrôler", "Bouchon de remplissage avec joint neuf, au couple. Vérifiez qu'il n'y a pas de fuite au soufflet ou au joint de roue.", "soufflet")
      ],
      specs: [["Capacité", "souvent ≈ 150–250 ml (selon modèle)", "spec"], ["Huile", "huile de pont hypoïde, norme et viscosité du manuel", "spec"], ["Bouchons", "≈ 15–25 N·m", "torque"]],
      parts: [["Huile de transmission", "Huile constructeur", "Motul, Castrol, Liqui Moly (norme identique)"], ["Joints de bouchons", "Pièce d'origine", "Rondelles cuivre/alu"]],
      safety: ["Huile de pont : odeur forte, irritante. Gants recommandés.", "Une fuite au joint de roue peut atteindre le frein arrière : à corriger avant de rouler."],
      video: "vidange cardan couple conique moto", schema: "cardan"
    },

    purge: {
      t: "Purge et remplacement du liquide de frein", diff: 2, time: "45 min – 1 h 15",
      intro: "Le liquide de frein absorbe l'humidité de l'air : il se remplace en général tous les 2 ans. Une purge supprime aussi l'air d'un levier spongieux.",
      tools: ["Clé à œil pour vis de purge (souvent 8 ou 10 mm)", "Tuyau transparent + bocal", "Liquide neuf (flacon scellé)", "Seringue, chiffons, eau", "Clé dynamométrique"],
      steps: [
        st("Identifier le liquide", "Lisez le bouchon du bocal (DOT 4 le plus souvent). Ne mélangez jamais DOT 5 (silicone) avec DOT 3/4/5.1.", "mc"),
        st("Protéger", "Chiffons sur le réservoir et les peintures : le liquide de frein décape.", null),
        st("Vider le bocal", "Bocal horizontal (tournez le guidon). Aspirez l'ancien liquide à la seringue, essuyez, remplissez de neuf.", "mc"),
        st("Brancher le tuyau", "Tuyau transparent sur la vis de purge de l'étrier le plus éloigné, l'autre bout dans le bocal de récupération.", "etr1"),
        st("Purger", "Pressez le levier, maintenez-le, ouvrez la vis d'un quart de tour, refermez, relâchez. Répétez. Le niveau du bocal ne doit JAMAIS descendre sous le MIN.", "durite"),
        st("Passer au second étrier", "Continuez jusqu'à voir sortir un liquide clair sans bulles, puis faites l'autre étrier.", "etr2"),
        st("Cas de l'ABS", "Sur certains modèles, le modulateur se purge avec une procédure ou un outil spécifique : suivez le manuel.", "abs"),
        st("Serrer et vérifier", "Vis de purge au couple, capuchons remis. Niveau entre MIN et MAX, bouchon fermé.", "mc"),
        st("Contrôler avant de rouler", "Le levier doit être ferme et ne pas descendre sous pression constante. Sinon, recommencez ou faites contrôler.", "mc")
      ],
      specs: [["Vis de purge", "≈ 5–9 N·m (serrage léger)", "torque"], ["Raccords banjo", "≈ 20–35 N·m, rondelles neuves", "torque"], ["Intervalle", "en général tous les 2 ans", "spec"]],
      parts: [["Liquide de frein", "DOT indiqué sur le bocal", "Motul RBF, Castrol React, ATE… (même DOT)"], ["Rondelles cuivre banjo", "Pièce d'origine", "Rondelles au bon diamètre"]],
      safety: ["Ne roulez jamais avec un levier spongieux.", "Si le bocal se vide pendant la purge, de l'air entre : recommencez.", "Liquide corrosif et toxique : gants, lunettes, rinçage à l'eau."],
      video: "purge liquide frein moto", schema: "frein"
    },

    disques: {
      t: "Remplacement des disques de frein", diff: 3, time: "1 – 2 h",
      intro: "Un disque se remplace sous l'épaisseur minimale gravée (MIN TH) ou s'il est voilé. Posez toujours des plaquettes neuves avec des disques neufs.",
      tools: ["Béquille d'atelier avant/arrière", "Clés Torx/Allen pour les vis de disque", "Frein-filet (selon préconisation)", "Pied à coulisse ou micromètre", "Clé dynamométrique", "Nettoyant frein"],
      steps: [
        st("Mesurer", "Mesurez l'épaisseur du disque en plusieurs points et comparez à la valeur gravée MIN TH.", "disque"),
        st("Déposer les étriers", "Dévissez les étriers et suspendez-les (sans tirer sur les durites).", "corps"),
        st("Déposer la roue", "Desserrez l'axe et ses vis de pincement, retirez la roue en notant les entretoises.", null),
        st("Dévisser les vis du disque", "Roue posée sur des cales (disque en l'air), desserrez en croix. Les vis sont souvent freinées : utilisez un embout de qualité pour ne pas les abîmer.", "disque"),
        st("Nettoyer le moyeu", "Plan d'appui propre et sans rouille : un dépôt suffit à voiler le disque neuf.", null),
        st("Poser le disque neuf", "Respectez le sens de rotation (flèche). Vis neuves recommandées, frein-filet si prévu, serrage en croix au couple.", "disque"),
        st("Dégraisser", "Nettoyant frein sur les deux faces du disque neuf (huile de protection d'usine).", "disque"),
        st("Remonter et plaquettes neuves", "Remontez la roue, puis les étriers avec des plaquettes neuves. Pompez le levier jusqu'à pression ferme.", "plaquettes"),
        st("Roder", "Freinages progressifs sur ~200 km avant toute utilisation intensive.", "disque")
      ],
      specs: [["Vis de disque", "≈ 20–30 N·m, en croix", "torque"], ["Épaisseur mini", "gravée sur le disque (MIN TH)", "spec"], ["Voile maxi", "souvent ≈ 0,3 mm (voir manuel)", "spec"]],
      parts: [["Disques de frein", "Référence d'origine via le VIN", "Brembo, Galfer, EBC, TRW…"], ["Vis de disque", "Pièce d'origine", "Vis neuves recommandées"], ["Plaquettes", "Référence d'origine", "Voir fiche plaquettes"]],
      safety: ["Aucune trace de graisse sur le disque.", "Vis de disque au couple et freinées : une vis desserrée peut bloquer la roue.", "Pompez le levier AVANT de rouler."],
      video: "changer disque frein moto", schema: "etrier"
    },

    soupapes: {
      t: "Contrôle et réglage du jeu aux soupapes", diff: 4, time: "3 – 8 h",
      intro: "Le jeu se contrôle moteur FROID. Trop faible, la soupape ne se ferme plus et brûle ; trop grand, bruit et perte de rendement.",
      tools: ["Jeu de cales d'épaisseur", "Clés et douilles, Torx", "Clé dynamométrique petite plage (5–25 N·m)", "Micromètre (pastilles)", "Joint de couvre-culasse neuf", "Pâte d'étanchéité si prévue"],
      steps: [
        st("Accéder à la culasse", "Moteur froid (plusieurs heures). Déposez selle, réservoir, boîte à air, bobines et ce qui gêne selon le modèle.", null),
        st("Déposer le couvre-culasse", "Desserrez les vis en croix, retirez le couvre-culasse sans forcer sur le joint.", "couvre"),
        st("Amener au PMH compression", "Tournez le vilebrequin dans le sens normal jusqu'au repère de PMH, les deux cames du cylindre ne touchant pas leurs poussoirs (bossages opposés).", "aac"),
        st("Mesurer le jeu", "Glissez les cales entre la came et le poussoir (ou entre culbuteur et soupape) : la bonne cale passe avec un léger frottement. Notez chaque valeur.", "godet"),
        st("Faire tous les cylindres", "Répétez pour chaque cylindre en suivant l'ordre de rotation du manuel. Écrivez les mesures dans un tableau.", "aac"),
        st("Comparer aux valeurs du manuel", "Si toutes les valeurs sont dans la tolérance, passez au remontage. Sinon, réglez.", "godet"),
        st("Réglage par vis", "Desserrez le contre-écrou, tournez la vis jusqu'à la bonne cale, bloquez en tenant la vis, remesurez.", "godet"),
        st("Réglage par pastilles", "Déposez les arbres à cames en suivant scrupuleusement les repères de calage. Nouvelle pastille = épaisseur actuelle + (jeu mesuré − jeu visé). Mesurez les pastilles au micromètre.", "pastille"),
        st("Remonter les arbres à cames", "Huilez, alignez les repères, serrez les chapeaux progressivement dans l'ordre du manuel. Faites 2 tours à la main et vérifiez calage et jeux.", "aac"),
        st("Refermer", "Joint neuf, pâte aux angles si prévu, vis du couvre-culasse au couple en croix. Remontez le reste et démarrez en écoutant.", "couvre")
      ],
      specs: [["Jeu admission (ordre de grandeur)", "souvent ≈ 0,10–0,20 mm à froid", "spec"], ["Jeu échappement (ordre de grandeur)", "souvent ≈ 0,20–0,30 mm à froid", "spec"], ["Chapeaux d'arbres à cames", "≈ 10–12 N·m, ordre du manuel", "torque"], ["Vis de couvre-culasse", "≈ 8–12 N·m", "torque"]],
      parts: [["Joint de couvre-culasse", "Référence d'origine via le VIN", "Athena, Centauro…"], ["Pastilles de réglage", "Pièce d'origine (épaisseur gravée)", "Kits de pastilles au bon diamètre"]],
      safety: ["Un mauvais calage des arbres à cames peut détruire le moteur au premier tour : 2 tours à la main obligatoires.", "Ne faites pas tourner le moteur par l'écrou d'arbre à cames.", "Valeurs indicatives : utilisez exclusivement celles du manuel de votre moteur."],
      video: "reglage jeu soupapes moto", schema: "culasse"
    },

    embrayage: {
      t: "Remplacement des disques d'embrayage", diff: 3, time: "2 – 3 h",
      intro: "Embrayage à bain d'huile (le plus courant). Symptôme d'usure : le régime monte sans que la moto accélère.",
      tools: ["Clés et douilles", "Clé dynamométrique (5–25 N·m)", "Pied à coulisse, cales d'épaisseur, marbre ou vitre", "Bac de vidange", "Joint de carter neuf"],
      steps: [
        st("Vidanger ou incliner", "Selon le modèle, vidangez l'huile ou couchez légèrement la moto côté opposé pour ne pas perdre d'huile.", null),
        st("Déposer le couvercle d'embrayage", "Desserrez les vis en croix, décollez le couvercle sans faire levier sur le plan de joint. Notez la position des vis de longueurs différentes.", "couvercle"),
        st("Retirer les ressorts", "Desserrez les vis des ressorts en croix, petit à petit, pour ne pas voiler le plateau.", "vis"),
        st("Retirer le plateau de pression", "Puis sortez les disques un par un en les gardant dans l'ordre.", "plateau"),
        st("Contrôler", "Épaisseur des disques garnis, voile des disques lisses sur une surface plane, longueur libre des ressorts, crantage de la cloche (encoches = à-coups).", "garnis"),
        st("Préparer les disques neufs", "Faites tremper les disques garnis dans l'huile moteur neuve au moins 15–30 minutes.", "garnis"),
        st("Remonter dans l'ordre", "Alternez garnis et lisses comme d'origine (attention aux disques spécifiques en premier/dernier sur certains modèles).", "lisses"),
        st("Plateau et ressorts", "Plateau aligné sur ses repères, vis de ressorts en croix au couple.", "plateau"),
        st("Refermer", "Joint neuf, couvercle, vis au couple. Remettez l'huile au niveau.", "couvercle"),
        st("Régler la garde", "Réglez la garde du levier (câble) ou vérifiez la commande hydraulique. Essai : passage des vitesses, absence de patinage.", null)
      ],
      specs: [["Vis de ressorts d'embrayage", "≈ 8–12 N·m en croix", "torque"], ["Vis de couvercle", "≈ 10–12 N·m", "torque"], ["Garde au levier", "souvent ≈ 10–20 mm en bout de levier", "spec"]],
      parts: [["Kit disques garnis", "Référence d'origine via le VIN", "EBC, Newfren, Barnett…"], ["Disques lisses / ressorts", "Pièce d'origine", "Kits EBC/Barnett"], ["Joint de couvercle", "Pièce d'origine", "Athena, Centauro"]],
      safety: ["Utilisez une huile moto JASO MA/MA2, jamais une huile auto à additifs anti-friction.", "Ressorts serrés de travers = plateau voilé = embrayage qui broute."],
      video: "changer disques embrayage moto", schema: "embrayage"
    },

    distribution: {
      t: "Chaîne de distribution et tendeur", diff: 5, time: "3 – 10 h",
      intro: "Un bruit de ferraille au ralenti qui disparaît en accélérant peut venir d'un tendeur fatigué. Le remplacement de la chaîne elle-même impose souvent d'ouvrir le moteur.",
      tools: ["Clés, douilles, Torx", "Clé dynamométrique", "Outil de blocage / riveteuse de chaîne de distribution (selon modèle)", "Lampe, miroir", "Joint de couvre-culasse et de tendeur"],
      steps: [
        st("Diagnostiquer", "Écoutez le bruit moteur chaud au ralenti. Un tendeur automatique qui ne retient plus laisse battre la chaîne.", "tendeur"),
        st("Mettre au PMH", "Déposez le couvre-culasse et amenez le cylindre de référence au PMH compression, repères alignés.", "paac"),
        st("Déposer le tendeur", "Neutralisez ou détendez le tendeur selon le type (vis centrale, cliquet), puis déposez-le.", "tendeur"),
        st("Inspecter guides et patin", "Cherchez rainures profondes, morceaux manquants. Des débris de guide dans le carter sont graves.", "guide"),
        st("Remplacer la chaîne (si nécessaire)", "Selon le moteur : chaîne sans fin (ouverture moteur) ou chaîne rivetée avec outil spécial. Suivez le manuel à la lettre.", "chaine"),
        st("Reposer le tendeur neuf", "Rétracté et verrouillé, joint neuf, puis libérez-le pour qu'il mette la chaîne en tension.", "patin"),
        st("Vérifier le calage", "Repères des pignons d'arbres à cames et du vilebrequin alignés. Tournez 2 tours à la main et revérifiez.", "pvilo"),
        st("Refermer et démarrer", "Couvre-culasse, joints, couples. Premier démarrage en écoutant ; coupez immédiatement au moindre bruit anormal.", "paac")
      ],
      specs: [["Vis de tendeur", "≈ 8–12 N·m", "torque"], ["Vis de pignons d'AAC", "selon manuel (souvent frein-filet)", "torque"]],
      parts: [["Tendeur de distribution", "Référence d'origine via le VIN", "Tendeurs manuels adaptables (à surveiller)"], ["Chaîne de distribution", "Pièce d'origine", "Regina, DID (même type)"], ["Guides et patin", "Pièce d'origine", "—"]],
      safety: ["Une erreur de calage détruit soupapes et pistons.", "Ne démarrez jamais sans avoir fait 2 tours à la main.", "Opération experte : faites-vous accompagner si c'est votre première fois."],
      video: "tendeur chaine distribution moto", schema: "distribution"
    },

    refection4t: {
      t: "Réfection complète d'un moteur 4 temps", diff: 5, time: "15 – 40 h",
      intro: "Méthode générale. Chaque moteur a ses tolérances et ses outils spéciaux : le manuel d'atelier du modèle est indispensable. Prévoyez des sachets et des photos pour chaque étape.",
      tools: ["Outillage complet + clé dynamométrique 2 plages", "Micromètres, alésomètre, comparateur, Plastigage", "Compresseur de ressorts de soupapes", "Extracteur de volant, outil de blocage d'embrayage", "Pochette de joints moteur complète", "Graisse de montage, frein-filet"],
      steps: [
        st("Préparer et déposer le moteur", "Vidanges, débranchements, photos, étiquettes. Moteur posé sur un support stable.", null),
        st("Démonter méthodiquement", "Culasse, cylindre, piston, puis carters. Rangez chaque pièce dans l'ordre et à sa place (une soupape garde son siège).", "piston"),
        st("Culasse", "Contrôlez planéité, guides, sièges et queues de soupapes. Rodage ou rectification, joints de queues neufs.", null),
        st("Cylindre", "Mesurez alésage, ovalisation et conicité à plusieurs hauteurs. Honage, réalésage avec pistons cote réparation, ou réfection du revêtement (Nikasil).", null),
        st("Pistons et segments", "Jeu piston/cylindre, jeu à la coupe des segments (dans le cylindre), jeu dans les gorges. Segments neufs dans le bon sens (repère vers le haut).", "segments"),
        st("Bielles et vilebrequin", "Jeu radial au Plastigage, jeu latéral, faux-rond du vilebrequin. Coussinets choisis selon les classes de couleur du manuel.", "coussinets"),
        st("Boîte de vitesses", "Contrôlez crabots, fourchettes, tambour de sélection. Remplacez les pièces marquées.", null),
        st("Remontage propre", "Tout lavé, joints neufs, graisse de montage, couples et ordres de serrage du manuel, frein-filet où prévu.", "bielle"),
        st("Calage et réglages", "Distribution calée, jeux aux soupapes réglés, 2 tours à la main.", null),
        st("Premier démarrage et rodage", "Contrôlez la pression d'huile et l'absence de fuite. Rodage progressif ~1 000 km puis vidange.", "vilo")
      ],
      specs: [["Jeu à la coupe des segments", "selon manuel (ordre de grandeur 0,15–0,40 mm)", "spec"], ["Jeu radial bielle", "selon manuel, mesuré au Plastigage", "spec"], ["Couples culasse / bielles", "selon manuel, souvent en plusieurs passes et angle", "torque"]],
      parts: [["Pochette de joints moteur", "Référence d'origine via le VIN", "Athena, Centauro, Cometic"], ["Pistons + segments", "Pièce d'origine (cote)", "Wössner, Vertex, Athena"], ["Coussinets", "Pièce d'origine (classe couleur)", "—"]],
      safety: ["Les vis de bielle et de culasse sont souvent à usage unique : remplacez-les si le manuel l'indique.", "Nettoyage : solvants dans un lieu ventilé, loin de toute flamme.", "Moteur lourd : levage à deux ou avec un cric adapté."],
      video: "refection moteur moto 4 temps", schema: "moteur4t"
    },

    refection2t: {
      t: "Réfection haut moteur 2 temps (piston, segments)", diff: 4, time: "3 – 6 h",
      intro: "Opération courante en cross/enduro 2T. Les heures d'utilisation sont à suivre selon le constructeur.",
      tools: ["Clés et douilles, clé dynamométrique", "Pince à circlips fine, pointe", "Micromètre et alésomètre (ou cales)", "Chiffons propres", "Joints neufs (culasse, embase, échappement)"],
      steps: [
        st("Déposer les accessoires", "Échappement, carburateur, radiateur/durites selon modèle, valve d'échappement si présente.", null),
        st("Déposer la culasse", "Écrous en croix, petit à petit.", "culasse"),
        st("Déposer le cylindre", "Remontez-le droit, en retenant le piston. Bouchez immédiatement le carter avec un chiffon propre.", "cylindre"),
        st("Sortir le piston", "Retirez un circlip (chiffon en place !), poussez l'axe, sortez le piston et la cage à aiguilles.", "circlips"),
        st("Mesurer", "Alésage du cylindre (usure, ovalisation), diamètre du piston, jeu à la coupe du segment neuf dans le cylindre.", "cylindre"),
        st("Monter le piston neuf", "Cage à aiguilles neuve huilée, flèche du piston vers l'échappement, circlips NEUFS avec l'ouverture à l'opposé de l'encoche.", "piston"),
        st("Positionner les segments", "Les segments 2T ont un ergot : la coupe doit encadrer l'ergot de la gorge, sinon le segment casse.", "segments"),
        st("Remonter le cylindre", "Joint d'embase neuf de la bonne épaisseur, cylindre huilé, segments comprimés à la main.", "embase"),
        st("Culasse et couples", "Joint ou joints toriques neufs, écrous en croix au couple.", "jcul"),
        st("Rodage", "Quelques cycles chauffe/refroidissement puis rodage progressif selon le constructeur.", "piston")
      ],
      specs: [["Écrous de culasse", "≈ 10–30 N·m selon diamètre, en croix", "torque"], ["Jeu piston/cylindre", "selon manuel (souvent quelques centièmes de mm)", "spec"], ["Jeu à la coupe du segment", "selon manuel", "spec"]],
      parts: [["Kit piston (piston, segment, axe, circlips)", "Référence d'origine (cote)", "Vertex, Wössner, Athena, Wiseco"], ["Pochette joints haut moteur", "Pièce d'origine", "Athena, Centauro"], ["Cage à aiguilles", "Pièce d'origine", "—"]],
      safety: ["Un circlip tombé dans le carter impose l'ouverture moteur : chiffon toujours en place.", "Respectez le sens du piston (flèche vers l'échappement)."],
      video: "refection haut moteur 2 temps piston", schema: "moteur2t"
    },

    charge: {
      t: "Contrôle du circuit de charge (stator, régulateur)", diff: 2, time: "30 – 60 min",
      intro: "Batterie qui se vide en roulant, voyant batterie, ou tension anormale : contrôlez le circuit de charge avant de changer la batterie.",
      tools: ["Multimètre (V continu, V alternatif, Ω, test diode)", "Schéma électrique du modèle", "Brosse, nettoyant contact"],
      steps: [
        st("Partir d'une batterie chargée", "≥ 12,6 V au repos pour une batterie plomb/AGM. Sinon, chargez-la d'abord.", "batt"),
        st("Mesurer la tension de charge", "Moteur à environ 5 000 tr/min, phare allumé : en général 13,5 à 14,8 V. En dessous : défaut de charge ; au-dessus : régulateur défectueux.", "batt"),
        st("Inspecter les connecteurs", "Le connecteur stator/régulateur brûle souvent (plastique fondu, bornes noircies). Réparez-le avant tout.", "reg"),
        st("Tester le stator : résistance", "Connecteur débranché, entre chaque paire de fils jaunes : faible résistance, identique entre les 3 paires (valeur du manuel). Aucune continuité vers la masse.", "stator"),
        st("Tester le stator : tension alternative", "Moteur tournant, en V alternatif entre chaque paire : les 3 valeurs doivent être proches et augmenter avec le régime.", "stator"),
        st("Tester le régulateur", "Test diode selon le tableau du manuel, ou par élimination si le stator est bon. Un régulateur de type MOSFET chauffe moins.", "reg"),
        st("Remplacer et recontrôler", "Après remplacement, remesurez la tension de charge.", "batt")
      ],
      specs: [["Tension de charge", "≈ 13,5–14,8 V (selon manuel)", "spec"], ["Résistance stator", "faible (souvent < 1 Ω), équilibrée", "spec"]],
      parts: [["Régulateur / redresseur", "Référence d'origine via le VIN", "ElectroSport, Shindengen (MOSFET), Elparts"], ["Stator", "Pièce d'origine", "ElectroSport, Elparts"], ["Connecteur", "—", "Kit connecteur de rechange"]],
      safety: ["Débranchez la batterie avant d'intervenir sur les connecteurs.", "Moteur tournant : attention aux pièces en mouvement et à l'échappement chaud."],
      video: "test regulateur stator moto multimetre", schema: "charge"
    },

    bougies: {
      t: "Remplacement des bougies", diff: 2, time: "20 min – 2 h",
      intro: "Rapide sur un monocylindre, plus long sur un 4 cylindres (réservoir et boîte à air à déposer).",
      tools: ["Clé à bougie avec insert caoutchouc (souvent 16 ou 18 mm)", "Rallonge, cardan", "Soufflette ou pinceau", "Jauge d'écartement (si préconisé)", "Clé dynamométrique"],
      steps: [
        st("Moteur froid", "Ne démontez jamais une bougie sur une culasse chaude en aluminium : risque d'arracher le filetage.", null),
        st("Accéder aux bougies", "Déposez ce qui gêne (réservoir, boîte à air sur certains modèles).", null),
        st("Souffler autour des puits", "Retirez sable et gravillons avant de dévisser, sinon ils tombent dans le cylindre.", "bougie"),
        st("Retirer les antiparasites / bobines crayon", "Tirez droit en tenant le capuchon, jamais par le fil.", "anti"),
        st("Dévisser et lire la bougie", "Brun clair = normal ; noir sec = trop riche ; blanc = trop pauvre ou surchauffe ; huileux = consommation d'huile.", "bougie"),
        st("Préparer la bougie neuve", "Référence exacte (indice thermique). Ne réglez pas l'écartement d'une bougie iridium/platine sauf préconisation.", "bougie"),
        st("Visser à la main", "Engagez les premiers tours à la main (ou avec un bout de durite) pour éviter de foirer le filetage.", "bougie"),
        st("Serrer au couple", "Au couple, ou à l'angle indiqué par le fabricant de la bougie.", "bougie"),
        st("Remonter", "Antiparasites bien enfoncés (clic), puis le reste.", "bobine")
      ],
      specs: [["Serrage bougie", "≈ 11–17 N·m (10–12 mm), ou angle du fabricant", "torque"], ["Écartement", "selon manuel (souvent 0,7–0,9 mm)", "spec"]],
      parts: [["Bougies", "Référence d'origine (indice thermique)", "NGK, Denso, Bosch (équivalence exacte)"]],
      safety: ["Moteur froid uniquement.", "Une bougie de mauvais indice thermique peut détruire un piston."],
      video: "changer bougies moto", schema: "allumage"
    },

    carbu: {
      t: "Nettoyage et réglage des carburateurs", diff: 4, time: "2 – 5 h",
      intro: "Après un long stockage, l'essence se dégrade et bouche les gicleurs : ralenti instable, démarrage difficile, trous à l'accélération.",
      tools: ["Tournevis adaptés aux gicleurs (non abîmés)", "Nettoyant carburateur, soufflette", "Fil de nylon fin (jamais de métal dans un gicleur)", "Réglet pour hauteur de flotteur", "Joints de cuve neufs"],
      steps: [
        st("Noter les réglages", "Comptez les tours de la vis de richesse (vissez doucement jusqu'en butée en comptant), notez la position du clip d'aiguille.", "vis"),
        st("Vidanger les cuves", "Robinet fermé, ouvrez les vis de vidange des cuves dans un récipient.", "cuve"),
        st("Déposer les carburateurs", "Câbles de gaz et de starter, durites, colliers de pipes. Photos !", null),
        st("Ouvrir la cuve", "Retirez la cuve, puis l'axe et le flotteur avec le pointeau.", "flotteur"),
        st("Démonter les gicleurs", "Gicleur principal, puits d'aiguille, gicleur de ralenti, vis de richesse (ressort, rondelle, joint).", "gicleur_p"),
        st("Nettoyer", "Nettoyant carbu dans tous les conduits, soufflette ensuite. Les gicleurs doivent laisser passer la lumière. Le pointeau ne doit pas être marqué.", "gicleur_r"),
        st("Contrôler le boisseau", "Membrane sans trou, boisseau qui coulisse librement, aiguille droite.", "boisseau"),
        st("Régler le flotteur", "Mesurez la hauteur de flotteur selon le manuel et ajustez la languette.", "flotteur"),
        st("Remonter", "Joints neufs, vis de richesse au nombre de tours noté, clip à la même position.", "aiguille"),
        st("Synchroniser et régler le ralenti", "Sur un multicylindre, synchronisez (voir fiche). Réglez le ralenti moteur chaud.", null)
      ],
      specs: [["Hauteur de flotteur", "selon manuel (mm)", "spec"], ["Vis de richesse", "selon manuel (nombre de tours)", "spec"], ["Vis de cuve", "serrage léger (≈ 2–4 N·m)", "torque"]],
      parts: [["Kit de réfection carbu (joints, pointeau, gicleurs)", "Référence d'origine", "Tourmax, Keyster, Dynojet (gicleurs)"], ["Membrane de boisseau", "Pièce d'origine", "Adaptables"]],
      safety: ["Essence : travail en extérieur ou local ventilé, sans flamme ni étincelle, extincteur à portée.", "Ne passez jamais de fil métallique dans un gicleur : il s'agrandit et la carburation est faussée."],
      video: "nettoyage carburateur moto", schema: "carbu"
    },

    synchro: {
      t: "Synchronisation carburateurs / papillons", diff: 3, time: "45 min – 1 h 30",
      intro: "Sur un bi ou un quatre cylindres, des papillons mal synchronisés donnent un ralenti irrégulier, des vibrations et des à-coups.",
      tools: ["Dépressiomètre (vacuomètre) multiple", "Réservoir d'essence auxiliaire (si le réservoir gêne)", "Tournevis long", "Ventilateur"],
      steps: [
        st("Chauffer le moteur", "Moteur à température normale, ventilateur de refroidissement fonctionnel.", null),
        st("Brancher le dépressiomètre", "Retirez les bouchons des prises de dépression de chaque pipe et branchez le vacuomètre. Sur une injection, coupez parfois la régulation de ralenti selon le manuel.", "boisseau"),
        st("Stabiliser le ralenti", "Réglez le ralenti à la valeur du manuel.", "vis"),
        st("Égaliser", "Avec les vis de synchronisation, amenez chaque cylindre sur la même dépression que le cylindre de référence (non réglable).", "boisseau"),
        st("Vérifier", "Donnez quelques coups de gaz : les valeurs doivent revenir ensemble. Ajustez si besoin.", null),
        st("Finir", "Réglez à nouveau le ralenti, remettez les bouchons des prises (une prise ouverte = prise d'air).", null)
      ],
      specs: [["Écart maxi entre cylindres", "selon manuel (souvent quelques cmHg/kPa)", "spec"], ["Régime de ralenti", "selon manuel", "spec"]],
      parts: [["Bouchons de prises de dépression", "Pièce d'origine", "Capuchons caoutchouc au bon diamètre"]],
      safety: ["Gaz d'échappement toxiques : jamais dans un garage fermé.", "Ventilateur moteur : gardez mains et câbles à distance."],
      video: "synchronisation carburateurs moto depressiometre", schema: "carbu"
    },

    filtreair: {
      t: "Remplacement du filtre à air", diff: 1, time: "15 – 60 min",
      intro: "Un filtre encrassé fait perdre de la puissance et enrichit le mélange. En cross/enduro, il se nettoie très souvent.",
      tools: ["Tournevis / clés selon accès", "Filtre neuf, ou nettoyant + huile pour filtre (mousse/coton)", "Chiffon, aspirateur"],
      steps: [
        st("Accéder à la boîte à air", "Selon le modèle : sous la selle, sous le réservoir ou sur le côté.", "couvercle"),
        st("Retirer le filtre", "Notez son sens de montage.", "filtre"),
        st("Inspecter", "Papier : à remplacer, ne se lave pas. Mousse ou coton : nettoyage puis huilage avec le produit dédié.", "filtre"),
        st("Nettoyer la boîte à air", "Aspirez les poussières, sans en faire tomber dans les cornets d'admission. Couvrez les cornets d'un chiffon.", "cornets"),
        st("Poser le filtre", "Joint parfaitement en place sur tout le pourtour : la moindre fuite laisse entrer la poussière dans le moteur.", "joint"),
        st("Refermer", "Couvercle et vis, sans pincer le joint.", "couvercle")
      ],
      specs: [["Intervalle", "contrôle ≈ 12 000 km / 2 ans (bien plus souvent en tout-terrain)", "spec"]],
      parts: [["Filtre à air", "Référence d'origine via le VIN", "Hiflofiltro, K&N, BMC, Twin Air (TT)"], ["Huile pour filtre (mousse)", "—", "Motul, Twin Air, Ipone"]],
      safety: ["Ne démarrez jamais sans filtre : la poussière use cylindres et segments en quelques kilomètres."],
      video: "changer filtre a air moto", schema: "airbox"
    },

    spi: {
      t: "Joints spi et huile de fourche", diff: 4, time: "2 – 4 h",
      intro: "Un film d'huile sur le tube plongeur signale un joint spi fuyant. L'huile peut couler sur le frein avant : à réparer rapidement.",
      tools: ["Béquille de levage avant / cric sous moteur", "Clés, douilles", "Chasse-joint ou tube adapté", "Éprouvette graduée, jauge de niveau d'huile", "Huile de fourche à la bonne viscosité", "Sac plastique fin ou ruban (protéger les lèvres du joint)"],
      steps: [
        st("Lever l'avant", "Moto stable, roue avant décollée.", null),
        st("Débloquer les bouchons", "Avant de déposer les tubes, desserrez légèrement les bouchons de fourche, tubes encore serrés dans le té.", "bouchon"),
        st("Déposer étriers, roue, garde-boue", "Suspendez les étriers sans tirer sur les durites.", null),
        st("Déposer les tubes", "Desserrez les vis de pincement des tés et sortez les tubes.", "tube"),
        st("Vidanger", "Bouchon retiré (attention au ressort en tension), videz l'huile en pompant plusieurs fois.", "ressort"),
        st("Retirer cache-poussière et circlip", "À l'aide d'un petit tournevis, sans rayer le tube.", "circlip"),
        st("Séparer tube et fourreau", "Par coups secs en « marteau à inertie » : le joint et la bague sortent. Contrôlez les bagues (revêtement usé = à changer).", "bagues"),
        st("Monter le joint neuf", "Protégez les lèvres avec un sac fin sur le bout du tube, huilez, enfoncez le joint droit avec le chasse-joint jusqu'au logement du circlip.", "spi"),
        st("Remplir", "Volume ou niveau (vide d'air en mm, tube comprimé, ressort retiré) selon le manuel, identique dans les deux tubes. Pompez pour purger.", "fourreau"),
        st("Remonter", "Tubes à la même hauteur, vis de tés au couple dans l'ordre, roue, étriers, pompez le levier de frein.", "tube")
      ],
      specs: [["Viscosité d'huile", "selon manuel (souvent SAE 5W à 15W)", "spec"], ["Niveau d'huile", "vide d'air en mm, selon manuel", "spec"], ["Vis de tés de fourche", "≈ 20–25 N·m (selon manuel)", "torque"]],
      parts: [["Joints spi + cache-poussières", "Référence d'origine via le VIN", "SKF, Athena, All Balls, Ariete"], ["Bagues de friction", "Pièce d'origine", "All Balls"], ["Huile de fourche", "—", "Motul, Ipone, Bitubo"]],
      safety: ["Les deux tubes doivent avoir exactement la même quantité d'huile.", "Dégraissez disques et plaquettes si de l'huile y a coulé (plaquettes souvent à changer).", "Ressort en tension sous le bouchon : maintenez-le en dévissant."],
      video: "changer joints spi fourche moto", schema: "fourche"
    },

    amorto: {
      t: "Réglages de l'amortisseur (précharge, détente, compression)", diff: 2, time: "30 – 60 min",
      intro: "Un amortisseur réglé à votre poids améliore stabilité, confort et freinage. Commencez par l'enfoncement (sag).",
      tools: ["Mètre ruban", "Clé à ergot ou outil de précharge", "Tournevis plat pour les molettes", "Un assistant", "Carnet pour noter"],
      steps: [
        st("Noter la base", "Notez les réglages actuels : vissez chaque molette doucement jusqu'en butée en comptant les clics, puis revenez.", "molette"),
        st("Mesurer moto suspendue", "Roue arrière décollée : mesurez la distance entre l'axe de roue et un repère fixe au-dessus (R1).", null),
        st("Mesurer avec le pilote", "Pilote équipé, en position, pieds sur les repose-pieds, assistant qui stabilise : nouvelle mesure (R2). Enfoncement = R1 − R2.", null),
        st("Régler la précharge", "Visser la bague = moins d'enfoncement. Visez en général 25–35 % de la course (selon usage et constructeur).", "bague"),
        st("Régler la détente", "La moto doit revenir sans rebondir. Trop de détente : la roue « pompe » sur les bosses successives.", "molette"),
        st("Régler la compression", "Plus fermée = plus ferme sur les chocs. Réglez par 2 clics et essayez.", "reservoir"),
        st("Essayer et noter", "Un réglage à la fois, essai sur un parcours connu, notez tout.", null)
      ],
      specs: [["Enfoncement avec pilote", "souvent 25–35 % de la course", "spec"], ["Pas de réglage", "1–2 clics à la fois", "spec"]],
      parts: [["Outil de précharge", "Trousse d'origine", "Clé à ergot universelle"]],
      safety: ["Ne forcez jamais une molette en butée : elle casse.", "Changez un seul réglage à la fois et essayez prudemment."],
      video: "reglage sag amortisseur moto", schema: "amorto"
    },

    roulroue: {
      t: "Remplacement des roulements de roue", diff: 3, time: "1 – 2 h",
      intro: "Roue décollée : un jeu latéral, un point dur ou un grondement qui suit la vitesse signale des roulements usés.",
      tools: ["Chasse-roulement ou tige + douilles", "Extracteur à expansion (si nécessaire)", "Décapeur thermique (pas de chalumeau)", "Marteau, maillet", "Graisse"],
      steps: [
        st("Déposer la roue", "Notez l'ordre et le côté des entretoises.", "axe"),
        st("Retirer joints et entretoises", "Faites levier doucement sur les joints spi de roue.", "joint"),
        st("Chasser le premier roulement", "Par le côté opposé, déplacez l'entretoise interne et frappez sur la bague intérieure en tournant autour.", "roul1"),
        st("Chauffer légèrement le moyeu", "Un moyeu aluminium dilaté libère mieux le roulement (décapeur, pas de flamme).", "moyeu"),
        st("Nettoyer le logement", "Propre, sans bavure.", "moyeu"),
        st("Poser le premier roulement neuf", "Frappez UNIQUEMENT sur la bague extérieure avec une douille du bon diamètre, bien droit, jusqu'en butée.", "roul1"),
        st("Entretoise et second roulement", "Remettez l'entretoise interne, puis posez le second roulement jusqu'au contact de l'entretoise.", "roul2"),
        st("Joints neufs et contrôle", "Joints graissés. Les roulements doivent tourner librement, sans jeu.", "joint"),
        st("Remonter la roue", "Entretoises au bon côté, axe au couple, contrôle du frein.", "entretoise")
      ],
      specs: [["Axe de roue", "selon manuel (avant ≈ 40–100 N·m, arrière ≈ 65–130 N·m)", "torque"]],
      parts: [["Kit roulements + joints de roue", "Référence d'origine via le VIN", "SKF, All Balls, Pivot Works"]],
      safety: ["Ne frappez jamais sur la bague intérieure du roulement neuf : il serait marqué.", "Un roulement mal enfoncé ou une entretoise oubliée = roue qui se bloque."],
      video: "changer roulement roue moto", schema: "roue"
    },

    direction: {
      t: "Roulements de direction", diff: 4, time: "3 – 5 h",
      intro: "Point dur au centre du guidon (« crantage ») ou jeu en tirant la fourche d'avant en arrière : les roulements de direction sont à remplacer.",
      tools: ["Béquille de levage avant / cric sous moteur", "Clé à ergot pour écrou de direction", "Chasse-cuvette, extracteur", "Clé dynamométrique", "Graisse marine ou haute pression"],
      steps: [
        st("Contrôler le jeu", "Roue avant décollée : le guidon doit tomber seul de chaque côté sans point dur ; pas de jeu en tirant le bas des fourreaux.", "roulh"),
        st("Déposer l'avant", "Roue, étriers, garde-boue, puis guidon (sans retourner le maître-cylindre).", null),
        st("Déposer le té supérieur", "Écrou de colonne, puis té supérieur après avoir desserré les tubes.", "tesup"),
        st("Déposer les tubes et la colonne", "Desserrez l'écrou à ergot, sortez le té inférieur avec sa colonne.", "teinf"),
        st("Extraire les cuvettes", "Chassez les cuvettes du cadre ; extrayez la bague du roulement inférieur sur la colonne.", "cuv"),
        st("Poser les roulements neufs", "Roulements coniques recommandés. Cuvettes enfoncées bien droit, roulements bien graissés.", "roulb"),
        st("Régler la précharge", "Serrez l'écrou à ergot pour asseoir les roulements, tournez la direction de butée à butée, desserrez puis resserrez à la valeur du manuel.", "ecrou"),
        st("Remonter et vérifier", "Tés, tubes, guidon, freins au couple. Le guidon doit tourner librement sans aucun jeu.", "tesup")
      ],
      specs: [["Écrou de direction (précharge)", "selon manuel (souvent faible après assise)", "torque"], ["Écrou de colonne (té supérieur)", "≈ 60–110 N·m (selon manuel)", "torque"]],
      parts: [["Kit roulements de direction", "Référence d'origine via le VIN", "All Balls, SKF, Tourmax (coniques)"]],
      safety: ["Une direction trop serrée rend la moto instable ; trop lâche, elle guidonne : réglez précisément.", "Vérifiez que les durites et câbles ne sont pas tendus en braquage complet."],
      video: "roulement direction moto", schema: "direction"
    },

    liquide: {
      t: "Remplacement du liquide de refroidissement", diff: 2, time: "45 min – 1 h 30",
      intro: "Le liquide perd ses propriétés anticorrosion avec le temps : remplacement tous les 2 à 4 ans selon le constructeur.",
      tools: ["Bac de vidange", "Clés, entonnoir", "Liquide prêt à l'emploi du type préconisé", "Eau déminéralisée (rinçage)", "Rondelle neuve pour la vis de vidange"],
      steps: [
        st("Moteur FROID", "N'ouvrez jamais un bouchon de radiateur moteur chaud : projection de liquide bouillant.", "bouchon"),
        st("Ouvrir le bouchon", "Ouvrez le bouchon de radiateur (ou de remplissage).", "bouchon"),
        st("Vidanger", "Retirez la vis de vidange (souvent sur la pompe à eau) et laissez couler. Videz aussi le vase d'expansion.", "pompe"),
        st("Rincer (option)", "À l'eau déminéralisée si le liquide était sale.", "radiateur"),
        st("Refermer la vidange", "Rondelle neuve, au couple.", "pompe"),
        st("Remplir lentement", "Liquide préconisé (sans silicates pour les moteurs aluminium), lentement pour laisser l'air sortir. Utilisez les vis de purge si présentes.", "radiateur"),
        st("Purger l'air", "Moto droite, secouez légèrement, pressez les durites. Faites tourner le moteur jusqu'au déclenchement du ventilateur, complétez si nécessaire (moteur arrêté et refroidi).", "ventilo"),
        st("Niveau du vase", "Entre MIN et MAX, moteur froid. Recontrôlez après le premier roulage.", "vase")
      ],
      specs: [["Capacité", "selon modèle (souvent 1,5–3 L)", "spec"], ["Type", "liquide moto prêt à l'emploi, sans silicates (selon manuel)", "spec"], ["Vis de vidange", "≈ 8–13 N·m", "torque"]],
      parts: [["Liquide de refroidissement", "Liquide constructeur", "Motul Motocool, Ipone, Castrol"], ["Rondelle de vis de vidange", "Pièce d'origine", "—"]],
      safety: ["Liquide toxique au goût sucré, attirant pour les animaux et les enfants : récupérez tout, déchetterie.", "Jamais d'ouverture à chaud."],
      video: "vidange liquide refroidissement moto", schema: "refroidissement"
    },

    thermostat: {
      t: "Thermostat et pompe à eau", diff: 3, time: "1 – 3 h",
      intro: "Surchauffe, ventilateur qui tourne sans cesse, ou moteur qui ne chauffe pas : le thermostat est suspect. Fuite par le trou témoin sous la pompe : joint mécanique de pompe usé.",
      tools: ["Clés, douilles", "Casserole, thermomètre (test du thermostat)", "Joints neufs", "Liquide de refroidissement neuf"],
      steps: [
        st("Vidanger le circuit", "Moteur froid : voir la fiche liquide de refroidissement.", "pompe"),
        st("Déposer le boîtier de thermostat", "Suivez la durite supérieure du radiateur jusqu'au boîtier.", "thermostat"),
        st("Tester le thermostat", "Dans l'eau chauffée avec un thermomètre : il doit s'ouvrir vers la température gravée (souvent 70–85 °C) et se refermer en refroidissant.", "thermostat"),
        st("Remplacer si nécessaire", "Thermostat neuf dans le bon sens, joint torique neuf.", "thermostat"),
        st("Contrôler la pompe", "Trou témoin sec, pas de jeu sur l'axe de turbine. Sinon, kit de réfection ou pompe complète.", "pompe"),
        st("Contrôler sonde et ventilateur", "La sonde de température commande le ventilateur et le voyant : testez-la selon le manuel.", "sonde"),
        st("Remonter et remplir", "Joints neufs, colliers, puis remplissage et purge de l'air.", "durites")
      ],
      specs: [["Ouverture du thermostat", "température gravée (souvent ≈ 70–85 °C)", "spec"], ["Vis de boîtier", "≈ 8–12 N·m", "torque"]],
      parts: [["Thermostat + joint", "Référence d'origine via le VIN", "Adaptables selon modèle"], ["Kit pompe à eau", "Pièce d'origine", "Athena, Tourmax"]],
      safety: ["Moteur froid uniquement.", "Une surchauffe prolongée peut griller le joint de culasse : arrêtez-vous au voyant."],
      video: "thermostat pompe a eau moto", schema: "refroidissement"
    },

    usb: {
      t: "Installer une prise USB", diff: 2, time: "45 min – 1 h 30",
      intro: "Pour charger un téléphone ou un GPS. Alimentez-la après contact pour ne pas vider la batterie à l'arrêt.",
      tools: ["Prise USB étanche moto (avec capuchon)", "Porte-fusible + fusible (souvent 5 A)", "Relais ou prise « après contact »", "Pince à dénuder/sertir, gaine thermo", "Colliers, multimètre"],
      steps: [
        st("Choisir l'emplacement", "Guidon ou tableau de bord, hors des projections, câble loin de l'échappement.", "usb"),
        st("Choisir l'alimentation", "Idéal : sortie accessoire d'origine ou relais commandé par un + après contact. Évitez de piquer sur un faisceau multiplexé (CAN-bus) : utilisez l'adaptateur prévu par la marque.", "apc"),
        st("Mettre un fusible près de la batterie", "Le fusible protège le câble : il doit être au plus près de la batterie.", "fusible"),
        st("Câbler le relais", "Bobine du relais sur le + après contact et la masse ; puissance : batterie (via fusible) → prise USB.", "relais"),
        st("Raccordements propres", "Cosses serties + gaine thermorétractable. Pas de domino ni de ruban adhésif.", "masse"),
        st("Faire passer le câble", "Tournez le guidon de butée à butée : le câble ne doit jamais être tendu ou pincé.", "usb"),
        st("Tester", "Contact coupé : prise éteinte. Contact mis : charge OK. Vérifiez qu'il n'y a pas de consommation à l'arrêt.", "batt")
      ],
      specs: [["Fusible", "dimensionné pour le câble/la prise (souvent 5 A)", "spec"], ["Section de câble", "souvent ≥ 0,75 mm²", "spec"]],
      parts: [["Prise USB moto étanche", "Accessoire constructeur", "SW-Motech, Optimate, Shapeheart…"], ["Relais 12 V + porte-fusible", "—", "Kits relais moto"]],
      safety: ["Toujours un fusible côté batterie : un court-circuit sans fusible peut provoquer un incendie.", "Débranchez la batterie pendant le câblage (– en premier)."],
      video: "installer prise usb moto", schema: "accessoire"
    },

    poignees: {
      t: "Installer des poignées chauffantes", diff: 3, time: "1 – 2 h + séchage colle",
      intro: "Le côté accélérateur est le point critique : la poignée doit revenir seule fermée dans toutes les positions du guidon.",
      tools: ["Kit poignées chauffantes", "Soufflette, alcool / dégraissant", "Colle fournie (cyanoacrylate ou époxy selon kit)", "Pince à sertir, gaine thermo, colliers", "Relais (si non intégré)"],
      steps: [
        st("Vérifier la réserve électrique", "Les poignées consomment environ 30–50 W : l'alternateur doit pouvoir le fournir.", "batt"),
        st("Retirer les anciennes poignées", "Soufflette sous la poignée ou découpe au cutter (sans entailler le tube d'accélérateur).", "usb"),
        st("Préparer les tubes", "Dégraissez le guidon et le tube d'accélérateur. Ébavurez.", null),
        st("Coller les poignées", "Respectez le sens des fils et le temps de séchage indiqué (souvent 24 h avant de rouler).", "usb"),
        st("Vérifier l'accélérateur", "La poignée de gaz ne doit pas frotter contre le commodo et doit revenir seule en butée fermée.", null),
        st("Câbler", "Commande sur le + après contact (ou relais), fusible côté batterie, masse franche.", "relais"),
        st("Passer les fils", "Guidon tourné à fond des deux côtés : aucun fil tendu ou pincé.", "fusible"),
        st("Tester", "Toutes les positions de chauffe, puis consommation nulle contact coupé.", "apc")
      ],
      specs: [["Consommation", "≈ 30–50 W (selon kit)", "spec"], ["Fusible", "selon notice du kit", "spec"]],
      parts: [["Kit poignées chauffantes", "Accessoire constructeur", "Oxford, Koso, Daytona…"]],
      safety: ["Un accélérateur qui ne revient pas fermé peut provoquer un accident : vérifiez-le avant chaque essai.", "Respectez le temps de séchage de la colle."],
      video: "installer poignees chauffantes moto", schema: "accessoire"
    },

    bagagerie: {
      t: "Monter des supports de bagagerie / top-case", diff: 2, time: "1 – 2 h",
      intro: "Utilisez un kit spécifique à votre modèle et respectez les charges maximales.",
      tools: ["Clés Allen, Torx, douilles", "Clé dynamométrique", "Frein-filet moyen", "Notice du kit"],
      steps: [
        st("Vérifier le kit", "Le kit doit correspondre au modèle ET à l'année. Comptez la visserie.", "visb"),
        st("Déposer les pièces d'origine", "Poignée passager ou porte-paquet selon la notice.", null),
        st("Monter les supports", "Serrage d'approche d'abord, sans bloquer, pour pouvoir ajuster.", "supports"),
        st("Monter la platine", "Alignez, puis serrez tout au couple de la notice, frein-filet si indiqué.", "platine"),
        st("Contrôler les dégagements", "Distance à l'échappement (chaleur), aux clignotants, à la roue en compression maximale.", "sacoches"),
        st("Fixer le top-case", "Verrouillage dans la platine, essai de basculement.", "topcase"),
        st("Adapter la moto à la charge", "Pression des pneus et précharge d'amortisseur selon le manuel en charge.", null),
        st("Recontrôler", "Resserrez la visserie après les 100 premiers km.", "visb")
      ],
      specs: [["Charge maxi du top-case", "inscrite sur la platine/le top-case (souvent 3–10 kg)", "spec"], ["Vitesse maxi avec bagages", "selon la notice du fabricant", "spec"]],
      parts: [["Kit support + platine spécifique", "Accessoire constructeur", "Givi, SHAD, Hepco & Becker, SW-Motech"]],
      safety: ["Ne dépassez jamais la charge maximale : la tenue de route est dégradée.", "Bagages lourds au plus près du centre de la moto, le top-case pour le léger."],
      video: "montage support top case moto", schema: "bagagerie"
    }
  });

  CATALOG.forEach((c) => { c.ok = !!FICHES[c.id]; });
})();
