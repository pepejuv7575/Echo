/* MotoMeca Pro – vidéo guidée, plan d'entretien détaillé, export PDF, photos du carnet. */
"use strict";

/* ================= Plan d'entretien : détails ================= */
const MAINT_HOW = {
  huile: ["Vidange + filtre neuf, huile à la norme du manuel (JASO MA/MA2). Entre deux vidanges, contrôlez le niveau toutes les 2–3 sorties.", "vidange"],
  chaine: ["Nettoyez puis graissez la chaîne tiède, moteur coupé, roue tournée à la main. Après chaque sortie sous la pluie.", "tension"],
  tension: ["Flèche au point le plus tendu, alignement des repères.", "tension"],
  pneus: ["Pression à froid (manuel ou étiquette), témoins d'usure, coupures, hernies, âge (code DOT : un pneu de plus de 5–6 ans se contrôle de près).", null],
  plaquettes: ["Épaisseur de garniture et rainure témoin ; épaisseur mini des disques.", "plaquettes"],
  liqfrein: ["Remplacement complet par purge, liquide DOT indiqué sur le bocal.", "purge"],
  liqref: ["Vidange, remplissage avec liquide préconisé, purge de l'air.", "liquide"],
  filtreair: ["Contrôle, remplacement (papier) ou nettoyage + huile (mousse/coton). Bien plus souvent en tout-terrain.", "filtreair"],
  bougies: ["Remplacement à la bonne référence, couple de serrage, moteur froid.", "bougies"],
  soupapes: ["Contrôle du jeu à froid, réglage si hors tolérance. Intervalle très variable selon moteur : vérifiez le manuel.", "soupapes"],
  fourche: ["Vidange d'huile de fourche (et joints spi si fuite).", "spi"],
  batterie: ["Tension au repos, cosses propres, chargeur de maintien en hiver.", "batterie"],
  cables: ["Jeu au levier d'embrayage et à la poignée de gaz, retour automatique des gaz, graissage des câbles et articulations.", "embrayage"],
  roulements: ["Jeu de direction et de roues, roue décollée. Point dur ou jeu = remplacement.", "roulroue"],
  cardanhuile: ["Vidange de l'huile du couple conique.", "cardan"],
  serrages: ["Visserie principale (axes, étriers, guidon, échappement), éclairage, klaxon, feu stop.", null]
};
MAINT.push(
  { id: "cables", t: "Câbles, commandes et graissage", km: 6000, mois: 12 },
  { id: "serrages", t: "Contrôle des serrages et de l'éclairage", km: 6000, mois: 12 },
  { id: "roulements", t: "Roulements de roue et de direction (contrôle)", km: 12000, mois: 12, fiche: "roulroue" },
  { id: "cardanhuile", t: "Huile du couple conique (cardan)", km: 24000, mois: 24, fiche: "cardan", onlyShaft: true }
);
MAINT.forEach((x) => { const h = MAINT_HOW[x.id]; if (h) { x.how = h[0]; if (h[1] && !x.fiche) x.fiche = h[1]; } });
// La fonction de filtrage d'app.js ne connaît pas « onlyShaft » : on l'étend
const _itemsFor = itemsFor;
itemsFor = function (m) { return _itemsFor(m).filter((x) => !(x.onlyShaft && m.tr !== "cardan")); };

const RODAGE = ["Vidange huile moteur + filtre", "Contrôle et réglage de la tension de chaîne / courroie", "Contrôle des serrages (axes, étriers, guidon, échappement)",
  "Jeu des câbles de gaz et d'embrayage", "Niveaux (frein, refroidissement)", "Pression et état des pneus", "Lecture des codes défaut (si équipée)"];

