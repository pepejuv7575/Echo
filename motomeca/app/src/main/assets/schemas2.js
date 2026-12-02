/* MotoMeca Pro – vues éclatées et schémas complémentaires (dessins génériques maison). */
"use strict";
(function () {
  // ---------- Générateur de vue éclatée (pièces alignées sur un axe) ----------
  const W = { plate: 16, disc: 12, ring: 10, spring: 46, cyl: 42, bolt: 22, gear: 56, tube: 64, block: 46, pin: 30, cap: 26, cone: 28, wheel: 70 };
  function shape(kind, x, cy, color) {
    const c = color || "var(--txt)", f = "var(--card2)";
    switch (kind) {
      case "plate": return `<rect x="${x}" y="${cy - 48}" width="16" height="96" rx="6" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "disc": return `<rect x="${x}" y="${cy - 40}" width="12" height="80" rx="3" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "ring": return `<rect x="${x}" y="${cy - 26}" width="10" height="52" rx="4" fill="none" stroke="${c}" stroke-width="3"/>`;
      case "spring": { let d = `M${x} ${cy}`; for (let i = 0; i < 8; i++) d += ` L${x + 3 + i * 5.5} ${cy + (i % 2 ? 20 : -20)}`; d += ` L${x + 46} ${cy}`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="3"/>`; }
      case "cyl": return `<rect x="${x}" y="${cy - 30}" width="42" height="60" rx="6" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "bolt": return `<rect x="${x}" y="${cy - 9}" width="8" height="18" fill="${c}"/><rect x="${x + 8}" y="${cy - 4}" width="14" height="8" fill="${f}" stroke="${c}" stroke-width="2"/>`;
      case "gear": return `<circle cx="${x + 28}" cy="${cy}" r="26" fill="${f}" stroke="${c}" stroke-width="5" stroke-dasharray="5 3"/><circle cx="${x + 28}" cy="${cy}" r="6" fill="${c}"/>`;
      case "tube": return `<rect x="${x}" y="${cy - 12}" width="64" height="24" rx="5" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "block": return `<rect x="${x}" y="${cy - 23}" width="46" height="46" rx="8" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "pin": return `<rect x="${x}" y="${cy - 5}" width="30" height="10" rx="5" fill="${f}" stroke="${c}" stroke-width="2"/>`;
      case "cap": return `<path d="M${x} ${cy - 16} h20 a6 6 0 0 1 6 6 v20 a6 6 0 0 1 -6 6 h-20 z" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "cone": return `<path d="M${x} ${cy - 32} L${x + 28} ${cy - 18} L${x + 28} ${cy + 18} L${x} ${cy + 32} Z" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      case "wheel": return `<circle cx="${x + 35}" cy="${cy}" r="33" fill="none" stroke="${c}" stroke-width="7"/><circle cx="${x + 35}" cy="${cy}" r="8" fill="${c}"/>`;
    }
    return "";
  }
  // parts : [clé, étiquette courte, forme, couleur?]
  function explode(parts, title) {
    const gap = 14, cy = 112;
    const total = parts.reduce((s, p) => s + W[p[2]], 0) + gap * (parts.length + 1);
    const vw = Math.max(340, total);
    let x = gap, out = "";
    out += `<line x1="4" y1="${cy}" x2="${vw - 4}" y2="${cy}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="8 5"/>`;
    parts.forEach((p, i) => {
      const w = W[p[2]], mid = x + w / 2, up = i % 2 === 0;
      const ly = up ? 30 : 205, ty = up ? 22 : 220;
      out += `<g class="part" data-p="${p[0]}"><rect x="${x - 4}" y="${cy - 55}" width="${w + 8}" height="110" fill="transparent"/>${shape(p[2], x, cy, p[3])}
        <line x1="${mid}" y1="${up ? cy - 52 : cy + 52}" x2="${mid}" y2="${ly}" stroke="var(--mut)" stroke-width="1"/>
        <text x="${Math.max(32, Math.min(vw - 32, mid))}" y="${ty}" fill="var(--txt)" font-size="11" text-anchor="middle">${p[1]}</text></g>`;
      x += w + gap;
    });
    return `<svg viewBox="0 0 ${vw} 232" width="100%">${out}</svg>`;
  }
  // ---------- Schémas de principe (blocs reliés) ----------
  function B(k, x, y, w, h, label, color) {
    return `<g class="part" data-p="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--card2)" stroke="${color || "var(--txt)"}" stroke-width="2.5"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 4}" fill="var(--txt)" font-size="11" text-anchor="middle">${label}</text></g>`;
  }
  const ARW = `<defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--acc)"/></marker></defs>`;
  const P = (d, c, dash) => `<path d="${d}" stroke="${c || "var(--acc)"}" stroke-width="3" fill="none" ${dash ? 'stroke-dasharray="6 4"' : ""} marker-end="url(#ar2)"/>`;
  const W2 = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w || 3}" fill="none"/>`;

  const NEW = {
    courroie: {
      t: "Vue éclatée – transmission par courroie",
      parts: {
        carter: ["Protection de courroie", "Protège des projections et des doigts.", "Pièce d'origine"],
        pav: ["Poulie avant", "Montée en sortie de boîte, souvent derrière le carter primaire.", "Pièce d'origine"],
        courroie: ["Courroie crantée", "Renforcée de fibres : ne jamais la plier à angle vif.", "Réf. via VIN · Gates"],
        par: ["Poulie arrière", "Dents pointues ou creusées = à remplacer avec la courroie.", "Pièce d'origine"],
        axe: ["Axe de roue", "Serrage au couple obligatoire.", "Pièce d'origine"],
        tendeur: ["Tendeurs / excentriques", "Réglage de tension et d'alignement.", "Pièce d'origine"]
      },
      svg: explode([["carter", "Protection", "plate", "var(--info)"], ["pav", "Poulie av.", "gear"], ["courroie", "Courroie", "tube", "var(--acc)"], ["par", "Poulie arr.", "gear"], ["axe", "Axe", "pin"], ["tendeur", "Tendeur", "bolt"]])
    },
    cardan: {
      t: "Vue éclatée – transmission par cardan",
      parts: {
        arbre: ["Arbre de transmission", "Relie la boîte au couple conique, logé dans le bras.", "Pièce d'origine"],
        croisillon: ["Cardan / croisillon", "Jeu ou point dur = à remplacer.", "Pièce d'origine"],
        soufflet: ["Soufflet", "Protège le cardan ; fissuré = eau et poussière.", "Pièce d'origine"],
        conique: ["Couple conique", "Renvoi d'angle arrière, contient l'huile de pont.", "Huile hypoïde (norme du manuel)"],
        remplissage: ["Bouchon de remplissage", "À ouvrir AVANT de vidanger.", "Joint neuf"],
        vidange: ["Bouchon de vidange", "Souvent aimanté.", "Joint neuf"]
      },
      svg: explode([["croisillon", "Croisillon", "block"], ["soufflet", "Soufflet", "cone"], ["arbre", "Arbre", "tube"], ["conique", "Couple conique", "gear", "var(--acc)"], ["remplissage", "Remplissage", "bolt"], ["vidange", "Vidange", "bolt"]])
    },
    culasse: {
      t: "Vue éclatée – culasse et soupapes",
      parts: {
        couvre: ["Couvre-culasse", "Joint neuf à chaque dépose.", "Athena, Centauro"],
        aac: ["Arbre à cames", "Repères de calage obligatoires au remontage.", "Pièce d'origine"],
        godet: ["Poussoir (godet)", "Le jeu se mesure entre la came et ce godet.", "Pièce d'origine"],
        pastille: ["Pastille de réglage", "Épaisseur gravée ; remplacée pour corriger le jeu.", "Kit de pastilles"],
        clavettes: ["Demi-clavettes", "Retiennent la coupelle ; compresseur de ressort nécessaire.", "Pièce d'origine"],
        coupelle: ["Coupelle", "Appui du ressort.", "Pièce d'origine"],
        ressort: ["Ressort de soupape", "Longueur libre à contrôler.", "Pièce d'origine"],
        joint: ["Joint de queue de soupape", "Durci = fumée bleue au lâcher de gaz.", "Athena, Elring"],
        soupape: ["Soupape", "Ne jamais mélanger : chaque soupape reste sur son siège.", "Pièce d'origine"]
      },
      svg: explode([["couvre", "Couvre-cul.", "plate", "var(--info)"], ["aac", "AAC", "gear", "var(--acc)"], ["godet", "Godet", "cap"], ["pastille", "Pastille", "disc", "var(--acc)"], ["clavettes", "Clavettes", "ring"], ["coupelle", "Coupelle", "disc"], ["ressort", "Ressort", "spring"], ["joint", "Joint queue", "ring"], ["soupape", "Soupape", "cone"]])
    },
    embrayage: {
      t: "Vue éclatée – embrayage multidisque à bain d'huile",
      parts: {
        couvercle: ["Couvercle d'embrayage", "Joint neuf ; vis de longueurs différentes à repérer.", "Pièce d'origine"],
        vis: ["Vis de ressorts", "Desserrage et serrage en croix.", "Pièce d'origine"],
        ressorts: ["Ressorts d'embrayage", "Longueur libre mini selon manuel.", "EBC, Barnett"],
        plateau: ["Plateau de pression", "Repères d'alignement à respecter.", "Pièce d'origine"],
        garnis: ["Disques garnis", "Épaisseur mini selon manuel ; tremper les neufs dans l'huile.", "EBC, Newfren, Barnett"],
        lisses: ["Disques lisses (acier)", "Voile maxi selon manuel.", "EBC, Barnett"],
        noix: ["Noix d'embrayage", "Rainures marquées = embrayage qui accroche.", "Pièce d'origine"],
        cloche: ["Cloche", "Encoches dans les créneaux = à-coups.", "Pièce d'origine"]
      },
      svg: explode([["couvercle", "Couvercle", "plate", "var(--info)"], ["vis", "Vis", "bolt"], ["ressorts", "Ressorts", "spring"], ["plateau", "Plateau", "plate"], ["garnis", "Garnis", "disc", "var(--acc)"], ["lisses", "Lisses", "disc"], ["noix", "Noix", "gear"], ["cloche", "Cloche", "cyl"]])
    },
    distribution: {
      t: "Schéma – distribution par chaîne",
      parts: {
        paac: ["Pignons d'arbres à cames", "Repères alignés au PMH.", "Pièce d'origine"],
        chaine: ["Chaîne de distribution", "Allongée = calage décalé, bruit.", "Regina, DID"],
        guide: ["Guide fixe", "Rainures profondes ou morceaux manquants = à changer.", "Pièce d'origine"],
        patin: ["Patin tendeur", "Appuyé par le tendeur sur le brin mou.", "Pièce d'origine"],
        tendeur: ["Tendeur", "Automatique à cliquet ou hydraulique.", "Pièce d'origine"],
        pvilo: ["Pignon de vilebrequin", "Repère de calage sur le volant ou le pignon.", "Pièce d'origine"]
      },
      svg: `<svg viewBox="0 0 340 240" width="100%">
        <g class="part" data-p="paac"><circle cx="110" cy="45" r="26" fill="var(--card2)" stroke="var(--acc)" stroke-width="4" stroke-dasharray="5 3"/><circle cx="230" cy="45" r="26" fill="var(--card2)" stroke="var(--acc)" stroke-width="4" stroke-dasharray="5 3"/><text x="170" y="20" fill="var(--txt)" font-size="11" text-anchor="middle">Pignons AAC</text></g>
        <g class="part" data-p="pvilo"><circle cx="170" cy="200" r="16" fill="var(--card2)" stroke="var(--acc)" stroke-width="4" stroke-dasharray="4 3"/><text x="200" y="228" fill="var(--txt)" font-size="11">Pignon vilo</text></g>
        <g class="part" data-p="chaine"><path d="M84 45 L154 200 M256 45 L186 200 M110 19 L230 19" stroke="transparent" stroke-width="18" fill="none"/><path d="M84 45 L154 200 M256 45 L186 200 M110 19 L230 19" stroke="var(--txt)" stroke-width="4" stroke-dasharray="7 3" fill="none"/></g>
        <g class="part" data-p="guide"><path d="M268 60 L200 185" stroke="var(--mut)" stroke-width="10" stroke-linecap="round"/><text x="250" y="150" fill="var(--txt)" font-size="11">Guide</text></g>
        <g class="part" data-p="patin"><path d="M70 60 Q100 130 140 185" stroke="var(--warn)" stroke-width="10" fill="none" stroke-linecap="round"/><text x="20" y="150" fill="var(--txt)" font-size="11">Patin</text></g>
        <g class="part" data-p="tendeur"><rect x="22" y="95" width="46" height="20" rx="4" fill="var(--card2)" stroke="var(--info)" stroke-width="3"/><text x="45" y="88" fill="var(--txt)" font-size="11" text-anchor="middle">Tendeur</text></g></svg>`
    },
    moteur4t: {
      t: "Vue éclatée – équipage mobile 4 temps",
      parts: {
        segments: ["Segments", "Coup de feu, étanchéité, racleur d'huile. Repère vers le haut.", "Pièce d'origine / Athena"],
        piston: ["Piston", "Jeu piston/cylindre selon manuel.", "Wössner, Vertex, Athena"],
        axe: ["Axe de piston", "Usure et jeu dans le pied de bielle.", "Pièce d'origine"],
        circlips: ["Circlips", "Toujours neufs.", "Pièce d'origine"],
        bielle: ["Bielle", "Vis souvent à usage unique.", "Pièce d'origine"],
        coussinets: ["Coussinets", "Choisis selon les classes couleur du manuel.", "Pièce d'origine"],
        vilo: ["Vilebrequin", "Faux-rond et portées à contrôler.", "Pièce d'origine"]
      },
      svg: explode([["segments", "Segments", "ring", "var(--acc)"], ["piston", "Piston", "cyl"], ["circlips", "Circlip", "ring"], ["axe", "Axe", "pin"], ["bielle", "Bielle", "tube"], ["coussinets", "Coussinets", "disc", "var(--acc)"], ["vilo", "Vilebrequin", "gear"]])
    },
    moteur2t: {
      t: "Vue éclatée – haut moteur 2 temps",
      parts: {
        culasse: ["Culasse", "Écrous serrés en croix.", "Pièce d'origine"],
        jcul: ["Joint de culasse", "Neuf à chaque remontage.", "Athena"],
        cylindre: ["Cylindre", "Alésage et état du revêtement à contrôler.", "Pièce d'origine / réalésage"],
        segments: ["Segment(s)", "Coupe placée autour de l'ergot de la gorge.", "Vertex, Wössner"],
        piston: ["Piston", "Flèche vers l'échappement.", "Vertex, Wössner, Wiseco"],
        axe: ["Axe", "Huilé au montage.", "Fourni avec le piston"],
        circlips: ["Circlips", "Neufs, ouverture opposée à l'encoche.", "Fournis avec le piston"],
        cage: ["Cage à aiguilles", "Pied de bielle, neuve à chaque piston.", "Pièce d'origine"],
        embase: ["Joint d'embase", "Épaisseur = réglage du squish.", "Athena"]
      },
      svg: explode([["culasse", "Culasse", "plate"], ["jcul", "Joint cul.", "ring", "var(--acc)"], ["cylindre", "Cylindre", "cyl"], ["segments", "Segment", "ring", "var(--acc)"], ["piston", "Piston", "cyl"], ["axe", "Axe", "pin"], ["circlips", "Circlip", "ring"], ["cage", "Cage", "disc"], ["embase", "Embase", "ring", "var(--acc)"]])
    },
    allumage: {
      t: "Schéma – allumage électronique",
      parts: {
        bougie: ["Bougie", "Indice thermique exact ; lecture de la couleur.", "NGK, Denso"],
        anti: ["Antiparasite / capuchon", "Fissuré = ratés sous la pluie.", "NGK"],
        bobine: ["Bobine (ou bobine crayon)", "Résistances primaire/secondaire au multimètre.", "Pièce d'origine"],
        capteur: ["Capteur vilebrequin (pick-up)", "Donne la position du moteur au calculateur.", "Pièce d'origine"],
        ecu: ["Calculateur (ECU / CDI)", "Calcule l'avance et commande la bobine.", "Pièce d'origine"],
        contacteurs: ["Contacteurs de sécurité", "Béquille, point mort, embrayage : coupent l'allumage.", "Pièce d'origine"]
      },
      svg: `<svg viewBox="0 0 340 230" width="100%">${ARW}
        ${B("capteur", 10, 150, 90, 40, "Capteur vilo")}${B("contacteurs", 10, 30, 90, 40, "Sécurités")}${B("ecu", 130, 90, 80, 46, "ECU / CDI", "var(--info)")}
        ${B("bobine", 240, 90, 80, 46, "Bobine")}${B("anti", 240, 160, 80, 28, "Antiparasite")}
        <g class="part" data-p="bougie"><rect x="268" y="196" width="24" height="30" rx="4" fill="var(--card2)" stroke="var(--acc)" stroke-width="3"/><text x="230" y="215" fill="var(--txt)" font-size="11" text-anchor="end">Bougie</text></g>
        ${P("M100 170 L130 125")}${P("M100 50 L130 100")}${P("M210 113 L240 113")}${P("M280 136 L280 160")}${P("M280 188 L280 196")}</svg>`
    },
    carbu: {
      t: "Vue éclatée – carburateur à boisseau",
      parts: {
        boisseau: ["Boisseau / membrane", "Membrane percée = trous à l'accélération.", "Pièce d'origine"],
        aiguille: ["Aiguille + clip", "Position du clip = richesse à mi-ouverture.", "Dynojet, Keyster"],
        vis: ["Vis de richesse", "Nombre de tours à noter avant démontage.", "Kit Keyster"],
        gicleur_r: ["Gicleur de ralenti", "Très fin, se bouche en premier.", "Keyster, Dynojet"],
        gicleur_p: ["Gicleur principal", "Richesse à pleine ouverture.", "Keyster, Dynojet"],
        pointeau: ["Pointeau", "Usé = débordement d'essence.", "Kit Keyster"],
        flotteur: ["Flotteur", "Hauteur réglée par la languette.", "Pièce d'origine"],
        cuve: ["Cuve", "Vidange par la vis du bas ; joint neuf.", "Kit Keyster"]
      },
      svg: explode([["boisseau", "Boisseau", "cyl"], ["aiguille", "Aiguille", "pin", "var(--acc)"], ["vis", "Vis rich.", "bolt"], ["gicleur_r", "Gicl. ralenti", "bolt", "var(--acc)"], ["gicleur_p", "Gicl. princ.", "bolt", "var(--acc)"], ["pointeau", "Pointeau", "cone"], ["flotteur", "Flotteur", "block"], ["cuve", "Cuve", "cap"]])
    },
    airbox: {
      t: "Vue éclatée – boîte à air",
      parts: {
        couvercle: ["Couvercle", "Vis à ne pas trop serrer (plastique).", "Pièce d'origine"],
        filtre: ["Filtre à air", "Papier = remplacement ; mousse/coton = nettoyage + huile.", "Hiflofiltro, K&N, BMC, Twin Air"],
        joint: ["Joint du filtre", "Doit porter sur tout le pourtour.", "Fourni avec le filtre"],
        boite: ["Boîte à air", "À aspirer, sans rien faire tomber dans les cornets.", "Pièce d'origine"],
        cornets: ["Cornets d'admission", "Mènent aux carburateurs / papillons.", "Pièce d'origine"]
      },
      svg: explode([["couvercle", "Couvercle", "plate", "var(--info)"], ["filtre", "Filtre", "block", "var(--acc)"], ["joint", "Joint", "ring"], ["boite", "Boîte", "cyl"], ["cornets", "Cornets", "cone"]])
    },
    fourche: {
      t: "Vue éclatée – tube de fourche conventionnelle",
      parts: {
        bouchon: ["Bouchon de fourche", "Ressort en tension dessous.", "Pièce d'origine"],
        ressort: ["Ressort", "Longueur libre à contrôler.", "Wilbers, Hyperpro"],
        tube: ["Tube plongeur", "Rayure ou piqûre = joint qui fuit à nouveau.", "Pièce d'origine / rechromage"],
        cache: ["Cache-poussière", "Protège le joint spi.", "SKF, Athena"],
        circlip: ["Circlip", "Retient le joint spi.", "Pièce d'origine"],
        spi: ["Joint spi", "Lèvres à protéger au montage.", "SKF, Athena, All Balls"],
        bagues: ["Bagues de friction", "Revêtement usé = remplacement.", "All Balls"],
        fourreau: ["Fourreau", "Contient l'huile de fourche.", "Pièce d'origine"]
      },
      svg: explode([["bouchon", "Bouchon", "cap"], ["ressort", "Ressort", "spring"], ["tube", "Tube", "tube"], ["cache", "Cache-pous.", "ring"], ["circlip", "Circlip", "ring"], ["spi", "Joint spi", "ring", "var(--acc)"], ["bagues", "Bagues", "disc"], ["fourreau", "Fourreau", "cyl"]])
    },
    amorto: {
      t: "Vue éclatée – amortisseur arrière",
      parts: {
        chape: ["Chape supérieure", "Fixation au cadre.", "Pièce d'origine"],
        bague: ["Bague de précharge", "Visser = moins d'enfoncement.", "Clé à ergot"],
        ressort: ["Ressort", "Raideur adaptée au poids du pilote.", "Wilbers, Hyperpro, Öhlins"],
        corps: ["Corps d'amortisseur", "Fuite d'huile = révision.", "Pièce d'origine"],
        reservoir: ["Réservoir / compression", "Molette de compression sur certains modèles.", "Pièce d'origine"],
        molette: ["Molette de détente", "Compter les clics depuis la butée.", "Pièce d'origine"]
      },
      svg: explode([["chape", "Chape", "block"], ["bague", "Précharge", "ring", "var(--acc)"], ["ressort", "Ressort", "spring"], ["corps", "Corps", "tube"], ["reservoir", "Réservoir", "cyl"], ["molette", "Détente", "bolt", "var(--acc)"]])
    },
    roue: {
      t: "Vue éclatée – moyeu et roulements de roue",
      parts: {
        axe: ["Axe de roue", "Graisse fine, serrage au couple.", "Pièce d'origine"],
        entretoise_ext: ["Entretoise extérieure", "Noter le côté.", "Pièce d'origine"],
        joint: ["Joint spi de roue", "Neuf, graissé.", "SKF, All Balls"],
        roul1: ["Roulement côté 1", "Frapper sur la bague extérieure uniquement.", "SKF, All Balls"],
        entretoise: ["Entretoise interne", "Indispensable entre les deux roulements.", "Pièce d'origine"],
        roul2: ["Roulement côté 2", "Posé jusqu'au contact de l'entretoise.", "SKF, All Balls"],
        moyeu: ["Moyeu", "Logements propres, sans bavure.", "—"]
      },
      svg: explode([["axe", "Axe", "tube"], ["entretoise_ext", "Entretoise", "pin"], ["joint", "Joint", "ring"], ["roul1", "Roulement", "disc", "var(--acc)"], ["entretoise", "Entr. int.", "pin"], ["roul2", "Roulement", "disc", "var(--acc)"], ["moyeu", "Moyeu", "wheel"]])
    },
    direction: {
      t: "Vue éclatée – colonne de direction",
      parts: {
        ecrou: ["Écrou à ergot", "Règle la précharge des roulements.", "Pièce d'origine"],
        tesup: ["Té supérieur", "Écrou de colonne au couple.", "Pièce d'origine"],
        roulh: ["Roulement supérieur", "Conique recommandé.", "All Balls, SKF"],
        cuv: ["Cuvettes (cadre)", "Chassées et posées bien droit.", "Fournies avec le kit"],
        roulb: ["Roulement inférieur", "Bien graissé.", "All Balls, SKF"],
        teinf: ["Té inférieur + colonne", "Porte les tubes de fourche.", "Pièce d'origine"]
      },
      svg: explode([["tesup", "Té sup.", "plate"], ["ecrou", "Écrou", "ring", "var(--acc)"], ["roulh", "Roul. haut", "cone", "var(--acc)"], ["cuv", "Cuvettes", "ring"], ["roulb", "Roul. bas", "cone", "var(--acc)"], ["teinf", "Té inf.", "tube"]])
    },
    refroidissement: {
      t: "Schéma – circuit de refroidissement liquide",
      parts: {
        radiateur: ["Radiateur", "Ailettes à redresser, pas de nettoyeur haute pression de près.", "Pièce d'origine"],
        bouchon: ["Bouchon de radiateur", "Ne jamais ouvrir à chaud. Joint à contrôler.", "Pièce d'origine"],
        vase: ["Vase d'expansion", "Niveau entre MIN et MAX moteur froid.", "Pièce d'origine"],
        thermostat: ["Thermostat", "S'ouvre à la température gravée.", "Pièce d'origine"],
        pompe: ["Pompe à eau", "Fuite au trou témoin = joint mécanique usé. Vis de vidange souvent ici.", "Athena, Tourmax"],
        ventilo: ["Ventilateur", "Doit se déclencher au ralenti quand le moteur chauffe.", "Pièce d'origine"],
        sonde: ["Sonde de température", "Commande le ventilateur et l'indicateur.", "Pièce d'origine"],
        durites: ["Durites", "Fissures, gonflement, colliers.", "Samco (silicone)"]
      },
      svg: `<svg viewBox="0 0 340 240" width="100%">${ARW}
        ${B("radiateur", 230, 40, 95, 120, "Radiateur", "var(--info)")}${B("ventilo", 245, 170, 66, 26, "Ventilateur")}
        ${B("bouchon", 250, 8, 55, 24, "Bouchon")}${B("vase", 160, 190, 70, 34, "Vase")}
        ${B("thermostat", 110, 30, 80, 32, "Thermostat")}${B("pompe", 20, 160, 80, 40, "Pompe à eau")}
        <g class="part" data-p="moteur_bloc"><rect x="20" y="70" width="80" height="70" rx="10" fill="rgba(255,122,26,.12)" stroke="var(--acc)" stroke-width="2"/><text x="60" y="110" fill="var(--txt)" font-size="11" text-anchor="middle">Moteur</text></g>
        ${B("sonde", 110, 90, 70, 26, "Sonde t°")}
        <g class="part" data-p="durites">${W2("M60 70 L60 46 L110 46", "transparent", 16)}${P("M60 70 L60 46 L106 46")}${P("M190 46 L226 60")}${W2("M277 160 L277 230 L60 230 L60 204", "transparent", 16)}${P("M277 200 L277 230 L60 230 L60 204", "var(--info)")}${P("M60 160 L60 144")}</g>
        ${W2("M195 190 L250 150", "var(--mut)", 2)}${W2("M100 103 L110 103", "var(--mut)", 2)}</svg>`
    },
    accessoire: {
      t: "Schéma électrique – accessoire 12 V via relais",
      parts: {
        batt: ["Batterie 12 V", "Débrancher (–) en premier avant tout câblage.", "—"],
        fusible: ["Fusible", "Au plus près de la batterie. Calibre selon câble/accessoire.", "Porte-fusible étanche"],
        relais: ["Relais 12 V", "85/86 = bobine (commande) ; 30/87 = puissance.", "Relais automobile standard"],
        apc: ["+ après contact", "Feu de position, prise accessoire ou adaptateur CAN-bus.", "Selon modèle"],
        usb: ["Accessoire (USB, poignées…)", "Câble loin de l'échappement et sans tension au braquage.", "—"],
        masse: ["Masse", "Cosse sertie sur un point de masse propre ou la borne (–).", "—"]
      },
      svg: `<svg viewBox="0 0 340 230" width="100%">
        ${B("batt", 10, 90, 70, 50, "Batterie", "var(--txt)")}${B("fusible", 105, 30, 60, 28, "Fusible", "var(--warn)")}${B("relais", 190, 80, 70, 60, "Relais")}
        ${B("apc", 190, 10, 90, 30, "+ après contact")}${B("usb", 270, 160, 64, 40, "USB")}
        <g class="part" data-p="masse"><path d="M45 140 V200 H235 V140 M235 200 H302 V200" stroke="#34c759" stroke-width="3" fill="none"/><text x="140" y="218" fill="#34c759" font-size="11" text-anchor="middle">Masse (–)</text></g>
        ${W2("M45 90 V44 H105", "#ff3b30")}${W2("M165 44 H205 V80", "#ff3b30")}${W2("M260 110 H302 V160", "#ff3b30")}${W2("M235 40 V80", "#ffd60a", 2)}
        <text x="270" y="105" fill="var(--mut)" font-size="10">87</text><text x="208" y="76" fill="var(--mut)" font-size="10">30</text><text x="238" y="76" fill="var(--mut)" font-size="10">86</text>
        <text x="10" y="20" fill="#ff3b30" font-size="11">■ +12 V</text><text x="10" y="36" fill="#ffd60a" font-size="11">■ commande</text></svg>`
    },
    bagagerie: {
      t: "Schéma – supports de bagagerie",
      parts: {
        platine: ["Platine de top-case", "Charge maximale gravée.", "Givi, SHAD (spécifique)"],
        supports: ["Supports / bras", "Spécifiques au modèle et à l'année.", "Givi, SHAD, SW-Motech"],
        visb: ["Visserie", "Couple de la notice, frein-filet si indiqué ; resserrer après 100 km.", "Fournie"],
        topcase: ["Top-case", "Pour le léger : il éloigne la charge du centre de gravité.", "—"],
        sacoches: ["Sacoches latérales", "Dégagement de l'échappement et de la roue à contrôler.", "—"]
      },
      svg: `<svg viewBox="0 0 340 230" width="100%">
        <path d="M40 170 L120 120 L230 120 L300 170" stroke="var(--mut)" stroke-width="5" fill="none"/><circle cx="60" cy="185" r="30" fill="none" stroke="var(--mut)" stroke-width="6"/><circle cx="290" cy="185" r="30" fill="none" stroke="var(--mut)" stroke-width="6"/>
        ${B("topcase", 30, 20, 90, 55, "Top-case", "var(--acc)")}${B("platine", 35, 82, 80, 14, "", "var(--info)")}<text x="128" y="94" fill="var(--txt)" font-size="11">Platine</text>
        ${B("supports", 60, 100, 70, 16, "")}<text x="138" y="114" fill="var(--txt)" font-size="11">Supports</text>
        ${B("sacoches", 150, 135, 70, 44, "Sacoche")}
        <g class="part" data-p="visb"><circle cx="72" cy="108" r="5" fill="var(--warn)"/><circle cx="118" cy="108" r="5" fill="var(--warn)"/><text x="200" y="40" fill="var(--warn)" font-size="11">● Visserie</text></g></svg>`
    }
  };
  Object.assign(SCHEMAS, NEW);
})();
