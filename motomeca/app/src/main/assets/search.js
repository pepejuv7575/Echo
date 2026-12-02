/* MotoMeca Pro – moteur de recherche et assistant hors ligne.
 * Indexe tout le contenu de l'application (fiches, étapes, couples, pièces, pannes,
 * codes, schémas, entretien, outils, modèles) et tolère accents, pluriels et fautes de frappe.
 */
"use strict";

/* ================= Normalisation ================= */
const STOP = new Set(("le la les l un une des de du d a au aux et ou en sur sous pour par avec sans dans ma mon mes ta ton tes sa son ses ce cet cette ces " +
  "qui que qu quoi comment est c j je tu il elle on nous vous ils elles y ne n pas plus me m te t se s faire fait faut dois doit peux peut veux voudrais " +
  "quel quelle quels quelles svp stp moi toi bonjour salut merci quand comme combien ca cela etre avoir ai as a est sont mais donc car si tres bien " +
  "moto motos the how to what my is are please").split(" "));

const SYN = {
  plaquette: ["frein"], plaquettes: ["frein"], frein: ["freinage", "plaquette"], freins: ["freinage", "plaquette"], freiner: ["freinage"],
  pneu: ["pneus", "pression", "roue"], gonfler: ["pression", "pneu"],
  huile: ["vidange", "lubrification"], vidanger: ["vidange"], lubrifier: ["graissage"], graisser: ["graissage"],
  chaine: ["kit", "transmission"], kit: ["chaine"], pignon: ["chaine"], couronne: ["chaine"],
  batt: ["batterie"], baterie: ["batterie"], batri: ["batterie"], batrie: ["batterie"], baterri: ["batterie"], batteri: ["batterie"], accu: ["batterie"],
  demarre: ["demarrage", "demarreur"], demarrer: ["demarrage", "demarreur"], part: ["demarre"], partir: ["demarre"],
  cale: ["ralenti", "demarre"], calle: ["ralenti", "demarre"],
  temoin: ["voyant"], lumiere: ["voyant", "eclairage"], allume: ["voyant"],
  couple: ["serrage"], couples: ["serrage"], serrage: ["couple"], serrer: ["couple", "serrage"], nm: ["couple"],
  fuit: ["fuite"], goutte: ["fuite"], fume: ["fumee"], vibre: ["vibration", "vibrations"], tremble: ["vibration"],
  claque: ["bruit"], grince: ["bruit"], siffle: ["bruit"], cogne: ["bruit", "cognement"], tac: ["bruit"],
  chauffe: ["temperature", "refroidissement"], surchauffe: ["temperature", "refroidissement"],
  torche: ["lampe"], flash: ["lampe"], lampe: ["torche"], bulle: ["niveau"], chrono: ["minuteur"], timer: ["minuteur"],
  "2t": ["melange", "deux", "temps"], calcul: ["calculateur"], convertir: ["conversion", "conversions"],
  carbu: ["carburateur"], carburateurs: ["carburateur"], injection: ["injecteur"], bougie: ["allumage", "etincelle"],
  elec: ["electricite", "electrique"], electrique: ["electricite", "charge"], schema: ["schemas", "vue"], eclate: ["eclatee", "schema"],
  revision: ["entretien"], entretient: ["entretien"], hiver: ["hivernage"], stocker: ["hivernage"], printemps: ["remise", "route"],
  concession: ["concessionnaire"], mecanicien: ["garage"], acheter: ["piece", "prix"], commander: ["piece", "prix"], prix: ["piece"],
  outil: ["outillage"], outils: ["outillage"], cle: ["outillage"],
  dynamometrique: ["couple"], spongieux: ["spongieux", "purge"], patine: ["embrayage", "patine"], embrayage: ["embrayage"],
  amorto: ["amortisseur"], fourche: ["spi", "fourche"], spi: ["fourche"]
};

function nrm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim(); }
function stem(w) { return w.length > 4 && /[sx]$/.test(w) ? w.slice(0, -1) : w; }
function toks(s) { return nrm(s).split(" ").filter((w) => w && !STOP.has(w)).map(stem); }