function planDetailHtml(m, forPrint) {
  const items = itemsFor(m);
  const regular = items.filter((x) => x.km && x.km < 5000);
  const kmItems = items.filter((x) => x.km >= 5000);
  const timeOnly = items.filter((x) => !x.km && x.mois);
  const set = new Set();
  kmItems.forEach((x) => { for (let k = x.km; k <= 48000; k += x.km) set.add(k); });
  const miles = [...set].sort((a, b) => a - b);
  const next = miles.find((k) => k > m.km);
  const itemLine = (x) => forPrint ? `<li>${esc(x.t)}${x.how ? ` – <span class="mut">${esc(x.how)}</span>` : ""}</li>`
    : `<details class="card" style="margin:6px 0;padding:10px 12px"><summary><b>${esc(x.t)}</b></summary><p class="small">${esc(x.how || "")}</p>
      ${x.fiche && FICHES[x.fiche] ? `<a class="btn sm" href="#/fiche/${x.fiche}">📄 Fiche</a><a class="btn sec sm" href="#/video/${x.fiche}">▶ Vidéo guidée</a>` : ""}
      <button class="btn sec sm" onclick="addEntry('${x.id}')">✔ Fait</button></details>`;
  const wrap = (arr) => forPrint ? `<ul class="small">${arr.map(itemLine).join("")}</ul>` : arr.map(itemLine).join("");
  return `
    ${forPrint ? "" : `<div class="infobox small">Plan complet de votre <b>${esc(motoName(m))}</b> (${Number(m.km).toLocaleString("fr-FR")} km), jusqu'à 48 000 km. Intervalles génériques : le manuel constructeur prime. Touchez une opération pour le détail.</div>
    <a class="btn sec sm" href="#/imprimer/plan">📄 Plan en PDF</a>`}
    <h3>🏁 Révision de fin de rodage (≈ 1 000 km)</h3>
    <div class="card small" style="${m.km > 1500 ? "opacity:.6" : ""}"><ul>${RODAGE.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>
    <h3>🔁 Contrôles réguliers</h3>${wrap(regular)}
    <h3>🛣️ Par kilométrage</h3>
    ${miles.map((k) => {
      const ops = kmItems.filter((x) => k % x.km === 0);
      const isNext = k === next, past = k <= m.km;
      return `<div class="card" style="${isNext ? "border-color:var(--acc);box-shadow:0 0 0 2px var(--acc) inset;" : ""}${past && !forPrint ? "opacity:.55;" : ""}">
        <div class="row"><b style="font-size:1.1em">${k.toLocaleString("fr-FR")} km</b>${isNext ? `<span class="badge b-warn" style="flex:0 0 auto">Prochaine étape</span>` : past ? `<span class="badge" style="flex:0 0 auto">Passé</span>` : ""}</div>
        ${wrap(ops)}</div>`;
    }).join("")}
    <h3>📅 Selon le temps (même sans rouler)</h3>${wrap(timeOnly.concat(items.filter((x) => x.km && x.mois >= 12 && x.km >= 5000).map((x) => Object.assign({}, x, { t: x.t + ` (au plus tard tous les ${x.mois} mois)` }))))}`;
}

