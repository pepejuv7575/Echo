/* MotoMeca Pro – données embarquées du prototype.
 * IMPORTANT : les valeurs techniques ci-dessous sont des valeurs GÉNÉRIQUES / INDICATIVES
 * destinées à la démonstration. La version de production les remplacera par les données
 * constructeur sous licence, modèle par modèle (voir docs/ARCHITECTURE.md §5).
 */

// tr : transmission finale (chaine | courroie | cardan | variateur) ; mot : 4T | 2T | elec ; ref : air | eau
const TYPES = {
  routiere: "Routière", sportive: "Sportive", trail: "Trail", custom: "Custom",
  cross: "Cross / Enduro", scooter: "Scooter", "50cc": "50 cc", electrique: "Électrique", ancienne: "Ancienne"
};

const BRANDS = {
  "Honda": [
    { m: "CB500F", t: "routiere", cc: 471, y: [2013, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "CB650R", t: "routiere", cc: 649, y: [2019, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "NC750X", t: "routiere", cc: 745, y: [2014, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "CBR600RR", t: "sportive", cc: 599, y: [2003, 2024], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "CRF1100L Africa Twin", t: "trail", cc: 1084, y: [2020, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "PCX 125", t: "scooter", cc: 125, y: [2010, 2026], tr: "variateur", mot: "4T", ref: "eau" },
    { m: "CB750 Four", t: "ancienne", cc: 736, y: [1969, 1978], tr: "chaine", mot: "4T", ref: "air" }
  ],
  "Yamaha": [
    { m: "MT-07", t: "routiere", cc: 689, y: [2014, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "MT-09", t: "routiere", cc: 890, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Ténéré 700", t: "trail", cc: 689, y: [2019, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "YZF-R1", t: "sportive", cc: 998, y: [2015, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "TMAX 560", t: "scooter", cc: 562, y: [2020, 2026], tr: "courroie", mot: "4T", ref: "eau" },
    { m: "RD350", t: "ancienne", cc: 347, y: [1973, 1975], tr: "chaine", mot: "2T", ref: "air" }
  ],
  "Kawasaki": [
    { m: "Z650", t: "routiere", cc: 649, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Z900", t: "routiere", cc: 948, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Versys 650", t: "trail", cc: 649, y: [2007, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Ninja ZX-10R", t: "sportive", cc: 998, y: [2011, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "KX250", t: "cross", cc: 249, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Suzuki": [
    { m: "SV650", t: "routiere", cc: 645, y: [2016, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "V-Strom 650", t: "trail", cc: 645, y: [2004, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "GSX-S750", t: "routiere", cc: 749, y: [2017, 2021], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Hayabusa", t: "sportive", cc: 1340, y: [2008, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Burgman 400", t: "scooter", cc: 400, y: [2006, 2026], tr: "variateur", mot: "4T", ref: "eau" }
  ],
  "BMW": [
    { m: "R 1250 GS", t: "trail", cc: 1254, y: [2019, 2023], tr: "cardan", mot: "4T", ref: "eau" },
    { m: "F 900 R", t: "routiere", cc: 895, y: [2020, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "S 1000 RR", t: "sportive", cc: 999, y: [2009, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "G 310 R", t: "routiere", cc: 313, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "R nineT", t: "routiere", cc: 1170, y: [2014, 2024], tr: "cardan", mot: "4T", ref: "air" },
    { m: "R 80 G/S", t: "ancienne", cc: 798, y: [1980, 1987], tr: "cardan", mot: "4T", ref: "air" }
  ],
  "Ducati": [
    { m: "Monster 937", t: "routiere", cc: 937, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Scrambler Icon", t: "routiere", cc: 803, y: [2015, 2026], tr: "chaine", mot: "4T", ref: "air" },
    { m: "Panigale V4", t: "sportive", cc: 1103, y: [2018, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Multistrada V4", t: "trail", cc: 1158, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "KTM": [
    { m: "390 Duke", t: "routiere", cc: 373, y: [2013, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "790 Duke", t: "routiere", cc: 799, y: [2018, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "890 Adventure", t: "trail", cc: 889, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "1290 Super Duke R", t: "routiere", cc: 1301, y: [2014, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "300 EXC", t: "cross", cc: 293, y: [2004, 2026], tr: "chaine", mot: "2T", ref: "eau" }
  ],
  "Triumph": [
    { m: "Street Triple 765", t: "routiere", cc: 765, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Tiger 900", t: "trail", cc: 888, y: [2020, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Bonneville T120", t: "routiere", cc: 1200, y: [2016, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Harley-Davidson": [
    { m: "Sportster S", t: "custom", cc: 1252, y: [2021, 2026], tr: "courroie", mot: "4T", ref: "eau" },
    { m: "Street Bob 114", t: "custom", cc: 1868, y: [2021, 2026], tr: "courroie", mot: "4T", ref: "air" },
    { m: "Pan America 1250", t: "trail", cc: 1252, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Aprilia": [
    { m: "RS 660", t: "sportive", cc: 659, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Tuono V4", t: "routiere", cc: 1077, y: [2015, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "SR GT 125", t: "scooter", cc: 125, y: [2022, 2026], tr: "variateur", mot: "4T", ref: "eau" }
  ],
  "Moto Guzzi": [
    { m: "V7 Stone", t: "routiere", cc: 853, y: [2021, 2026], tr: "cardan", mot: "4T", ref: "air" },
    { m: "V85 TT", t: "trail", cc: 853, y: [2019, 2026], tr: "cardan", mot: "4T", ref: "air" }
  ],
  "MV Agusta": [
    { m: "Brutale 800", t: "routiere", cc: 798, y: [2013, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Husqvarna": [
    { m: "Svartpilen 401", t: "routiere", cc: 373, y: [2018, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "FE 350", t: "cross", cc: 350, y: [2014, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Royal Enfield": [
    { m: "Classic 350", t: "routiere", cc: 349, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "air" },
    { m: "Interceptor 650", t: "routiere", cc: 648, y: [2018, 2026], tr: "chaine", mot: "4T", ref: "air" },
    { m: "Himalayan 450", t: "trail", cc: 452, y: [2024, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Benelli": [
    { m: "TRK 502", t: "trail", cc: 500, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "Leoncino 500", t: "routiere", cc: 500, y: [2017, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "CFMoto": [
    { m: "700CL-X", t: "routiere", cc: 693, y: [2021, 2026], tr: "chaine", mot: "4T", ref: "eau" },
    { m: "800MT", t: "trail", cc: 799, y: [2022, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Indian": [
    { m: "Scout", t: "custom", cc: 1133, y: [2015, 2024], tr: "courroie", mot: "4T", ref: "eau" },
    { m: "FTR 1200", t: "routiere", cc: 1203, y: [2019, 2026], tr: "chaine", mot: "4T", ref: "eau" }
  ],
  "Peugeot": [
    { m: "Django 125", t: "scooter", cc: 125, y: [2014, 2026], tr: "variateur", mot: "4T", ref: "air" },
    { m: "Kisbee 50", t: "50cc", cc: 49, y: [2010, 2026], tr: "variateur", mot: "4T", ref: "air" }
  ],
  "Piaggio / Vespa": [
    { m: "Vespa GTS 300", t: "scooter", cc: 278, y: [2008, 2026], tr: "variateur", mot: "4T", ref: "eau" },
    { m: "Vespa Primavera 50", t: "50cc", cc: 49, y: [2014, 2026], tr: "variateur", mot: "4T", ref: "air" }
  ],
  "Kymco": [
    { m: "Agility 125", t: "scooter", cc: 125, y: [2008, 2026], tr: "variateur", mot: "4T", ref: "air" },
    { m: "AK 550", t: "scooter", cc: 550, y: [2017, 2026], tr: "courroie", mot: "4T", ref: "eau" }
  ],
  "SYM": [
    { m: "Jet 14 125", t: "scooter", cc: 125, y: [2018, 2026], tr: "variateur", mot: "4T", ref: "air" },
    { m: "Maxsym TL 508", t: "scooter", cc: 508, y: [2020, 2026], tr: "courroie", mot: "4T", ref: "eau" }
  ],
  "Zero": [
    { m: "SR/F", t: "electrique", cc: 0, y: [2019, 2026], tr: "courroie", mot: "elec", ref: "air" },
    { m: "DSR/X", t: "electrique", cc: 0, y: [2022, 2026], tr: "courroie", mot: "elec", ref: "air" }
  ],
  "Energica": [
    { m: "Ego+", t: "electrique", cc: 0, y: [2020, 2024], tr: "chaine", mot: "elec", ref: "eau" },
    { m: "Experia", t: "electrique", cc: 0, y: [2022, 2024], tr: "chaine", mot: "elec", ref: "eau" }
  ]
};

// Préfixes VIN (WMI, 3 premiers caractères) – liste partielle pour le prototype
const WMI = {
  "JH2": "Honda", "JYA": "Yamaha", "JKA": "Kawasaki", "JKB": "Kawasaki", "JS1": "Suzuki",
  "WB1": "BMW", "WB3": "BMW", "ZDM": "Ducati", "VBK": "KTM", "SMT": "Triumph",
  "1HD": "Harley-Davidson", "5HD": "Harley-Davidson", "ZD4": "Aprilia", "ZGU": "Moto Guzzi",
  "ZCG": "MV Agusta", "56K": "Indian", "ME3": "Royal Enfield", "VGA": "Peugeot", "ZAP": "Piaggio / Vespa",
  "RFB": "Kymco", "RFG": "SYM", "538": "Zero"
};
// Code année (10e caractère du VIN), cycle de 30 ans
const VIN_YEAR = "ABCDEFGHJKLMNPRSTVWXY123456789";

/* ---------- DIAGNOSTIC : arbre de décision ----------
 * Nœud question : { q, o:[ [texte, idSuivant], ... ] }
 * Nœud résultat : { r:[ {c, p, d, e, v, f} ] }  c=cause p=fréquence % d=difficulté 1-5 e=coût € v=vérif f=fiche liée
 */
const SYMPTOMS = [
  ["start", "🔑", "Ne démarre pas"],
  ["power", "📉", "Perte de puissance / ratés"],
  ["smoke", "💨", "Fumée à l'échappement"],
  ["noise", "🔊", "Bruit anormal"],
  ["vib", "〰️", "Vibrations"],
  ["leak", "💧", "Fuite"],
  ["light", "⚠️", "Voyant allumé"],
  ["brake", "🛑", "Problème de freinage"]
];

const TREE = {
  start: { q: "Quand vous appuyez sur le démarreur…", o: [
    ["Rien ne se passe, ou seulement un « clic »", "start_none"],
    ["Le démarreur tourne lentement", "start_slow"],
    ["Le démarreur tourne normalement mais le moteur ne part pas", "start_crank"]
  ]},
  start_none: { q: "Le tableau de bord s'allume-t-il normalement au contact ?", o: [
    ["Non, ou très faiblement", "r_start_dead"],
    ["Oui, normalement", "r_start_switch"]
  ]},
  r_start_dead: { r: [
    { c: "Batterie déchargée ou en fin de vie", p: 45, d: 1, e: "0–150 €", v: "Tension au repos : ≥ 12,6 V = chargée, < 12,2 V = à recharger. Essayer un chargeur ou des câbles.", f: "batterie" },
    { c: "Cosses de batterie oxydées ou desserrées", p: 20, d: 1, e: "0 €", v: "Nettoyer à la brosse, resserrer, graisse diélectrique." },
    { c: "Fusible principal grillé", p: 15, d: 1, e: "< 5 €", v: "Souvent près du relais de démarreur. Chercher la cause si un fusible neuf saute aussi." },
    { c: "Câble de masse / faisceau coupé", p: 10, d: 2, e: "0–40 €", v: "Contrôle de continuité au multimètre." },
    { c: "Antivol/contacteur à clé défectueux", p: 10, d: 3, e: "60–250 €", v: "Tension en sortie du contacteur en position ON." }
  ]},
  r_start_switch: { r: [
    { c: "Coupe-circuit (bouton rouge) sur OFF", p: 22, d: 1, e: "0 €", v: "Le plus fréquent et le plus vite vérifié !" },
    { c: "Contacteur de sécurité : béquille latérale, point mort ou embrayage", p: 25, d: 1, e: "0–40 €", v: "Point mort + embrayage tiré + béquille relevée. Tester en shuntant temporairement (diagnostic uniquement)." },
    { c: "Batterie faible sous charge (tableau OK mais chute au démarrage)", p: 20, d: 1, e: "0–150 €", v: "Mesurer la tension pendant l'action du démarreur : < 9,6 V = batterie faible.", f: "batterie" },
    { c: "Relais de démarreur défectueux", p: 18, d: 2, e: "20–70 €", v: "Un « clic » sans rotation : tester le relais ou ponter ses grosses bornes (attention aux étincelles)." },
    { c: "Démarreur HS (charbons usés, bobinage)", p: 15, d: 3, e: "80–300 €", v: "Alimenter le démarreur en direct depuis la batterie." }
  ]},
  start_slow: { r: [
    { c: "Batterie faible ou sulfatée", p: 55, d: 1, e: "0–150 €", v: "Charge complète puis test sous charge.", f: "batterie" },
    { c: "Cosses / masse oxydées (forte résistance)", p: 20, d: 1, e: "0 €", v: "Une cosse qui chauffe au démarrage = mauvais contact." },
    { c: "Démarreur usé (charbons, bagues)", p: 12, d: 3, e: "80–300 €", v: "Consommation anormale du démarreur à la pince ampèremétrique." },
    { c: "Huile trop visqueuse par grand froid", p: 8, d: 1, e: "0 €", v: "Vérifier que la viscosité correspond au manuel." },
    { c: "Problème mécanique (grippage, compression excessive)", p: 5, d: 5, e: "300 € +", v: "Le moteur tourne-t-il librement à la main (bougies déposées) ?" }
  ]},
  start_crank: { q: "Avez-vous de l'essence ? (réservoir non vide, bruit de pompe ~2 s au contact sur une injection, robinet ouvert sur un carburateur)", o: [
    ["Non / pas de bruit de pompe / doute", "r_start_fuel"],
    ["Oui, l'essence arrive", "start_spark"]
  ]},
  r_start_fuel: { r: [
    { c: "Réservoir vide, jauge erronée ou robinet fermé / sur réserve", p: 25, d: 1, e: "0 €", v: "Secouer la moto, écouter le clapotis, ouvrir le robinet." },
    { c: "Pompe à essence ou son relais défectueux", p: 25, d: 3, e: "80–400 €", v: "Pas de ronronnement au contact : vérifier fusible, relais, alimentation de la pompe." },
    { c: "Fusible d'injection / pompe grillé", p: 15, d: 1, e: "< 5 €", v: "Boîte à fusibles, voir le schéma électrique." },
    { c: "Essence vieillie / cuves de carburateur encrassées (après hivernage)", p: 20, d: 3, e: "0–150 €", v: "Vidanger les cuves, nettoyer gicleurs et pointeau." },
    { c: "Filtre à essence colmaté / mise à l'air du réservoir bouchée", p: 15, d: 2, e: "10–60 €", v: "Démarre puis cale bouchon ouvert ? Mise à l'air bouchée." }
  ]},
  start_spark: { q: "Bougie déposée et posée à la masse : y a-t-il une étincelle bleue au démarreur ? (attention : jamais près de l'essence, moteur froid)", o: [
    ["Pas d'étincelle ou étincelle faible/jaune", "r_start_nospark"],
    ["Belle étincelle", "r_start_spark_ok"],
    ["Je ne peux pas vérifier", "r_start_unknown"]
  ]},
  r_start_nospark: { r: [
    { c: "Bougie encrassée, noyée ou en fin de vie", p: 30, d: 1, e: "10–40 €", v: "Essayer une bougie neuve du bon indice." },
    { c: "Contacteur de béquille / point mort coupant l'allumage", p: 15, d: 1, e: "0–40 €", v: "Voir les contacteurs de sécurité." },
    { c: "Bobine d'allumage ou antiparasite défectueux", p: 18, d: 2, e: "40–200 €", v: "Résistance primaire/secondaire au multimètre (valeurs du manuel)." },
    { c: "Capteur vilebrequin (pick-up) HS", p: 15, d: 3, e: "40–150 €", v: "Résistance et tension alternative au démarreur." },
    { c: "Antidémarrage : clé non reconnue (voyant clignote)", p: 12, d: 2, e: "0–300 €", v: "Essayer le double de la clé, pile de clé si applicable." },
    { c: "Boîtier CDI / ECU défectueux", p: 10, d: 4, e: "150–800 €", v: "À n'envisager qu'après tous les autres contrôles." }
  ]},
  r_start_spark_ok: { r: [
    { c: "Moteur noyé (trop de starter / plusieurs essais)", p: 30, d: 1, e: "0 €", v: "Injection : poignée de gaz à fond en démarrant (coupure d'injection sur beaucoup de modèles). Carbu : starter fermé, gaz ouverts." },
    { c: "Essence vieillie ou eau dans l'essence", p: 20, d: 2, e: "0–30 €", v: "Vidanger un peu d'essence dans un bocal transparent." },
    { c: "Prise d'air (pipe d'admission fendue) / problème d'injection", p: 18, d: 3, e: "30–200 €", v: "Inspecter les pipes, codes défaut de l'injection." },
    { c: "Compression insuffisante (segments, soupapes)", p: 12, d: 5, e: "300–1500 €", v: "Test de compression au compressiomètre." },
    { c: "Calage de distribution (chaîne sautée)", p: 5, d: 5, e: "200–2000 €", v: "Bruits anormaux récents ? Ne pas insister au démarreur." },
    { c: "Mauvaise utilisation du starter à froid", p: 15, d: 1, e: "0 €", v: "Suivre la procédure de démarrage à froid du manuel." }
  ]},
  r_start_unknown: { r: [
    { c: "Moteur noyé", p: 25, d: 1, e: "0 €", v: "Attendre 10 min, gaz à fond (injection) et réessayer." },
    { c: "Bougie encrassée", p: 20, d: 1, e: "10–40 €", v: "Démonter et inspecter la bougie." },
    { c: "Contacteur de sécurité", p: 15, d: 1, e: "0–40 €", v: "Point mort + embrayage + béquille." },
    { c: "Essence vieillie / alimentation", p: 25, d: 2, e: "0–150 €", v: "Après hivernage : essence neuve." },
    { c: "Allumage (bobine, capteur)", p: 15, d: 3, e: "40–200 €", v: "Test d'étincelle recommandé." }
  ]},

  power: { q: "Quand la perte de puissance apparaît-elle ?", o: [
    ["Tout le temps, à tous les régimes", "r_power_all"],
    ["Surtout à haut régime / pleine charge", "r_power_high"],
    ["Le régime monte mais la moto n'accélère pas", "r_power_clutch"],
    ["Avec un voyant moteur allumé", "r_power_mil"]
  ]},
  r_power_all: { r: [
    { c: "Filtre à air encrassé", p: 25, d: 1, e: "15–60 €", v: "Inspection visuelle du filtre." },
    { c: "Frein qui frotte / roue grippée", p: 15, d: 2, e: "0–100 €", v: "Roue décollée : elle doit tourner librement." },
    { c: "Bougies usées", p: 20, d: 2, e: "20–100 €", v: "Aspect des électrodes, écartement." },
    { c: "Chaîne trop tendue ou grippée", p: 10, d: 1, e: "0–200 €", v: "Contrôler la flèche.", f: "kitchaine" },
    { c: "Carburant de mauvaise qualité / mélange incorrect", p: 15, d: 2, e: "0–50 €", v: "Plein d'essence neuve." },
    { c: "Compression faible", p: 15, d: 5, e: "300 € +", v: "Test de compression." }
  ]},
  r_power_high: { r: [
    { c: "Débit d'essence insuffisant (filtre, pompe)", p: 30, d: 3, e: "20–400 €", v: "Pression/débit de pompe selon manuel." },
    { c: "Gicleur principal bouché (carburateur)", p: 20, d: 3, e: "0–40 €", v: "Nettoyage des carburateurs." },
    { c: "Échappement obstrué / catalyseur colmaté", p: 15, d: 3, e: "50–600 €", v: "Contre-pression, bruit étouffé." },
    { c: "Allumage faible à haut régime (bobine, antiparasite)", p: 20, d: 2, e: "40–200 €", v: "Ratés sous charge." },
    { c: "Jeu aux soupapes trop faible (soupape qui ne ferme plus)", p: 15, d: 4, e: "150–500 €", v: "Contrôle du jeu aux soupapes." }
  ]},
  r_power_clutch: { r: [
    { c: "Embrayage qui patine (disques usés)", p: 50, d: 3, e: "100–350 €", v: "En 4e à bas régime, ouvrir les gaz : le régime monte sans accélération." },
    { c: "Câble d'embrayage sans garde / mal réglé", p: 25, d: 1, e: "0–20 €", v: "Garde au levier (souvent 10–20 mm en bout de levier)." },
    { c: "Huile inadaptée (additifs anti-friction auto)", p: 15, d: 1, e: "40–80 €", v: "Utiliser une huile moto JASO MA/MA2.", f: "vidange" },
    { c: "Ressorts d'embrayage affaiblis", p: 10, d: 3, e: "30–80 €", v: "Longueur libre des ressorts selon manuel." }
  ]},
  r_power_mil: { r: [
    { c: "Capteur défaillant → moteur en mode dégradé", p: 60, d: 2, e: "0–250 €", v: "Lire le code défaut (outil OBD ou clignotements).", f: "_codes" },
    { c: "Connecteur oxydé / débranché", p: 25, d: 1, e: "0 €", v: "Inspecter les connecteurs du capteur indiqué." },
    { c: "Défaut d'injecteur ou de bobine", p: 15, d: 3, e: "80–300 €", v: "Selon le code lu." }
  ]},

  smoke: { q: "Quelle est la couleur de la fumée ?", o: [
    ["Bleue / grise, odeur d'huile brûlée", "r_smoke_blue"],
    ["Blanche épaisse et persistante, odeur sucrée", "r_smoke_white"],
    ["Noire, odeur d'essence", "r_smoke_black"],
    ["Blanche légère qui disparaît moteur chaud", "r_smoke_cond"]
  ]},
  r_smoke_blue: { r: [
    { c: "Niveau d'huile trop haut", p: 15, d: 1, e: "0 €", v: "Contrôler le niveau moto droite." },
    { c: "Joints de queues de soupapes durcis (fumée au lâcher de gaz)", p: 25, d: 4, e: "250–700 €", v: "Fumée surtout après un frein moteur prolongé." },
    { c: "Segments usés (fumée à l'accélération)", p: 30, d: 5, e: "500–1500 €", v: "Test de compression + test de fuite." },
    { c: "Reniflard / récupérateur saturé d'huile", p: 15, d: 2, e: "0–50 €", v: "Inspecter le circuit de reniflard et le boîtier de filtre." },
    { c: "2T : mélange trop riche en huile ou pompe à huile mal réglée", p: 15, d: 2, e: "0 €", v: "Normal en léger excès sur un 2T. Vérifier le dosage.", f: "_calc" }
  ]},
  r_smoke_white: { r: [
    { c: "Joint de culasse défectueux", p: 55, d: 5, e: "300–1200 €", v: "Baisse du niveau de liquide, bulles dans le vase, huile « mayonnaise »." },
    { c: "Culasse fissurée / voilée", p: 20, d: 5, e: "500 € +", v: "Contrôle de planéité par un pro." },
    { c: "Joint de pompe à eau interne (selon architecture)", p: 25, d: 4, e: "100–400 €", v: "Liquide dans l'huile ou fuite au trou témoin." }
  ]},
  r_smoke_black: { r: [
    { c: "Filtre à air colmaté", p: 25, d: 1, e: "15–60 €", v: "Remplacer le filtre." },
    { c: "Starter resté actif", p: 20, d: 1, e: "0 €", v: "Vérifier la commande de starter." },
    { c: "Pointeau / niveau de cuve trop haut (carburateur)", p: 20, d: 3, e: "20–80 €", v: "Contrôler le niveau de cuve." },
    { c: "Injecteur qui fuit / capteur (température, O2) défaillant", p: 25, d: 3, e: "80–300 €", v: "Lire les codes défaut." },
    { c: "Réglage de richesse incorrect", p: 10, d: 3, e: "0–150 €", v: "Analyse CO / synchronisation." }
  ]},
  r_smoke_cond: { r: [
    { c: "Condensation normale à froid", p: 90, d: 1, e: "0 €", v: "Rien à faire si elle disparaît après quelques minutes." },
    { c: "Début de consommation de liquide de refroidissement", p: 10, d: 3, e: "?", v: "Surveiller le niveau du vase d'expansion." }
  ]},

  noise: { q: "À quoi ressemble le bruit ?", o: [
    ["Tac-tac rythmé côté moteur (suit le régime)", "r_noise_tick"],
    ["Cognement/cliquetis à l'accélération en charge", "r_noise_knock"],
    ["Ronronnement / grincement qui suit la vitesse de la moto", "r_noise_roll"],
    ["Couinement ou grincement au freinage", "r_noise_brake"],
    ["Sifflement côté échappement", "r_noise_exh"]
  ]},
  r_noise_tick: { r: [
    { c: "Jeu aux soupapes trop important", p: 35, d: 4, e: "150–500 €", v: "Contrôle du jeu à froid, cales." },
    { c: "Tendeur de chaîne de distribution fatigué", p: 25, d: 3, e: "50–250 €", v: "Bruit de « ferraille » au ralenti." },
    { c: "Niveau ou pression d'huile insuffisant", p: 20, d: 1, e: "0–80 €", v: "Contrôler immédiatement le niveau !", f: "vidange" },
    { c: "Fuite d'échappement au collecteur (souvent confondu)", p: 20, d: 2, e: "10–40 €", v: "Traces noires au joint de collecteur." }
  ]},
  r_noise_knock: { r: [
    { c: "Cliquetis (auto-allumage) : indice d'octane trop faible", p: 40, d: 1, e: "0 €", v: "Utiliser le carburant préconisé." },
    { c: "Mélange trop pauvre (prise d'air)", p: 25, d: 3, e: "20–200 €", v: "Inspecter les pipes d'admission." },
    { c: "Calaminage chambre de combustion", p: 15, d: 4, e: "100–400 €", v: "Endoscope par le trou de bougie." },
    { c: "Bielle / roulement de vilebrequin (bruit grave)", p: 20, d: 5, e: "800 € +", v: "ARRÊTER de rouler et faire contrôler." }
  ]},
  r_noise_roll: { r: [
    { c: "Chaîne sèche, détendue ou kit usé", p: 40, d: 2, e: "0–250 €", v: "Tirer la chaîne à l'arrière de la couronne : si elle se décolle de plus d'une demi-dent, kit usé.", f: "kitchaine" },
    { c: "Roulement de roue usé", p: 30, d: 3, e: "20–80 €", v: "Roue décollée : jeu latéral, point dur." },
    { c: "Pneu usé en marches d'escalier", p: 15, d: 2, e: "100–250 €", v: "Inspection de la bande de roulement." },
    { c: "Roulement de direction marqué", p: 15, d: 4, e: "40–200 €", v: "Point dur en tournant le guidon, roue avant décollée." }
  ]},
  r_noise_brake: { r: [
    { c: "Plaquettes usées jusqu'au métal", p: 40, d: 2, e: "30–80 €", v: "Vérifier l'épaisseur de garniture tout de suite.", f: "plaquettes" },
    { c: "Plaquettes vitrifiées / disque encrassé", p: 25, d: 2, e: "0–60 €", v: "Nettoyant frein, léger ponçage des plaquettes." },
    { c: "Ressort anti-bruit absent / mal monté", p: 20, d: 2, e: "5–20 €", v: "Inspecter l'étrier.", f: "plaquettes" },
    { c: "Disque usé sous la cote mini ou voilé", p: 15, d: 3, e: "80–300 €", v: "Épaisseur gravée sur le disque (MIN TH)." }
  ]},
  r_noise_exh: { r: [
    { c: "Joint de collecteur fuyant", p: 50, d: 2, e: "10–40 €", v: "Traces noires à la culasse, bruit à froid." },
    { c: "Silencieux percé / laine de roche usée", p: 30, d: 2, e: "20–400 €", v: "Inspection visuelle, bruit métallique." },
    { c: "Collier desserré", p: 20, d: 1, e: "0 €", v: "Resserrer les colliers." }
  ]},

  vib: { q: "Quand les vibrations apparaissent-elles ?", o: [
    ["Dans le guidon à une certaine vitesse", "r_vib_speed"],
    ["Au freinage (levier/pédale qui pulse)", "r_vib_brake"],
    ["À l'accélération / dans les repose-pieds", "r_vib_accel"]
  ]},
  r_vib_speed: { r: [
    { c: "Roue mal équilibrée (masse perdue)", p: 40, d: 2, e: "15–30 €", v: "Équilibrage chez un pneumaticien." },
    { c: "Pneu déformé / mal talonné / pression incorrecte", p: 25, d: 1, e: "0–200 €", v: "Contrôler la pression à froid." },
    { c: "Roulements de direction usés ou mal serrés", p: 20, d: 4, e: "40–200 €", v: "Jeu en tirant la fourche, roue décollée." },
    { c: "Jante voilée", p: 15, d: 3, e: "80–400 €", v: "Faire tourner la roue devant un repère." }
  ]},
  r_vib_brake: { r: [
    { c: "Disque voilé", p: 60, d: 3, e: "80–300 €", v: "Voile mesuré au comparateur (limite souvent ≈ 0,3 mm)." },
    { c: "Dépôt de garniture irrégulier sur le disque", p: 25, d: 2, e: "0–60 €", v: "Nettoyage, rodage des plaquettes." },
    { c: "Roulement de roue usé", p: 15, d: 3, e: "20–80 €", v: "Jeu de roue." }
  ]},
  r_vib_accel: { r: [
    { c: "Kit chaîne usé (points durs)", p: 35, d: 2, e: "100–250 €", v: "Tension variable en tournant la roue.", f: "kitchaine" },
    { c: "Carburateurs / corps de papillon désynchronisés", p: 30, d: 3, e: "0–80 €", v: "Synchronisation au dépressiomètre." },
    { c: "Silent-blocs moteur ou tampons de couronne usés", p: 25, d: 3, e: "20–100 €", v: "Jeu de la couronne dans le moyeu." },
    { c: "Bougie ou cylindre qui ne fonctionne pas (bicylindre)", p: 10, d: 2, e: "10–200 €", v: "Comparer la température des collecteurs (avec précaution)." }
  ]},

  leak: { q: "Quel liquide fuit ?", o: [
    ["Huile (brun/noir, gras)", "r_leak_oil"],
    ["Liquide de refroidissement (vert/rose/bleu, sucré)", "r_leak_cool"],
    ["Essence (odeur caractéristique)", "r_leak_fuel"],
    ["Liquide de frein (clair/ambré, sur roue ou étrier)", "r_leak_brake"]
  ]},
  r_leak_oil: { r: [
    { c: "Bouchon de vidange / rondelle non remplacée", p: 25, d: 1, e: "2–10 €", v: "Rondelle neuve à chaque vidange.", f: "vidange" },
    { c: "Joint spi de fourche (huile sur le tube)", p: 25, d: 4, e: "60–250 €", v: "Film d'huile sur le tube plongeur. Danger si l'huile atteint le frein !" },
    { c: "Joint de couvercle de soupapes", p: 20, d: 3, e: "20–60 €", v: "Suintement en haut du moteur." },
    { c: "Joint spi de sortie de boîte (derrière le pignon)", p: 15, d: 3, e: "10–40 €", v: "Huile sur la chaîne près du pignon." },
    { c: "Joint de carter / couvercle d'embrayage", p: 15, d: 3, e: "20–80 €", v: "Nettoyer, rouler, localiser le point le plus haut." }
  ]},
  r_leak_cool: { r: [
    { c: "Durite fendue ou collier desserré", p: 35, d: 2, e: "10–60 €", v: "Moteur froid, inspecter toutes les durites." },
    { c: "Joint mécanique de pompe à eau (fuite par le trou témoin)", p: 30, d: 3, e: "40–200 €", v: "Coulure sous la pompe." },
    { c: "Radiateur percé (gravillon)", p: 20, d: 3, e: "80–400 €", v: "Traces sur les ailettes." },
    { c: "Bouchon de radiateur défectueux", p: 15, d: 1, e: "10–30 €", v: "Joint du bouchon." }
  ]},
  r_leak_fuel: { r: [
    { c: "Durite d'essence craquelée", p: 35, d: 2, e: "5–30 €", v: "Remplacer immédiatement. Risque d'incendie." },
    { c: "Pointeau de carburateur qui ne ferme plus (débordement)", p: 30, d: 3, e: "15–60 €", v: "Fuite par le trop-plein de cuve." },
    { c: "Robinet d'essence fuyant", p: 20, d: 2, e: "20–80 €", v: "Joint de robinet." },
    { c: "Joint de pompe / jauge dans le réservoir", p: 15, d: 3, e: "10–60 €", v: "Fuite plein fait seulement." }
  ]},
  r_leak_brake: { r: [
    { c: "Joint de piston d'étrier", p: 40, d: 4, e: "20–150 €", v: "NE PAS ROULER. Réfection ou échange d'étrier." },
    { c: "Raccord banjo / vis de purge desserré", p: 30, d: 2, e: "0–10 €", v: "Rondelles cuivre neuves, purge." },
    { c: "Maître-cylindre (fuite au levier)", p: 20, d: 4, e: "40–200 €", v: "Liquide au pied du levier." },
    { c: "Durite de frein poreuse", p: 10, d: 3, e: "30–120 €", v: "Gonflement sous pression." }
  ]},

  light: { q: "Quel voyant ?", o: [
    ["Moteur / injection (orange)", "r_light_mil"],
    ["Pression d'huile (rouge)", "r_light_oil"],
    ["Température (rouge)", "r_light_temp"],
    ["Batterie / charge", "r_light_batt"],
    ["ABS", "r_light_abs"]
  ]},
  r_light_mil: { r: [
    { c: "Défaut capteur ou actionneur enregistré", p: 75, d: 2, e: "0–300 €", v: "Lire le code : outil OBD, logiciel ou nombre de clignotements selon la marque.", f: "_codes" },
    { c: "Connecteur oxydé / batterie faible (défaut fantôme)", p: 25, d: 1, e: "0 €", v: "Recharger la batterie, effacer le code, observer." }
  ]},
  r_light_oil: { r: [
    { c: "Niveau d'huile très bas", p: 50, d: 1, e: "10–40 €", v: "⛔ ARRÊTEZ LE MOTEUR immédiatement. Contrôler le niveau.", f: "vidange" },
    { c: "Mano-contact de pression défectueux", p: 25, d: 2, e: "15–50 €", v: "Seulement après avoir vérifié le niveau." },
    { c: "Pompe à huile / crépine colmatée", p: 25, d: 5, e: "100–600 €", v: "Ne pas rouler : risque de casse moteur." }
  ]},
  r_light_temp: { r: [
    { c: "Niveau de liquide de refroidissement bas", p: 40, d: 1, e: "10–30 €", v: "⛔ Arrêtez-vous. N'ouvrez jamais le bouchon de radiateur à chaud." },
    { c: "Ventilateur qui ne se déclenche pas (fusible, sonde, moteur)", p: 30, d: 2, e: "0–150 €", v: "Au ralenti, le ventilateur doit démarrer." },
    { c: "Thermostat bloqué fermé", p: 20, d: 3, e: "20–60 €", v: "Durite inférieure froide alors que le moteur chauffe." },
    { c: "Pompe à eau défectueuse", p: 10, d: 4, e: "50–250 €", v: "Circulation absente dans le radiateur." }
  ]},
  r_light_batt: { r: [
    { c: "Régulateur/redresseur défectueux", p: 40, d: 2, e: "40–200 €", v: "Tension moteur à ~5000 tr/min : 13,5–14,8 V attendus en général." },
    { c: "Stator (alternateur) grillé", p: 30, d: 3, e: "100–350 €", v: "Tension alternative entre les 3 fils jaunes (selon manuel)." },
    { c: "Connecteur stator/régulateur brûlé", p: 20, d: 2, e: "10–30 €", v: "Inspecter le connecteur, très fréquent." },
    { c: "Batterie en fin de vie", p: 10, d: 1, e: "40–150 €", v: "Test sous charge.", f: "batterie" }
  ]},
  r_light_abs: { r: [
    { c: "Couronne de capteur ABS sale ou capteur mal positionné", p: 35, d: 1, e: "0 €", v: "Nettoyer la couronne crantée, entrefer selon manuel." },
    { c: "Roue arrière tournée sur béquille (démarrage roue en l'air)", p: 20, d: 1, e: "0 €", v: "Le voyant s'éteint souvent après quelques km." },
    { c: "Fusible ABS / batterie faible", p: 20, d: 1, e: "< 5 €", v: "Vérifier les fusibles ABS." },
    { c: "Capteur ABS HS / câble arraché", p: 25, d: 2, e: "50–200 €", v: "Contrôle au multimètre ou à la valise." }
  ]},

  brake: { q: "Que constatez-vous ?", o: [
    ["Levier ou pédale spongieux / qui va jusqu'au guidon", "r_brake_soft"],
    ["Freinage faible malgré un levier dur", "r_brake_weak"],
    ["Le frein frotte / la roue chauffe", "r_brake_drag"]
  ]},
  r_brake_soft: { r: [
    { c: "Air dans le circuit", p: 45, d: 2, e: "10–20 €", v: "⛔ Ne roulez pas. Purge complète." },
    { c: "Liquide de frein trop ancien (a absorbé l'humidité)", p: 30, d: 2, e: "10–20 €", v: "À remplacer tous les 2 ans en général." },
    { c: "Fuite dans le circuit", p: 15, d: 3, e: "variable", v: "Inspecter étriers, raccords, maître-cylindre." },
    { c: "Joints de maître-cylindre usés", p: 10, d: 4, e: "40–150 €", v: "Levier qui descend lentement sous pression constante." }
  ]},
  r_brake_weak: { r: [
    { c: "Plaquettes vitrifiées ou contaminées (huile, graisse)", p: 40, d: 2, e: "30–80 €", v: "Remplacer les plaquettes, dégraisser le disque.", f: "plaquettes" },
    { c: "Disque contaminé", p: 25, d: 2, e: "0–20 €", v: "Nettoyant frein." },
    { c: "Plaquettes inadaptées / non rodées", p: 20, d: 1, e: "0 €", v: "Rodage ~200 km en freinages progressifs." },
    { c: "Fuite d'huile de fourche sur le disque", p: 15, d: 4, e: "60–250 €", v: "Joint spi à remplacer, plaquettes aussi." }
  ]},
  r_brake_drag: { r: [
    { c: "Pistons d'étrier grippés", p: 50, d: 3, e: "0–150 €", v: "Nettoyage des pistons, joints.", f: "plaquettes" },
    { c: "Bocal trop rempli / trou de compensation bouché", p: 20, d: 3, e: "0–40 €", v: "Niveau au repère MAX, pas au-dessus." },
    { c: "Garde du levier / pédale nulle", p: 20, d: 1, e: "0 €", v: "Régler la garde de la pédale arrière." },
    { c: "Axe de plaquettes ou coulisseaux d'étrier encrassés", p: 10, d: 2, e: "0–20 €", v: "Nettoyer et lubrifier les coulisseaux (graisse silicone adaptée)." }
  ]}
};

/* ---------- Codes défaut OBD génériques (SAE J2012) ---------- */
const CODES = [
  ["P0105", "Circuit capteur de pression d'admission (MAP)", "Connecteur, faisceau, capteur, durite de dépression."],
  ["P0110", "Circuit capteur de température d'air d'admission (IAT)", "Connecteur, capteur, faisceau."],
  ["P0115", "Circuit capteur de température moteur (ECT)", "Capteur, connecteur ; risque de mauvais départ à froid."],
  ["P0120", "Circuit capteur de position papillon (TPS)", "Capteur, réglage, faisceau ; ralenti instable."],
  ["P0130", "Circuit sonde lambda (O2) amont", "Sonde, connecteur, fuite d'échappement."],
  ["P0171", "Mélange trop pauvre", "Prise d'air, pression d'essence faible, injecteur encrassé."],
  ["P0172", "Mélange trop riche", "Injecteur qui fuit, filtre à air, capteur MAP/ECT."],
  ["P0201", "Circuit injecteur cylindre 1", "Injecteur, connecteur, faisceau."],
  ["P0202", "Circuit injecteur cylindre 2", "Injecteur, connecteur, faisceau."],
  ["P0300", "Ratés d'allumage aléatoires", "Bougies, bobines, alimentation, compression."],
  ["P0301", "Ratés d'allumage cylindre 1", "Bougie/bobine du cylindre 1, injecteur 1."],
  ["P0335", "Circuit capteur de position vilebrequin", "Capteur, entrefer, faisceau ; peut empêcher le démarrage."],
  ["P0351", "Circuit primaire bobine d'allumage A", "Bobine, connecteur, faisceau."],
  ["P0500", "Capteur de vitesse du véhicule", "Capteur, aimant/couronne, faisceau."],
  ["P0505", "Système de régulation du ralenti", "Moteur pas-à-pas, encrassement du corps de papillon."],
  ["P0562", "Tension système basse", "Batterie, régulateur, stator, connexions."],
  ["P0563", "Tension système haute", "Régulateur/redresseur défectueux."],
  ["P0601", "Erreur mémoire du calculateur", "ECU : faire contrôler par un professionnel."],
  ["C1xxx", "Codes châssis (ABS…) – spécifiques constructeur", "Capteurs de roue, modulateur ABS."],
  ["U0100", "Perte de communication avec l'ECU", "Bus CAN, alimentation/masse du calculateur."]
];

/* ---------- Fiches de réparation ---------- */
const CATEGORIES = [
  ["transmission", "⛓️", "Transmission"],
  ["freinage", "🛑", "Freinage"],
  ["moteur", "⚙️", "Moteur"],
  ["electricite", "⚡", "Électricité"],
  ["alimentation", "⛽", "Alimentation"],
  ["suspension", "🪝", "Suspensions"],
  ["cycle", "🛞", "Partie cycle"],
  ["refroidissement", "🌡️", "Refroidissement"],
  ["accessoires", "🧳", "Accessoires"]
];

// Catalogue : fiches complètes (ok:true) + fiches prévues dans les versions suivantes
const CATALOG = [
  { id: "kitchaine", cat: "transmission", t: "Remplacement du kit chaîne", ok: true },
  { id: "tension", cat: "transmission", t: "Réglage de la tension de chaîne", ok: false },
  { id: "courroie", cat: "transmission", t: "Remplacement de la courroie", ok: false },
  { id: "cardan", cat: "transmission", t: "Vidange du couple conique (cardan)", ok: false },
  { id: "plaquettes", cat: "freinage", t: "Remplacement des plaquettes avant", ok: true },
  { id: "purge", cat: "freinage", t: "Purge et remplacement du liquide de frein", ok: false },
  { id: "disques", cat: "freinage", t: "Remplacement des disques", ok: false },
  { id: "vidange", cat: "moteur", t: "Vidange huile moteur + filtre", ok: true },
  { id: "soupapes", cat: "moteur", t: "Contrôle et réglage du jeu aux soupapes", ok: false },
  { id: "embrayage", cat: "moteur", t: "Remplacement des disques d'embrayage", ok: false },
  { id: "distribution", cat: "moteur", t: "Chaîne de distribution et tendeur", ok: false },
  { id: "refection4t", cat: "moteur", t: "Réfection complète moteur 4T", ok: false },
  { id: "refection2t", cat: "moteur", t: "Réfection haut moteur 2T (piston, segments)", ok: false },
  { id: "batterie", cat: "electricite", t: "Contrôle, charge et remplacement de batterie", ok: true },
  { id: "charge", cat: "electricite", t: "Contrôle du circuit de charge (stator, régulateur)", ok: false },
  { id: "bougies", cat: "electricite", t: "Remplacement des bougies", ok: false },
  { id: "carbu", cat: "alimentation", t: "Nettoyage et réglage des carburateurs", ok: false },
  { id: "synchro", cat: "alimentation", t: "Synchronisation carburateurs / papillons", ok: false },
  { id: "filtreair", cat: "alimentation", t: "Remplacement du filtre à air", ok: false },
  { id: "spi", cat: "suspension", t: "Joints spi et huile de fourche", ok: false },
  { id: "amorto", cat: "suspension", t: "Réglages de l'amortisseur (précharge, détente)", ok: false },
  { id: "roulroue", cat: "cycle", t: "Roulements de roue", ok: false },
  { id: "direction", cat: "cycle", t: "Roulements de direction", ok: false },
  { id: "liquide", cat: "refroidissement", t: "Remplacement du liquide de refroidissement", ok: false },
  { id: "thermostat", cat: "refroidissement", t: "Thermostat et pompe à eau", ok: false },
  { id: "usb", cat: "accessoires", t: "Installer une prise USB", ok: false },
  { id: "poignees", cat: "accessoires", t: "Poignées chauffantes", ok: false },
  { id: "bagagerie", cat: "accessoires", t: "Supports de bagagerie / top-case", ok: false }
];

const FICHES = {
  kitchaine: {
    t: "Remplacement du kit chaîne",
    needs: "chaine",
    diff: 3, time: "1 h 30 – 3 h",
    intro: "Le kit (pignon + couronne + chaîne) se remplace toujours en entier : une chaîne neuve sur des dentures usées s'use en quelques centaines de kilomètres.",
    tools: ["Béquille d'atelier arrière (paddock)", "Jeu de douilles et clés plates (le plus souvent 10 à 32 mm selon l'écrou d'axe)",
      "Clé dynamométrique (plage 10–150 N·m environ)", "Dérive-chaîne / riveteuse adaptée au pas de la chaîne", "Pied à coulisse",
      "Frein-filet moyen (bleu)", "Graisse fine, nettoyant chaîne, chiffons", "Gants et lunettes de protection"],
    steps: [
      { t: "Sécuriser la moto", d: "Moteur froid, contact coupé, point mort. Placez la moto sur une béquille d'atelier pour décoller la roue arrière. Assurez-vous qu'elle est parfaitement stable avant tout effort de serrage.", ill: "paddock" },
      { t: "Relever les références", d: "Notez la taille de la chaîne (pas : 520, 525, 530…), le nombre de maillons et le nombre de dents du pignon et de la couronne : ils sont gravés sur les pièces. Notez aussi la position des repères des tendeurs." },
      { t: "Déposer le cache-pignon", d: "Retirez les vis du cache-pignon. Sur certains modèles, le récepteur d'embrayage ou le capteur de vitesse y est fixé : écartez-les sans débrancher ni plier les durites." },
      { t: "Débloquer l'écrou du pignon", d: "Avant de couper la chaîne : rabattez la rondelle frein (ou retirez le circlip / la vis selon montage), engagez la 1re et faites appuyer sur le frein arrière pour bloquer la transmission, puis desserrez." },
      { t: "Couper l'ancienne chaîne", d: "Si l'attache est rivetée, meulez les têtes des deux axes de l'attache. Chassez les axes avec le dérive-chaîne. Portez des lunettes.", ill: "derive" },
      { t: "Déposer la roue arrière", d: "Desserrez l'écrou d'axe, détendez les tendeurs, soutenez la roue et sortez l'axe. Repérez l'ordre et le côté des entretoises et la position du support d'étrier. Ne manœuvrez pas la pédale de frein roue déposée." },
      { t: "Remplacer la couronne", d: "Desserrez les écrous de couronne en étoile. Profitez-en pour contrôler les tampons amortisseurs (silent-blocs) du moyeu. Posez la couronne neuve (inscriptions vers l'extérieur), frein-filet si le constructeur le préconise, serrez en étoile au couple." },
      { t: "Remplacer le pignon de sortie de boîte", d: "Posez le pignon neuf avec une rondelle frein ou un écrou neuf. Le serrage final au couple se fera chaîne posée, 1re engagée et frein arrière appuyé. Rabattez ensuite la rondelle frein." },
      { t: "Reposer la roue", d: "Graissez légèrement l'axe (graisse fine), remontez les entretoises du bon côté et le support d'étrier dans son guide. N'effectuez pas encore le serrage final." },
      { t: "Poser et riveter la chaîne neuve", d: "Raccourcissez si nécessaire au nombre de maillons d'origine. Posez l'attache avec ses joints toriques graissés (graisse fournie), pressez la plaque à la cote du fabricant de la chaîne, puis rivetez les deux axes en contrôlant le diamètre de la tête au pied à coulisse. Une attache à clip ne convient qu'aux petites cylindrées (ouverture du clip à l'opposé du sens de rotation).", ill: "rivet" },
      { t: "Régler la tension et l'alignement", d: "Mesurez la flèche au milieu du brin inférieur, dans la position imposée par le manuel (béquille latérale, roue au sol ou béquille d'atelier). Tournez la roue pour trouver le point le plus tendu et réglez à cet endroit. Les repères des tendeurs doivent être identiques des deux côtés.", ill: "fleche" },
      { t: "Serrer l'axe au couple", d: "Serrez l'écrou d'axe au couple constructeur, revérifiez la tension (elle varie souvent au serrage), bloquez les contre-écrous des tendeurs et posez une goupille neuve si l'écrou est crénelé." },
      { t: "Finitions et essai", d: "Reposez le cache-pignon, graissez légèrement la chaîne, pompez la pédale de frein arrière jusqu'à ce qu'elle soit ferme. Faites un essai à basse vitesse, puis contrôlez à nouveau la tension après ~500 km (allongement initial)." }
    ],
    specs: [
      ["Écrou d'axe de roue arrière", "≈ 65–130 N·m (beaucoup plus sur monobras)", "torque"],
      ["Écrous de couronne", "≈ 30–60 N·m, en étoile", "torque"],
      ["Pignon de sortie (vis ou écrou central)", "très variable : ≈ 10–55 N·m (vis) / 50–130 N·m (écrou)", "torque"],
      ["Vis du cache-pignon", "≈ 8–12 N·m", "torque"],
      ["Flèche de chaîne", "souvent 20–40 mm (trails/enduros jusqu'à 50–60 mm)", "spec"],
      ["Allongement max (contrôle)", "selon fabricant de la chaîne : mesurer sur 20 maillons", "spec"]
    ],
    parts: [
      ["Kit chaîne complet", "Référence d'origine via le VIN", "DID, RK, Regina, Afam, JT Sprockets, Renthal (vérifier pas/dents/maillons)"],
      ["Rondelle frein / écrou de pignon", "Pièce d'origine", "Souvent fournie dans le kit"],
      ["Goupille d'axe (si écrou crénelé)", "Pièce d'origine", "Goupille fendue inox au bon diamètre"],
      ["Tampons de moyeu (si usés)", "Pièce d'origine", "Adaptables selon modèle"]
    ],
    safety: [
      "Une chaîne mal rivetée peut se rompre et bloquer la roue arrière : risque de chute grave. En cas de doute, faites contrôler le rivetage.",
      "Ne faites jamais tourner la roue moteur en marche pour graisser ou contrôler la chaîne : risque d'amputation des doigts.",
      "Respectez les couples de serrage du manuel de VOTRE moto : les valeurs affichées ici sont des ordres de grandeur.",
      "Portez des lunettes pour meuler et chasser les axes."
    ],
    video: "remplacement kit chaine",
    schema: "transmission"
  },

  plaquettes: {
    t: "Remplacement des plaquettes avant",
    diff: 2, time: "45 min – 1 h 30",
    intro: "Remplacez toujours les plaquettes des deux étriers avant en même temps.",
    tools: ["Clés Allen / Torx et douilles (souvent 8 à 12 mm pour l'axe, 10 à 14 mm pour l'étrier)", "Clé dynamométrique (plage 2–50 N·m)",
      "Nettoyant frein, brosse douce, eau savonneuse", "Chiffons pour protéger la peinture", "Gants nitrile, lunettes"],
    steps: [
      { t: "Préparer et protéger", d: "Moto stable, moteur froid. Couvrez le réservoir et la zone du maître-cylindre avec un chiffon : le liquide de frein attaque la peinture." },
      { t: "Contrôler l'usure", d: "Remplacez à la limite indiquée par le manuel (rainure témoin disparue ou épaisseur de garniture souvent autour de 1,5–2 mm). Relevez la référence sur le dos de la plaquette." },
      { t: "Débloquer l'axe des plaquettes", d: "Retirez le bouchon d'axe éventuel et débloquez l'axe des plaquettes pendant que l'étrier est encore fixé : c'est plus facile.", ill: "etrier" },
      { t: "Déposer l'étrier", d: "Dévissez les deux vis de fixation de l'étrier et dégagez-le du disque. Ne laissez pas l'étrier pendre par la durite." },
      { t: "Sortir les plaquettes", d: "Retirez l'axe, le ressort anti-bruit et les plaquettes. Photographiez le montage du ressort." },
      { t: "Nettoyer les pistons", d: "Nettoyez les pistons à l'eau savonneuse ou au nettoyant frein avec une brosse douce. Contrôlez l'absence de fuite autour des joints. N'utilisez pas d'outil métallique sur les pistons." },
      { t: "Repousser les pistons", d: "Repoussez les pistons doucement et bien droit (avec les anciennes plaquettes). Surveillez le niveau du bocal : il remonte et peut déborder." },
      { t: "Monter les plaquettes neuves", d: "Plaquettes, ressort, puis axe serré au couple. Aucune graisse sur les garnitures ni sur le disque." },
      { t: "Reposer l'étrier", d: "Glissez l'étrier sur le disque, serrez les vis de fixation au couple (frein-filet uniquement si le constructeur le prévoit)." },
      { t: "Remettre en pression", d: "⚠️ Pompez le levier jusqu'à retrouver une pression ferme AVANT de rouler. Contrôlez le niveau de liquide (entre MIN et MAX)." },
      { t: "Roder les plaquettes", d: "Pendant ~200 km, freinez progressivement, évitez les freinages d'urgence évitables." }
    ],
    specs: [
      ["Vis de fixation d'étrier", "≈ 25–45 N·m", "torque"],
      ["Axe de plaquettes", "≈ 15–18 N·m", "torque"],
      ["Bouchon d'axe", "≈ 2–3 N·m", "torque"],
      ["Liquide de frein", "DOT 4 en général (voir bouchon du bocal)", "spec"]
    ],
    parts: [
      ["Plaquettes avant (x2 étriers)", "Référence d'origine via le VIN", "Brembo, EBC, Ferodo, SBS, Galfer… (organique ou métal fritté selon usage)"],
      ["Ressort anti-bruit / axe", "Pièce d'origine", "Kits de réfection d'étrier"]
    ],
    safety: [
      "Ne roulez jamais avant d'avoir pompé le levier : le premier freinage serait inexistant.",
      "Une goutte d'huile ou de graisse sur le disque rend le frein inefficace : dégraissez au nettoyant frein.",
      "Liquide de frein : corrosif et toxique. Gants et lunettes, rincez à l'eau en cas de contact.",
      "Si le levier reste spongieux, ne roulez pas : purgez le circuit ou faites contrôler."
    ],
    video: "changer plaquettes frein avant",
    schema: "etrier"
  },

  vidange: {
    t: "Vidange huile moteur + filtre",
    needs4t: true,
    diff: 1, time: "30 min – 1 h",
    intro: "L'opération d'entretien la plus importante pour la longévité d'un moteur 4 temps.",
    tools: ["Bac de vidange (≥ 5 L)", "Douille / clé pour le bouchon de vidange", "Clé à filtre", "Clé dynamométrique", "Entonnoir, chiffons, gants"],
    steps: [
      { t: "Chauffer légèrement le moteur", d: "Faites tourner le moteur quelques minutes : l'huile tiède s'écoule mieux. Attention, échappement et huile peuvent brûler." },
      { t: "Positionner la moto", d: "Moto droite sur béquille d'atelier (ou selon le manuel), bac sous le bouchon de vidange. Retirez le bouchon de remplissage pour faciliter l'écoulement." },
      { t: "Vidanger", d: "Dévissez le bouchon de vidange et laissez couler complètement. Inspectez l'aimant du bouchon (fines particules normales, éclats = alerte).", ill: "huile" },
      { t: "Déposer le filtre", d: "Dévissez le filtre à la clé à filtre (ou déposez la cartouche selon le moteur). De l'huile va encore couler." },
      { t: "Reposer le bouchon", d: "Rondelle d'étanchéité NEUVE, serrage au couple. Ne forcez pas : le carter est en aluminium." },
      { t: "Poser le filtre neuf", d: "Huilez le joint du filtre neuf, vissez à la main jusqu'au contact puis serrez selon le manuel (au couple ou de 3/4 de tour à la main)." },
      { t: "Remplir", d: "Versez l'huile préconisée (viscosité et norme du manuel ; JASO MA/MA2 pour un embrayage à bain d'huile, JASO MB pour beaucoup de scooters automatiques). Commencez un peu en dessous de la quantité indiquée." },
      { t: "Contrôler le niveau", d: "Démarrez 1 minute, coupez, attendez quelques minutes, contrôlez au hublot ou à la jauge, moto droite. Complétez entre MIN et MAX." },
      { t: "Vérifier et recycler", d: "Contrôlez l'absence de fuite au bouchon et au filtre. Rapportez l'huile usagée et le filtre en déchetterie ou chez un garage : c'est obligatoire." }
    ],
    specs: [
      ["Bouchon de vidange", "≈ 20–30 N·m (rondelle neuve)", "torque"],
      ["Filtre à huile vissé", "≈ 10–18 N·m ou serrage à la main", "torque"],
      ["Capacité avec filtre", "selon modèle (souvent 2,5 à 4,5 L pour une moyenne cylindrée)", "spec"],
      ["Huile", "Viscosité/norme du manuel (ex. 10W-40 JASO MA2)", "spec"]
    ],
    parts: [
      ["Huile moteur moto 4T", "Huile du constructeur", "Motul, Ipone, Castrol, Shell, Liqui Moly… (bonne viscosité et norme JASO)"],
      ["Filtre à huile", "Référence d'origine via le VIN", "Hiflofiltro, K&N, Champion, Mahle…"],
      ["Rondelle de bouchon", "Pièce d'origine", "Cuivre ou alu au bon diamètre"]
    ],
    safety: [
      "Huile chaude : risque de brûlure. Gants recommandés.",
      "N'utilisez pas d'huile auto « économie d'énergie » sur un embrayage à bain d'huile : il patinerait.",
      "Un excès d'huile est aussi néfaste qu'un manque.",
      "L'huile usagée est un déchet dangereux : ne la jetez jamais dans la nature ou les égouts."
    ],
    video: "vidange moto huile filtre",
    schema: "huile"
  },

  batterie: {
    t: "Contrôle, charge et remplacement de batterie",
    diff: 1, time: "15 – 45 min",
    intro: "La cause n°1 des pannes au démarrage, surtout après l'hiver.",
    tools: ["Multimètre", "Chargeur moto intelligent (adapté au type : plomb, AGM, gel, lithium)", "Tournevis / clés selon cosses", "Brosse métallique, graisse diélectrique"],
    steps: [
      { t: "Mesurer la tension au repos", d: "Moto arrêtée depuis plusieurs heures : ≥ 12,6 V = chargée, ≈ 12,4 V = 75 %, < 12,2 V = à recharger. (Une batterie lithium a d'autres seuils, voir sa notice.)" },
      { t: "Tester sous charge", d: "Multimètre branché, actionnez le démarreur : si la tension tombe sous ≈ 9,6 V, la batterie est faible ou en fin de vie." },
      { t: "Contrôler la charge moteur tournant", d: "À ~5000 tr/min, phares allumés : la plupart des motos donnent 13,5–14,8 V. Au-delà ou en dessous : contrôler régulateur et stator." },
      { t: "Débrancher dans le bon ordre", d: "Contact coupé. Débranchez d'abord la borne NÉGATIVE (–), puis la positive (+)." },
      { t: "Charger ou remplacer", d: "Chargez avec un chargeur adapté au type de batterie. Pour remplacer : même type, mêmes dimensions, même polarité. Une batterie lithium nécessite un chargeur compatible." },
      { t: "Rebrancher", d: "Branchez d'abord la POSITIVE (+), puis la négative (–). Serrez sans excès, graisse diélectrique sur les cosses." }
    ],
    specs: [
      ["Tension au repos (plomb/AGM)", "12,6 V et plus = chargée", "spec"],
      ["Tension de charge moteur tournant", "≈ 13,5–14,8 V (selon manuel)", "spec"],
      ["Vis de cosses", "serrage modéré (≈ 2–5 N·m)", "torque"]
    ],
    parts: [
      ["Batterie", "Référence d'origine (ex. YTZ…, YTX…)", "Yuasa, Varta, Exide, Bihr… (même format et polarité)"]
    ],
    safety: [
      "Ne court-circuitez jamais les bornes avec une clé : étincelles, brûlures, explosion possible.",
      "Batterie plomb : électrolyte acide et dégagement d'hydrogène pendant la charge – local aéré, pas de flamme.",
      "N'utilisez pas un mode « désulfatation » ou un chargeur auto non adapté sur une batterie lithium."
    ],
    video: "batterie moto test multimetre charge",
    schema: "charge"
  }
};

/* ---------- Plan d'entretien générique (indicatif) ---------- */
const MAINT = [
  { id: "huile", t: "Huile moteur + filtre", km: 10000, mois: 12, fiche: "vidange", only4t: true },
  { id: "chaine", t: "Nettoyage / graissage chaîne", km: 600, mois: 1, onlyChain: true },
  { id: "tension", t: "Contrôle tension de chaîne", km: 1000, mois: 2, onlyChain: true },
  { id: "pneus", t: "Pression et usure des pneus", km: 1000, mois: 1 },
  { id: "plaquettes", t: "Contrôle des plaquettes", km: 5000, mois: 6, fiche: "plaquettes" },
  { id: "liqfrein", t: "Liquide de frein", km: 0, mois: 24 },
  { id: "liqref", t: "Liquide de refroidissement", km: 0, mois: 36, onlyWater: true },
  { id: "filtreair", t: "Filtre à air (contrôle/remplacement)", km: 12000, mois: 24 },
  { id: "bougies", t: "Bougies", km: 24000, mois: 0, only4t: true },
  { id: "soupapes", t: "Jeu aux soupapes", km: 24000, mois: 0, only4t: true },
  { id: "fourche", t: "Huile de fourche", km: 24000, mois: 36 },
  { id: "batterie", t: "Contrôle batterie", km: 0, mois: 6, fiche: "batterie" }
];

const HIVERNAGE = [
  "Faire le plein d'essence (avec stabilisateur si stockage long) – ou vidanger les cuves sur un carburateur",
  "Vidange moteur avant remisage (l'huile usagée contient des acides)",
  "Nettoyer, sécher et graisser la chaîne",
  "Batterie sur chargeur de maintien (ou déposée, au sec et hors gel)",
  "Gonfler les pneus à la pression nominale, idéalement moto sur béquille d'atelier",
  "Vérifier la protection antigel du liquide de refroidissement",
  "Boucher l'échappement et l'admission contre les rongeurs (penser à retirer au printemps !)",
  "Housse respirante, local sec"
];
const REMISE = [
  "Retirer les bouchons d'échappement / d'admission",
  "Batterie chargée et rebranchée (+ puis –)",
  "Niveaux : huile, liquide de frein, liquide de refroidissement",
  "Pression des pneus, état des flancs (craquelures)",
  "Freins : levier ferme, plaquettes, disques sans rouille épaisse",
  "Chaîne : tension et graissage",
  "Éclairage, clignotants, klaxon, feu stop",
  "Premier roulage prudent : freins et pneus froids"
];

/* ---------- Outillage conseillé ---------- */
const TOOLKITS = {
  "Débutant": ["Jeu de clés plates/à œil 8–19 mm", "Coffret de douilles 1/4\" et 3/8\"", "Clés Allen et Torx", "Tournevis cruciformes et plats",
    "Manomètre de pression pneus", "Chargeur de batterie moto", "Brosse et lubrifiant chaîne", "Gants nitrile"],
  "Intermédiaire": ["Béquille d'atelier arrière (et avant)", "Clé dynamométrique 5–60 N·m et 40–200 N·m", "Multimètre", "Clé à filtre à huile",
    "Kit de purge de frein", "Dérive-chaîne / riveteuse", "Jeu de cales d'épaisseur", "Clé à bougie adaptée"],
  "Expert": ["Compressiomètre", "Dépressiomètre (synchronisation)", "Outil de diagnostic OBD / logiciel constructeur", "Extracteur de volant magnétique",
    "Outil de blocage de cloche d'embrayage", "Comparateur et support magnétique", "Compresseur de ressorts de soupapes", "Micromètres / alésomètre"]
};