function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
// Score de correspondance entre un mot de la requête et un mot indexé
function wscore(q, w) {
  if (q === w) return 3;
  if (q.length >= 3 && (w.startsWith(q) || (w.length >= 4 && q.startsWith(w)))) return 2.2;
  let k = 0; while (k < q.length && k < w.length && q[k] === w[k]) k++;
  if (k >= 5 && k >= 0.7 * Math.min(q.length, w.length)) return 1.8;
  if (q.length >= 4) { const max = q.length >= 7 ? 2 : 1; if (lev(q, w, max) <= max) return 1.4; }
  return 0;
}

/* ================= Construction de l'index ================= */
const TYPE = {
  fiche: ["📄", "Fiche"], step: ["🪜", "Étape"], spec: ["🔩", "Couple / donnée"], part: ["🧩", "Pièce"], safety: ["⚠️", "Sécurité"],
  symptom: ["🩺", "Diagnostic"], cause: ["🔎", "Cause possible"], code: ["🔢", "Code défaut"], schema: ["📐", "Schéma"],
  maint: ["📒", "Entretien"], check: ["✅", "Check-list"], tool: ["🧰", "Outil"], model: ["🏍️", "Modèle"], page: ["⚙️", "Page"], soon: ["🔒", "Fiche à venir"]
};
const FILTERS = [["all", "Tout"], ["rep", "Réparer"], ["diag", "Pannes"], ["spec", "Couples"], ["code", "Codes"], ["part", "Pièces"], ["tool", "Outils"]];
const FILTER_OF = { fiche: "rep", step: "rep", safety: "rep", soon: "rep", spec: "spec", part: "part", schema: "part", symptom: "diag", cause: "diag", code: "code", tool: "tool", page: "tool", maint: "rep", check: "rep", model: "tool" };