/* ================= Photos du carnet ================= */
function shrinkImage(file, cb) {
  const fr = new FileReader();
  fr.onerror = () => cb(null);
  fr.onload = () => {
    const img = new Image();
    img.onerror = () => cb(null);
    img.onload = () => {
      const max = 1000, k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      try { cb(c.toDataURL("image/jpeg", 0.6)); } catch (e) { cb(null); }
    };
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
function showPhoto(id) {
  const c = S.carnet.find((x) => x.id === id); if (!c || !c.photo) return;
  modal(`<img src="${c.photo}" style="width:100%;border-radius:12px"><button class="btn sec" onclick="closeModal()">Fermer</button>`);
}

/* ================= Vidéo guidée ================= */
function ttsText(t) {
  return String(t).replace(/≈/g, "environ ").replace(/N·m/g, " newtons mètre").replace(/(\d),(\d)/g, "$1 virgule $2").replace(/(\d)\s*–\s*(\d)/g, "$1 à $2")
    .replace(/°C/g, " degrés").replace(/\bPMH\b/g, "point mort haut").replace(/\bAAC\b/g, "arbre à cames").replace(/\bmm\b/g, "millimètres").replace(/\bkm\b/g, "kilomètres");
}
function stepDur(s, rate) { const w = (s.t + " " + s.d).split(/\s+/).length; return (Math.max(6, w * 0.42) / (rate || 1)) + 1.2; }
function fmtDur(sec) { sec = Math.round(sec); return Math.floor(sec / 60) + " min " + String(sec % 60).padStart(2, "0") + " s"; }

function stepVisual(f, s, big) {
  if (s.ill && ILL[s.ill]) return `<div class="vp-ill">${ILL[s.ill]}</div>`;
  const sc = SCHEMAS[f.schema];
  return sc ? sc.svg : `<div style="font-size:4em;text-align:center">🔧</div>`;
}

function videoTabHtml(id) {
  const f = FICHES[id], m = curMoto();
  const total = f.steps.reduce((a, s) => a + stepDur(s, 1), 0);
  const q = encodeURIComponent((m ? motoName(m) + " " : "moto ") + f.video);
  return `<a href="#/video/${id}" class="card" style="display:block;position:relative;text-decoration:none;color:var(--txt);padding:0;overflow:hidden">
      <div style="opacity:.45;padding:10px">${SCHEMAS[f.schema] ? SCHEMAS[f.schema].svg : ""}</div>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
        <div style="width:84px;height:84px;border-radius:50%;background:var(--acc);display:flex;align-items:center;justify-content:center;font-size:2.4em;color:#111">▶</div>
        <b style="background:var(--bg);padding:3px 10px;border-radius:8px">Vidéo guidée · ${fmtDur(total)}</b></div></a>
    <p class="small mut">Lecture animée étape par étape : la pièce concernée s'anime sur la vue éclatée, une voix off lit les consignes, avec sous-titres, ralenti, boucle et chapitres. Fonctionne sans internet.</p>
    <h3>Chapitres</h3>
    <div class="list">${f.steps.map((s, i) => `<a href="#/video/${id}/${i}"><span class="badge">${i + 1}</span><span class="grow">${esc(s.t)}</span><span class="small mut">${Math.round(stepDur(s, 1))} s</span></a>`).join("")}</div>
    <a class="btn sec" href="https://www.youtube.com/results?search_query=${q}">▶ Compléter avec des vidéos YouTube (internet)</a>`;
}

let VP = null;
route(/^\/video\/([^/]+)(?:\/(\d+))?$/, (id, n) => {
  const f = FICHES[id]; if (!f) return "<p>Vidéo introuvable.</p>";
  F = { id, tab: "video", cur: 0, handsfree: false };
  setTitle(f.t);
  setTimeout(() => { drawFiche(); openPlayer(id, Math.min(f.steps.length - 1, +n || 0)); }, 0);
  return `<div id="ficheBox"></div>`;
}, "fiches");
window.addEventListener("hashchange", () => closePlayer());

function openPlayer(id, start) {
  closePlayer();
  const f = FICHES[id];
  VP = { id, i: start, playing: true, rate: S.vpRate || 1, loop: false, voice: S.vpVoice !== false, seq: 0, timers: [], raf: 0 };
  const el = document.createElement("div");
  el.id = "vp";
  el.innerHTML = `
    <div class="vp-top"><button class="icon-btn" onclick="history.back()" aria-label="Fermer">✕</button>
      <div class="vp-title">${esc(f.t)}</div><span id="vpStep" class="badge"></span></div>
    <div class="vp-stage" onclick="vpToggle()"><div id="vpVis" class="vp-vis"></div><div id="vpPart" class="vp-part"></div><div id="vpPauseIco" class="vp-pause hidden">❚❚</div></div>
    <div class="vp-sub" id="vpSub"></div>
    <div class="vp-prog" id="vpProg">${f.steps.map((_, k) => `<div class="seg" onclick="vpGo(${k})"><div></div></div>`).join("")}</div>
    <div class="vp-ctrl">
      <button onclick="vpGo(VP.i-1)" aria-label="Précédent">⏮</button>
      <button id="vpPlay" class="main" onclick="vpToggle()" aria-label="Lecture">❚❚</button>
      <button onclick="vpGo(VP.i+1)" aria-label="Suivant">⏭</button>
      <button id="vpLoop" onclick="vpLoop()" aria-label="Boucle">🔁</button>
      <button id="vpRate" onclick="vpRate()" aria-label="Vitesse"></button>
      <button id="vpVoice" onclick="vpVoice()" aria-label="Voix"></button>
    </div>
    <div class="vp-chap" id="vpChap">${f.steps.map((s, k) => `<button onclick="vpGo(${k})"><span class="badge">${k + 1}</span> ${esc(s.t)}</button>`).join("")}</div>`;
  document.body.appendChild(el);
  if (N) N.keepScreenOn(true);
  vpButtons();
  vpShow(start);
}
function closePlayer() {
  if (!VP) return;
  vpClear(); if (N) { N.stopSpeaking(); N.keepScreenOn(false); }
  const el = document.getElementById("vp"); if (el) el.remove();
  VP = null;
}
function vpClear() { if (!VP) return; VP.timers.forEach((t) => clearTimeout(t)); VP.timers = []; cancelAnimationFrame(VP.raf); VP.seq++; }
function vpButtons() {
  if (!VP) return;
  $("#vpPlay").textContent = VP.playing ? "❚❚" : "▶";
  $("#vpRate").textContent = VP.rate + "×";
  $("#vpVoice").textContent = VP.voice ? "🔊" : "🔇";
  $("#vpLoop").classList.toggle("on", VP.loop);
  $("#vpPauseIco").classList.toggle("hidden", VP.playing);
}
function vpShow(i) {
  const f = FICHES[VP.id], n = f.steps.length;
  if (i < 0) i = 0;
  if (i >= n) { vpEnd(); return; }
  vpClear();
  VP.i = i;
  const s = f.steps[i];
  $("#vpStep").textContent = `Étape ${i + 1} / ${n}`;
  const vis = $("#vpVis");
  vis.classList.remove("kb"); void vis.offsetWidth; vis.classList.add("kb");
  vis.innerHTML = stepVisual(f, s);
  let partName = "";
  const sc = SCHEMAS[f.schema];
  if (!s.ill && s.hp && sc) {
    vis.querySelectorAll(".part").forEach((g) => g.classList.add(g.dataset.p === s.hp ? "hl" : "dim"));
    partName = sc.parts[s.hp] ? sc.parts[s.hp][0] : "";
  }
  $("#vpPart").innerHTML = partName ? `🔧 ${esc(partName)}` : "";
  $("#vpPart").classList.toggle("hidden", !partName);
  $("#vpSub").innerHTML = `<b>${i + 1}. ${esc(s.t)}</b><br>${esc(s.d)}`;
  document.querySelectorAll("#vpProg .seg").forEach((g, k) => { g.firstChild.style.width = k < i ? "100%" : "0%"; g.classList.toggle("cur", k === i); });
  document.querySelectorAll("#vpChap button").forEach((b, k) => b.classList.toggle("on", k === i));
  const cb = document.querySelectorAll("#vpChap button")[i]; if (cb) cb.scrollIntoView({ block: "nearest", inline: "center" });
  if (VP.playing) vpPlayStep();
}
function vpPlayStep() {
  const f = FICHES[VP.id], s = f.steps[VP.i];
  const dur = stepDur(s, VP.rate) * 1000;
  const useVoice = VP.voice && N && N.speakId;
  const seq = ++VP.seq, t0 = performance.now();
  VP.t0 = t0; VP.dur = dur;
  if (useVoice) {
    if (N.setRate) N.setRate(VP.rate);
    N.speakId(ttsText(`Étape ${VP.i + 1}. ${s.t}. ${s.d}`), "vp" + seq);
    VP.timers.push(setTimeout(() => { if (VP && VP.seq === seq) vpNext(); }, dur * 2.5)); // sécurité si la voix ne répond pas
  } else {
    VP.timers.push(setTimeout(() => { if (VP && VP.seq === seq) vpNext(); }, dur));
  }
  const seg = document.querySelectorAll("#vpProg .seg")[VP.i];
  const tick = () => {
    if (!VP || VP.seq !== seq) return;
    const fr = Math.min((performance.now() - t0) / dur, useVoice ? 0.97 : 1);
    if (seg) seg.firstChild.style.width = (fr * 100) + "%";
    VP.raf = requestAnimationFrame(tick);
  };
  VP.raf = requestAnimationFrame(tick);
}
window.onSpeechDone = function (id) {
  if (!VP || !VP.playing) return;
  const seq = VP.seq;
  if (id === "novoice") { // pas de voix française installée : on avance au rythme de lecture estimé
    VP.voice = false; vpButtons();
    VP.timers.push(setTimeout(() => { if (VP && VP.seq === seq) vpNext(); }, Math.max(0, VP.dur - (performance.now() - VP.t0))));
    return;
  }
  if (id !== "vp" + VP.seq) return;
  const seg = document.querySelectorAll("#vpProg .seg")[VP.i]; if (seg) seg.firstChild.style.width = "100%";
  VP.timers.push(setTimeout(() => { if (VP && VP.seq === seq) vpNext(); }, 900));
};
function vpNext() { if (!VP) return; vib(15); if (VP.loop) vpShow(VP.i); else vpShow(VP.i + 1); }
function vpGo(i) { if (!VP) return; if (i >= FICHES[VP.id].steps.length) i = FICHES[VP.id].steps.length - 1; vpShow(i); }
function vpToggle() {
  if (!VP) return;
  if ($("#vpVis .vp-end")) return;
  VP.playing = !VP.playing;
  if (VP.playing) vpShow(VP.i); else { vpClear(); if (N) N.stopSpeaking(); }
  vpButtons();
}
function vpLoop() { VP.loop = !VP.loop; vpButtons(); }
function vpRate() { const r = [0.75, 1, 1.25, 1.5]; VP.rate = r[(r.indexOf(VP.rate) + 1) % r.length]; S.vpRate = VP.rate; save(); vpButtons(); if (VP.playing) vpShow(VP.i); }
function vpVoice() { VP.voice = !VP.voice; S.vpVoice = VP.voice; save(); if (!VP.voice && N) N.stopSpeaking(); vpButtons(); if (VP.playing) vpShow(VP.i); }
function vpEnd() {
  vpClear(); VP.playing = false; vpButtons(); $("#vpPauseIco").classList.add("hidden");
  document.querySelectorAll("#vpProg .seg div").forEach((d) => (d.style.width = "100%"));
  if (N && VP.voice) N.speakId("Intervention terminée. Pensez à vérifier les serrages avant de rouler.", "end");
  $("#vpPart").classList.add("hidden");
  $("#vpVis").innerHTML = `<div class="vp-end"><div style="font-size:3.2em">✅</div><h2>Intervention terminée</h2>
    <p class="small mut">Vérifiez les serrages et faites un essai prudent.</p>
    <button class="btn" onclick="event.stopPropagation();VP.playing=true;vpShow(0);vpButtons()">↺ Revoir depuis le début</button>
    <button class="btn sec" onclick="event.stopPropagation();addEntryFromVideo()">✔ Noter dans le carnet</button></div>`;
  $("#vpSub").innerHTML = "";
}
function addEntryFromVideo() {
  const m = curMoto(); const id = VP && VP.id;
  history.back();
  if (!m) { setTimeout(() => alertBox("Ajoutez d'abord votre moto dans « Mon garage »."), 200); return; }
  const op = (MAINT.find((x) => x.fiche === id) || {}).id || "";
  setTimeout(() => { addEntry(op); if (!op) { const o = $("#ceOther"); if (o) o.value = FICHES[id].t; } }, 250);
}

/* ================= Export PDF / impression ================= */
function partsLegend(sc) { return `<table><tr><th>Pièce</th><th>Description</th><th>Références</th></tr>${Object.values(sc.parts).map((p) => `<tr><td><b>${esc(p[0])}</b></td><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join("")}</table>`; }
function printFiche(id) {
  const f = FICHES[id], m = curMoto(), sc = SCHEMAS[f.schema];
  return `<h1>${esc(f.t)}</h1>
    <p>${m ? `<b>${esc(motoName(m))}</b> (${esc(m.year)}) · ` : ""}Difficulté ${f.diff}/5 · ${esc(f.time)}</p><p>${esc(f.intro)}</p>
    <h2>Outillage</h2><ul>${f.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <h2>Étapes</h2><ol>${f.steps.map((s) => `<li style="margin-bottom:8px"><b>${esc(s.t)}</b><br>${esc(s.d)}${s.ill && ILL[s.ill] ? `<div style="max-width:320px">${ILL[s.ill]}</div>` : ""}</li>`).join("")}</ol>
    <h2>Couples et données (indicatifs)</h2><table>${f.specs.map((s) => `<tr><td>${esc(s[0])}</td><td><b>${esc(s[1])}</b></td></tr>`).join("")}</table>
    <h2>Pièces</h2><table><tr><th>Pièce</th><th>Origine</th><th>Équivalents</th></tr>${f.parts.map((p) => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join("")}</table>
    <h2>Sécurité</h2><ul>${f.safety.map((s) => `<li>⚠️ ${esc(s)}</li>`).join("")}</ul>
    ${sc ? `<h2>${esc(sc.t)}</h2><div style="max-width:520px">${sc.svg}</div>${partsLegend(sc)}` : ""}`;
}
function printCarnet() {
  const m = curMoto(); if (!m) return "<p>Aucune moto sélectionnée.</p>";
  const list = S.carnet.filter((c) => c.moto === m.id).sort((a, b) => a.km - b.km);
  const total = list.reduce((s, c) => s + (parseFloat(c.cost) || 0), 0);
  return `<h1>Carnet d'entretien</h1>
    <table><tr><td>Moto</td><td><b>${esc(motoName(m))}</b></td></tr><tr><td>Année</td><td>${esc(m.year)}</td></tr>
    <tr><td>Kilométrage</td><td>${Number(m.km).toLocaleString("fr-FR")} km</td></tr><tr><td>Interventions</td><td>${list.length} · total ${total.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</td></tr></table>
    <h2>Historique</h2><table><tr><th>Date</th><th>Km</th><th>Opération</th><th>Par</th><th>Coût</th></tr>
    ${list.map((c) => `<tr><td>${new Date(c.date).toLocaleDateString("fr-FR")}</td><td>${Number(c.km).toLocaleString("fr-FR")}</td><td>${esc(opName(c.op))}${c.note ? `<br><small>${esc(c.note)}</small>` : ""}${c.photo ? `<br><img src="${c.photo}" style="max-width:180px;max-height:120px">` : ""}</td><td>${esc(c.who || "")}</td><td>${c.cost ? esc(c.cost) + " €" : ""}</td></tr>`).join("")}</table>`;
}
route(/^\/imprimer\/(fiche|schema|carnet|plan)(?:\/(.+))?$/, (kind, id) => {
  setTitle("Export PDF");
  let html = "", title = "MotoMeca Pro";
  if (kind === "fiche" && FICHES[id]) { html = printFiche(id); title = FICHES[id].t; }
  else if (kind === "schema" && SCHEMAS[id]) { html = `<h1>${esc(SCHEMAS[id].t)}</h1><div style="max-width:560px">${SCHEMAS[id].svg}</div>${partsLegend(SCHEMAS[id])}`; title = SCHEMAS[id].t; }
  else if (kind === "carnet") { html = printCarnet(); title = "Carnet d'entretien"; }
  else if (kind === "plan") { const m = curMoto(); html = m ? `<h1>Plan d'entretien – ${esc(motoName(m))}</h1>${planDetailHtml(m, true)}` : "<p>Aucune moto sélectionnée.</p>"; title = "Plan d'entretien"; }
  else return "<p>Document introuvable.</p>";
  window._printTitle = title;
  setTimeout(doPrint, 700);
  return `<div class="noprint"><div class="infobox small">Dans la fenêtre d'impression, choisissez <b>« Enregistrer au format PDF »</b> pour obtenir un fichier, ou une imprimante.</div>
    <button class="btn" onclick="doPrint()">📄 Enregistrer en PDF / imprimer</button></div>
    <div class="printdoc">${html}<p class="small" style="margin-top:20px;color:#666">MotoMeca Pro – document généré le ${new Date().toLocaleDateString("fr-FR")}. Valeurs indicatives : le manuel constructeur fait foi.</p></div>`;
}, "fiches");
function doPrint() {
  if (!location.hash.startsWith("#/imprimer")) return;
  if (N && N.print) N.print(window._printTitle || "MotoMeca Pro"); else window.print();
}