const IDX = [];
function add(type, t, sub, href, extra, boost, more) {
  const e = Object.assign({ type, t, sub, href, boost: boost || 0 }, more || {});
  e.tw = toks(t);
  e.bw = toks((extra || "") + " " + (sub || ""));
  IDX.push(e);
}
(function buildIndex() {
  // Fiches complètes
  Object.keys(FICHES).forEach((id) => {
    const f = FICHES[id];
    const cat = (CATALOG.find((c) => c.id === id) || {}).cat || "";
    add("fiche", f.t, `Difficulté ${f.diff}/5 · ${f.time}`, `#/fiche/${id}`, f.intro + " " + cat + " " + f.tools.join(" ") + " reparation changer remplacer tuto", 3, { fiche: id });
    f.steps.forEach((s, i) => add("step", s.t, `${f.t} · étape ${i + 1}`, `#/fiche/${id}/s/${i}`, s.d + " " + f.t, 0.5, { fiche: id, detail: s.d }));
    f.specs.forEach((s) => add("spec", s[0], s[1], `#/fiche/${id}/t/specs`, f.t + (s[2] === "torque" ? " couple serrage nm" : " donnee valeur capacite"), 1, { fiche: id, value: s[1], ofT: f.t }));
    f.parts.forEach((p) => add("part", p[0], `${p[2]}`, `#/fiche/${id}/t/parts`, p[1] + " " + f.t + " reference equivalent acheter", 0.5, { fiche: id }));
    f.safety.forEach((s) => add("safety", s.length > 70 ? s.slice(0, 70) + "…" : s, f.t, `#/fiche/${id}/t/safety`, s + " danger risque attention securite", 0, { fiche: id }));
    add("fiche", "Vidéo guidée : " + f.t, "Lecture animée avec voix et chapitres", `#/video/${id}`, "video youtube tuto regarder " + f.video, 0, { fiche: id });
  });
  CATALOG.filter((c) => !c.ok).forEach((c) => add("soon", c.t, "Prévue dans une prochaine version", `#/fiches`, c.cat, -1));
  // Diagnostic : symptômes, questions, causes (avec symptôme d'origine)
  const parent = {};
  SYMPTOMS.forEach(([sid]) => {
    const walk = (id) => { const n = TREE[id]; if (!n) return; parent[id] = sid; if (n.o) n.o.forEach((o) => { if (!parent[o[1]]) walk(o[1]); }); };
    walk(sid);
  });
  const symLabel = (id) => (SYMPTOMS.find((x) => x[0] === parent[id]) || [])[2] || "";
  SYMPTOMS.forEach(([sid, ic, label]) => add("symptom", label, "Diagnostic guidé pas à pas", `#/d/${sid}`, "panne probleme symptome diagnostic " + TREE[sid].q, 2.5));
  Object.keys(TREE).forEach((id) => {
    const n = TREE[id];
    if (n.o) n.o.forEach((o) => add("symptom", o[0], symLabel(id), `#/d/${o[1]}`, n.q + " " + symLabel(id), 1.5));
    if (n.r) n.r.forEach((c) => add("cause", c.c, `${symLabel(id)} · ${c.p} % · difficulté ${c.d}/5 · ${c.e}`, `#/d/${id}`, c.v + " " + symLabel(id) + " cause panne", c.p / 50, { detail: c.v }));
  });
  // Codes défaut
  CODES.forEach((c) => add("code", `${c[0]} – ${c[1]}`, c[2], `#/codes/${c[0]}`, "code defaut obd erreur " + c[0], 1, { code: c[0] }));
  // Schémas et leurs pièces
  Object.keys(SCHEMAS).forEach((k) => {
    const s = SCHEMAS[k];
    add("schema", s.t, "Schéma interactif", `#/schema/${k}`, "schema vue eclatee plan dessin " + Object.values(s.parts).map((p) => p[0]).join(" "), 1.5);
    Object.keys(s.parts).forEach((pk) => { const p = s.parts[pk]; add("part", p[0], s.t, `#/schema/${k}/p/${pk}`, p[1] + " " + p[2], 0.3, { detail: p[1] }); });
  });
  add("schema", "Repères de calage de distribution", "Principe et précautions", "#/schema/calage", "calage distribution pmh arbre came chaine distribution repere", 1);
  // Entretien
  MAINT.forEach((x) => add("maint", x.t, `Tous les ${[x.km ? x.km + " km" : "", x.mois ? x.mois + " mois" : ""].filter(Boolean).join(" ou ")}`, "#/entretien/plan", "entretien intervalle rappel quand revision " + x.id, 1));
  HIVERNAGE.forEach((t) => add("check", t, "Préparation à l'hivernage", "#/entretien/hiver", "hivernage hiver stockage remisage", 0));
  REMISE.forEach((t) => add("check", t, "Remise en route", "#/entretien/hiver", "remise route printemps redemarrer", 0));
  add("page", "Plan d'entretien", "Rappels selon km et date", "#/entretien/plan", "entretien revision rappel", 2);
  add("page", "Plan d'entretien détaillé", "Toutes les opérations par kilométrage", "#/entretien/detail", "plan detaille kilometrage revision programme intervalle", 2.5);
  add("page", "Carnet d'entretien", "Historique, coûts, export", "#/entretien/carnet", "carnet historique facture revente intervention", 2);
  add("page", "Hivernage et remise en route", "Check-lists", "#/entretien/hiver", "hivernage hiver printemps", 2);
  // Outils
  [["rapport", "Calculateur de rapport de transmission", "pignon couronne dents demultiplication vitesse"],
   ["cylindree", "Calculateur de cylindrée", "alesage course cm3 cylindre"],
   ["melange", "Calculateur de mélange 2 temps", "2t huile essence melange ml litre taux"],
   ["unites", "Conversions d'unités", "convertir nm lbf psi bar mile km litre gallon pouce temperature consommation"],
   ["lampe", "Lampe torche", "flash lumiere eclairer sombre"],
   ["niveau", "Niveau à bulle", "niveau horizontal plat inclinaison"],
   ["minuteur", "Minuteur", "chrono timer temps attendre"],
   ["outillage", "Outillage conseillé par niveau", "outil cle douille caisse acheter debutant expert"]].forEach(([k, t, x]) => add("tool", t, "Outil pratique", `#/outil/${k}`, x, 2));
  // Pages
  [["Mon garage", "Mes motos et kilométrages", "#/garage", "garage moto kilometrage km"],
   ["Ajouter une moto", "Par marque, modèle ou VIN", "#/ajout", "ajouter nouvelle moto vin chassis"],
   ["Codes défaut", "Liste et recherche", "#/codes", "code obd erreur voyant"],
   ["Toutes les fiches", "Par catégorie", "#/fiches", "fiches reparation liste"],
   ["Assistant", "Posez une question", "#/assistant", "aide question chat"],
   ["Garages moto à proximité", "Ouvre la carte", "https://www.google.com/maps/search/garage+moto", "garage mecanicien proche carte reparer"],
   ["Réglages : thème, mode gants", "Sombre / clair, gros texte", "#/outils", "theme sombre clair nuit gant gros texte taille reglage"],
   ["Confidentialité et effacement des données", "RGPD", "#/apropos", "rgpd donnees effacer supprimer confidentialite"]].forEach((p) => add("page", p[0], p[1], p[2], p[3], 1.5));
  // Modèles
  Object.keys(BRANDS).forEach((b) => BRANDS[b].forEach((x) => add("model", `${b} ${x.m}`, `${TYPES[x.t]} · ${x.cc ? x.cc + " cm³" : "électrique"} · ${x.y[0]}–${x.y[1]}`, `#/ajout/${encodeURIComponent(b)}/${encodeURIComponent(x.m)}`, TYPES[x.t] + " " + x.cc + " " + nrm(x.m).replace(/ /g, "") + " " + nrm(b).replace(/ /g, ""), 0)));
})();

// Vocabulaire pour « Vouliez-vous dire… »
const VOCAB = (() => { const v = new Set(); IDX.forEach((e) => { e.tw.forEach((w) => v.add(w)); e.bw.forEach((w) => v.add(w)); }); Object.keys(SYN).forEach((w) => v.add(w)); return [...v].filter((w) => w.length >= 3); })();
const VOCAB_SET = new Set(VOCAB);

/* ================= Recherche ================= */
function search(q, opts) {
  opts = opts || {};
  const raw = toks(q);
  if (!raw.length) return { res: [], fix: null };
  const m = curMoto();
  // mots de la requête + synonymes (poids réduit)
  const qs = raw.map((w) => ({ w, alts: (SYN[w] || []).map(stem) }));
  const torqueIntent = raw.some((w) => /^(couple|serrage|serrer|nm|dynamometrique)$/.test(w));
  const out = [];
  for (const e of IDX) {
    let total = 0, hits = 0;
    for (const { w, alts } of qs) {
      let best = 0;
      for (const t of e.tw) { const s = wscore(w, t) * 1.6; if (s > best) best = s; }
      for (const t of e.bw) { const s = wscore(w, t); if (s > best) best = s; }
      for (const a of alts) {
        for (const t of e.tw) if (t === a) best = Math.max(best, 2.4);
        for (const t of e.bw) if (t === a) best = Math.max(best, 1.6);
      }
      if (best > 0) { hits++; total += best; }
    }
    const need = qs.length <= 2 ? qs.length : Math.ceil(qs.length * 0.6);
    if (hits < need) continue;
    let score = total / qs.length + e.boost * 0.4 + hits * 0.3;
    if (torqueIntent && e.type === "spec") score += 2.5;
    if (m && e.fiche) {
      if (FICHES[e.fiche].needs === "chaine" && m.tr !== "chaine") score -= 2;
      if (FICHES[e.fiche].needs4t && m.mot !== "4T") score -= 2;
    }
    if (opts.filter && opts.filter !== "all" && FILTER_OF[e.type] !== opts.filter) continue;
    out.push({ e, score });
  }
  out.sort((a, b) => b.score - a.score);
  // correction orthographique si un mot n'est pas connu
  let fix = null;
  if (raw.some((w) => !VOCAB_SET.has(w) && !SYN[w])) {
    let changed = false;
    const fixed = raw.map((w) => {
      if (VOCAB_SET.has(w) || SYN[w] || w.length < 4 || /\d/.test(w)) return w;
      let best = null, bd = 9;
      for (const v of VOCAB) { const d = lev(w, v, 2); if (d < bd) { bd = d; best = v; } if (bd === 1) break; }
      if (best && bd <= (w.length >= 7 ? 2 : 1)) { changed = true; return best; }
      return w;
    });
    if (changed) fix = fixed.join(" ");
  }
  return { res: out.slice(0, opts.limit || 40), fix };
}

function resultHtml(r) {
  const e = r.e, ty = TYPE[e.type];
  const m = curMoto();
  let note = "";
  if (m && e.fiche && FICHES[e.fiche].needs === "chaine" && m.tr !== "chaine") note = `<br><span class="small" style="color:var(--warn)">Ne concerne pas votre ${esc(motoName(m))}</span>`;
  const sub = e.type === "spec" ? `<b style="color:var(--acc)">${esc(e.value)}</b> <span class="mut">· ${esc(e.ofT)}</span>` : esc(e.sub);
  return `<a href="${esc(e.href)}" onclick="rememberSearch()"><span style="font-size:1.5em">${ty[0]}</span>
    <span class="grow"><span class="badge" style="font-size:.68em">${ty[1]}</span><br><b>${esc(e.t)}</b><br><span class="small mut">${sub}</span>${note}</span><span class="arrow">›</span></a>`;
}

/* ================= Page de recherche ================= */
let srchFilter = "all";
const SUGG = ["ne démarre pas", "couple écrou de roue", "fuite d'huile", "P0335", "voyant ABS", "plaquettes", "tension chaîne", "lampe torche", "mélange 2T", "hivernage"];
route(/^\/recherche(?:\/(.*))?$/, (q) => {
  setTitle("Rechercher");
  setTimeout(() => {
    const i = $("#srchIn"); if (!i) return;
    i.value = q || i.value || "";
    i.oninput = drawSearch;
    i.onkeydown = (ev) => { if (ev.key === "Enter") { i.blur(); rememberSearch(); } };
    drawSearch();
    if (!q) i.focus();
  }, 0);
  return `<div class="row" style="gap:8px"><input id="srchIn" type="search" placeholder="Panne, pièce, couple, code, outil…" style="flex:5;margin:0" autocomplete="off">
    <button class="btn sec" style="flex:1;margin:0;min-height:52px" onclick="listenCmd()">🎤</button></div>
    <div class="tabs2" id="srchF">${FILTERS.map((f) => `<button data-f="${f[0]}" class="${srchFilter === f[0] ? "on" : ""}" onclick="srchFilter='${f[0]}';document.querySelectorAll('#srchF button').forEach(b=>b.classList.toggle('on',b.dataset.f===srchFilter));drawSearch()">${f[1]}</button>`).join("")}</div>
    <div id="srchOut"></div>`;
}, "home");

function drawSearch() {
  const i = $("#srchIn"), out = $("#srchOut"); if (!i || !out) return;
  const q = i.value.trim();
  if (!q) {
    const rec = (S.recent || []).slice(0, 6);
    out.innerHTML = `${rec.length ? `<h3>Recherches récentes</h3><div class="tabs2" style="flex-wrap:wrap">${rec.map((r) => `<button onclick="setSearch(this.textContent)">${esc(r)}</button>`).join("")}</div>` : ""}
      <h3>Suggestions</h3><div class="tabs2" style="flex-wrap:wrap">${SUGG.map((s) => `<button onclick="setSearch(this.textContent)">${esc(s)}</button>`).join("")}</div>
      <p class="mut small">La recherche fonctionne sans connexion et tolère les fautes : « plakette », « demare pas », « batri »…</p>`;
    return;
  }
  const { res, fix } = search(q, { filter: srchFilter });
  const code = q.match(/^\s*([pcbu]\d{4})\s*$/i);
  let top = "";
  if (code && !CODES.find((c) => c[0].toLowerCase() === code[1].toLowerCase())) top = `<div class="infobox small">Code ${esc(code[1].toUpperCase())} absent de la base générique : les codes spécifiques constructeur arriveront avec les manuels sous licence.</div>`;
  out.innerHTML = top + (fix ? `<p>Vouliez-vous dire <a href="#" style="color:var(--acc);font-weight:700" onclick="setSearch(${esc(JSON.stringify(fix))});return false">${esc(fix)}</a> ?</p>` : "") +
    (res.length ? `<p class="mut small">${res.length}${res.length >= 40 ? "+" : ""} résultat(s)</p><div class="list">${res.map(resultHtml).join("")}</div>`
      : `<p>Aucun résultat pour « ${esc(q)} ».</p><p class="mut small">Essayez un mot plus simple (ex. « frein », « huile », « démarrage ») ou <a href="#/assistant" style="color:var(--acc)">demandez à l'assistant</a>.</p>`);
}
function setSearch(t) { const i = $("#srchIn"); if (i) { i.value = t; drawSearch(); } }
function rememberSearch() {
  const i = $("#srchIn"); if (!i) return;
  const q = i.value.trim(); if (q.length < 2) return;
  S.recent = [q].concat((S.recent || []).filter((x) => x.toLowerCase() !== q.toLowerCase())).slice(0, 8); save();
}

/* ================= Liens profonds ================= */
route(/^\/fiche\/([^/]+)\/s\/(\d+)$/, (id, n) => {
  if (!FICHES[id]) return "<p>Fiche introuvable.</p>";
  F = { id, tab: "steps", cur: +n, handsfree: false, hl: +n };
  setTitle(FICHES[id].t);
  setTimeout(() => { drawFiche(); setTimeout(() => { const e = document.getElementById("st" + n); if (e) e.scrollIntoView({ block: "center" }); }, 60); }, 0);
  return `<div id="ficheBox"></div>`;
}, "fiches");
route(/^\/fiche\/([^/]+)\/t\/(\w+)$/, (id, tab) => {
  if (!FICHES[id]) return "<p>Fiche introuvable.</p>";
  F = { id, tab, cur: 0, handsfree: false };
  setTitle(FICHES[id].t);
  setTimeout(drawFiche, 0);
  return `<div id="ficheBox"></div>`;
}, "fiches");
route(/^\/schema\/([^/]+)\/p\/(\w+)$/, (id, p) => {
  const s = SCHEMAS[id]; if (!s) return "<p>Schéma introuvable.</p>";
  setTitle("Schéma"); window._selPart = p;
  setTimeout(bindSchema, 0);
  return schemaHtml(id);
}, "fiches");
route(/^\/codes\/(.+)$/, (c) => {
  setTitle("Codes défaut");
  setTimeout(() => { const i = $("#codeQ"); if (i) { i.value = c; i.oninput = drawCodes; drawCodes(); } }, 0);
  return `<input id="codeQ" placeholder="Rechercher un code…"><div id="codeList"></div><a class="btn sec" href="#/codes">Tous les codes</a>`;
}, "diag");
route(/^\/entretien\/(plan|detail|carnet|hiver)$/, (t) => { entTab = t; history.replaceState(null, "", "#/entretien"); render(); return undefined; }, "entretien");
route(/^\/ajout\/([^/]+)\/(.+)$/, (b, mo) => {
  addState = { mode: "liste", brand: b, type: "", vinBrand: "", vinYear: "" };
  setTitle("Ajouter une moto");
  setTimeout(() => { drawAdd(); const i = (window._models || []).findIndex((x) => x.m === mo); if (i >= 0) pickModel(i); }, 0);
  return `<div class="tabs2" id="addTabs"><button data-m="liste">Marque / modèle</button><button data-m="vin">N° VIN</button><button data-m="plaque">Plaque</button></div><div id="addBody"></div>`;
}, "home");

/* ================= Assistant hors ligne ================= */
function answer(q) {
  const n = nrm(q);
  const m = curMoto();
  if (/^(aide|help|\?|que sais tu faire|tu sais faire quoi|que peux tu faire)/.test(n)) {
    return `Je fonctionne sans internet et je fouille toute l'application pour vous. Vous pouvez me demander :<br>
      • une panne : « ma moto cale au ralenti », « fumée bleue »<br>
      • une réparation : « comment changer la chaîne »<br>
      • un couple ou une valeur : « couple vis d'étrier », « capacité huile »<br>
      • un code : « P0171 »<br>
      • une pièce ou un schéma : « régulateur », « vis de purge »<br>
      • un outil : « lampe », « convertir psi en bar »<br>
      • l'entretien : « quand faire la vidange », « hivernage »<br>
      🎤 Vous pouvez aussi parler avec le micro.`;
  }
  if (/^(bonjour|salut|hello|coucou|bonsoir)\b/.test(n) && toks(q).length === 0) return `Bonjour ! Que puis-je faire pour ${m ? "votre " + esc(motoName(m)) : "vous"} ? Tapez « aide » pour des exemples.`;
  if (/^merci/.test(n)) return "Avec plaisir ! Bonne mécanique 🔧";

  let { res, fix } = search(q, { limit: 40 });
  let pre = "";
  if (!res.length && fix) { const r2 = search(fix, { limit: 40 }); if (r2.res.length) { res = r2.res; pre = `J'ai compris « <b>${esc(fix)}</b> ». `; } }
  if (!res.length) {
    return `Je n'ai rien trouvé pour « ${esc(q)} »${fix ? ` (vouliez-vous dire « <b>${esc(fix)}</b> » ?)` : ""}.<br>Essayez avec un mot-clé simple : « frein », « huile », « démarrage », « chaîne », « batterie », ou un code (P0xxx).`;
  }
  const top = res[0].e;
  const parts = [];
  // Réponses directes
  if (top.type === "spec") {
    parts.push(`🔩 <b>${esc(top.t)}</b> : <b>${esc(top.value)}</b><br><span class="small">Valeur indicative tirée de la fiche « ${esc(top.ofT)} ». Le manuel de ${m ? "votre " + esc(motoName(m)) : "votre moto"} fait foi.</span>`);
  } else if (top.type === "code") {
    const c = CODES.find((x) => x[0] === top.code);
    parts.push(`🔢 <b>${esc(c[0])}</b> : ${esc(c[1])}.<br>Causes fréquentes : ${esc(c[2])}`);
  } else if (top.type === "cause" && res[0].score > 3) {
    parts.push(`🔎 Piste probable : <b>${esc(top.t)}</b><br><span class="small">${esc(top.detail)}</span>`);
  } else if (top.type === "step") {
    parts.push(`🪜 <b>${esc(top.t)}</b> (${esc(top.sub)})<br><span class="small">${esc(top.detail)}</span>`);
  }
  // Panne détectée : proposer le diagnostic guidé d'abord
  const sym = res.find((r) => r.e.type === "symptom" && r.score > 2.5);
  const picks = [];
  if (sym && top.type !== "symptom") picks.push(sym);
  for (const r of res) { if (picks.length >= 5) break; if (!picks.includes(r) && !(parts.length && r === res[0])) picks.push(r); }
  const links = picks.map((r) => `${TYPE[r.e.type][0]} <a href="${esc(r.e.href)}" style="color:inherit"><b>${esc(r.e.t)}</b></a>${r.e.type === "spec" ? " : " + esc(r.e.value) : ""}`).join("<br>");
  return pre + (parts.length ? parts.join("<br>") + "<br><br>À voir aussi :<br>" : "Voici ce que j'ai trouvé :<br>") + links +
    (res.length > 5 ? `<br><a href="#/recherche/${encodeURIComponent(fix && pre ? fix : q)}" style="color:inherit">🔍 Voir les ${res.length >= 40 ? "40+" : res.length} résultats</a>` : "");
}

render();
