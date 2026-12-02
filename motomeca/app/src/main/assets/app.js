/* MotoMeca Pro – prototype – logique de l'application (hors ligne) */
"use strict";

/* ================= État et stockage ================= */
const KEY = "motomeca_v1";
let S = load();
function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
  return Object.assign({ motos: [], cur: null, carnet: [], light: false, big: false, done: {} }, d || {});
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible */ } }

const N = window.Android || null;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const today = () => new Date().toISOString().slice(0, 10);
function go(h) { location.hash = h; }
function curMoto() { return S.motos.find((m) => m.id === S.cur) || null; }
function motoName(m) { return m ? `${m.brand} ${m.model}` : ""; }
function motoSpec(m) {
  if (!m) return null;
  return (BRANDS[m.brand] || []).find((x) => x.m === m.model) || null;
}
function diffStars(n) { return "●".repeat(n) + "○".repeat(5 - n); }
function speak(t) { if (N) N.speak(t); }
function vib(ms) { if (N && N.vibrate) N.vibrate(ms || 30); }

/* ================= Routeur ================= */
const routes = [];
function route(re, fn, tab) { routes.push({ re, fn, tab }); }
function render() {
  if (N) { N.stopSpeaking(); N.keepScreenOn(false); }
  stopTimers();
  const h = location.hash.slice(1) || "/";
  document.body.classList.toggle("light", !!S.light);
  document.body.classList.toggle("big", !!S.big);
  const m = curMoto();
  $("#bikeChip").textContent = m ? `🏍 ${m.model}` : "Choisir une moto";
  $("#backBtn").classList.toggle("hidden", h === "/");
  for (const r of routes) {
    const mt = h.match(r.re);
    if (mt) {
      document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === r.tab));
      const out = r.fn(...mt.slice(1).map(decodeURIComponent));
      if (typeof out === "string") $("#view").innerHTML = out;
      window.scrollTo(0, 0);
      return;
    }
  }
  $("#view").innerHTML = "<p>Page introuvable.</p>";
}
window.addEventListener("hashchange", render);
function setTitle(t) { $("#title").textContent = t; }

function modal(html) { $("#modalBox").innerHTML = html; $("#modal").classList.remove("hidden"); }
function closeModal() { $("#modal").classList.add("hidden"); }

/* ================= Accueil ================= */
route(/^\/$/, () => {
  setTitle("MotoMeca Pro");
  const m = curMoto();
  const due = m ? dueItems(m).filter((x) => x.state !== "ok").slice(0, 3) : [];
  return `
  ${m ? `<div class="card">
      <div class="mut small">Moto sélectionnée</div>
      <div style="font-size:1.3em;font-weight:800">${esc(motoName(m))}</div>
      <div class="mut">${esc(m.year)} · ${m.cc ? esc(m.cc) + " cm³" : "électrique"} · ${esc(TYPES[m.type] || "")} · <b>${Number(m.km).toLocaleString("fr-FR")} km</b></div>
      <button class="btn sec sm" onclick="go('#/moto/${m.id}')">Mettre à jour le kilométrage</button>
    </div>`
    : `<div class="card"><h2 style="margin-top:0">Bienvenue 👋</h2>
      <p>Ajoutez votre moto pour obtenir un diagnostic, des fiches et un plan d'entretien adaptés.</p>
      <a class="btn" href="#/ajout">➕ Ajouter ma moto</a></div>`}
  ${due.length ? `<div class="card"><b>🔔 Entretien à prévoir</b>${due.map((d) => `<p>${badge(d.state)} ${esc(d.t)} <span class="mut small">${esc(d.info)}</span></p>`).join("")}
      <a class="btn sec sm" href="#/entretien">Voir le plan</a></div>` : ""}
  <div class="grid">
    ${tile("#/diag", "🩺", "Diagnostic", "Par symptômes")}
    ${tile("#/codes", "🔢", "Codes défaut", "OBD / voyant")}
    ${tile("#/fiches", "🔧", "Fiches", "Pas à pas")}
    ${tile("#/schemas", "📐", "Schémas", "Vues éclatées")}
    ${tile("#/entretien", "📒", "Entretien", "Plan & carnet")}
    ${tile("#/assistant", "🤖", "Assistant", "Posez une question")}
    ${tile("#/outils", "🧰", "Outils", "Calculs, lampe…")}
    ${tile("#/garage", "🏍️", "Mon garage", S.motos.length + " moto(s)")}
  </div>
  <p class="mut small" style="margin-top:18px">Prototype v0.1 – valeurs techniques indicatives : vérifiez toujours le manuel constructeur de votre moto.</p>`;
}, "home");
function tile(h, i, t, s) { return `<a class="tile" href="${h}"><span class="ico">${i}</span>${t}<span class="sub">${s}</span></a>`; }

/* ================= Garage / sélection ================= */
route(/^\/garage$/, () => {
  setTitle("Mon garage");
  return `
  <div class="list">
    ${S.motos.map((m) => `<a href="#/moto/${m.id}"><span style="font-size:1.6em">${m.id === S.cur ? "✅" : "🏍️"}</span>
      <span class="grow"><b>${esc(motoName(m))}</b><br><span class="mut small">${esc(m.year)} · ${Number(m.km).toLocaleString("fr-FR")} km</span></span><span class="arrow">›</span></a>`).join("")}
  </div>
  ${S.motos.length ? "" : `<p class="mut">Aucune moto enregistrée.</p>`}
  <a class="btn" href="#/ajout">➕ Ajouter une moto</a>`;
}, "home");

let addState = { mode: "liste", brand: "", type: "", vinBrand: "", vinYear: "" };
route(/^\/ajout$/, () => {
  setTitle("Ajouter une moto");
  setTimeout(drawAdd, 0);
  return `<div class="tabs2" id="addTabs">
    <button data-m="liste">Marque / modèle</button><button data-m="vin">N° VIN</button><button data-m="plaque">Plaque</button>
  </div><div id="addBody"></div>`;
}, "home");

function drawAdd() {
  document.querySelectorAll("#addTabs button").forEach((b) => {
    b.classList.toggle("on", b.dataset.m === addState.mode);
    b.onclick = () => { addState.mode = b.dataset.m; drawAdd(); };
  });
  const box = $("#addBody");
  if (!box) return;
  if (addState.mode === "plaque") {
    box.innerHTML = `<div class="infobox">La recherche par plaque nécessite l'accès à un service d'immatriculation sous licence (SIV en France, DIV en Belgique) via le serveur MotoMeca. Elle sera disponible dans la version connectée.</div>
      <label>Plaque</label><input placeholder="AB-123-CD" disabled>
      <button class="btn sec" onclick="addState.mode='liste';drawAdd()">Rechercher par marque / modèle</button>`;
    return;
  }
  if (addState.mode === "vin") {
    box.innerHTML = `<label>Numéro VIN (17 caractères, sur le cadre ou la carte grise, case E)</label>
      <input id="vin" maxlength="17" style="text-transform:uppercase;letter-spacing:2px" placeholder="JYARM...">
      <button class="btn" onclick="decodeVin()">Décoder</button><div id="vinOut"></div>`;
    return;
  }
  const types = Object.keys(TYPES);
  const brands = Object.keys(BRANDS).filter((b) => !addState.type || BRANDS[b].some((x) => x.t === addState.type));
  let models = addState.brand ? (BRANDS[addState.brand] || []) : [];
  if (addState.type) models = models.filter((x) => x.t === addState.type);
  box.innerHTML = `
    <label>Type</label>
    <select id="selType"><option value="">Tous les types</option>${types.map((t) => `<option value="${t}" ${t === addState.type ? "selected" : ""}>${TYPES[t]}</option>`).join("")}</select>
    <label>Marque</label>
    <select id="selBrand"><option value="">— Choisir —</option>${brands.map((b) => `<option ${b === addState.brand ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>
    <div class="list">${models.map((x, i) => `<button class="item" onclick="pickModel(${i})"><span class="grow"><b>${esc(x.m)}</b><br>
      <span class="mut small">${TYPES[x.t]} · ${x.cc ? x.cc + " cm³" : "électrique"} · ${x.y[0]}–${x.y[1]} · ${x.mot}</span></span><span class="arrow">›</span></button>`).join("")}</div>
    ${addState.brand && !models.length ? `<p class="mut">Aucun modèle de ce type pour cette marque dans le prototype.</p>` : ""}
    <p class="mut small">Votre modèle n'est pas listé ? <a href="#" onclick="manualMoto();return false" style="color:var(--acc)">Saisie manuelle</a></p>`;
  $("#selType").onchange = (e) => { addState.type = e.target.value; drawAdd(); };
  $("#selBrand").onchange = (e) => { addState.brand = e.target.value; drawAdd(); };
  window._models = models;
}

function pickModel(i) {
  const x = window._models[i];
  openSaveMoto({ brand: addState.brand, model: x.m, type: x.t, cc: x.cc, tr: x.tr, mot: x.mot, ref: x.ref, y: x.y });
}
function manualMoto() {
  openSaveMoto({ brand: addState.brand || "", model: "", type: addState.type || "routiere", cc: "", tr: "chaine", mot: "4T", ref: "eau", y: [1960, new Date().getFullYear()], manual: true });
}
function openSaveMoto(x) {
  const ys = [];
  for (let y = x.y[1]; y >= x.y[0]; y--) ys.push(y);
  const yearSel = addState.vinYear && ys.includes(+addState.vinYear) ? +addState.vinYear : ys[0];
  window._newMoto = x;
  modal(`<h2 style="margin-top:0">${x.manual ? "Saisie manuelle" : esc(x.brand + " " + x.model)}</h2>
    ${x.manual ? `<label>Marque</label><input id="nmBrand" value="${esc(x.brand)}"><label>Modèle</label><input id="nmModel">
      <label>Cylindrée (cm³)</label><input id="nmCc" type="number" inputmode="numeric">
      <label>Transmission finale</label><select id="nmTr"><option value="chaine">Chaîne</option><option value="courroie">Courroie</option><option value="cardan">Cardan</option><option value="variateur">Variateur (scooter)</option></select>
      <label>Moteur</label><select id="nmMot"><option>4T</option><option>2T</option><option value="elec">Électrique</option></select>` : ""}
    <label>Année</label><select id="nmYear">${ys.map((y) => `<option ${y === yearSel ? "selected" : ""}>${y}</option>`).join("")}</select>
    <label>Kilométrage actuel</label><input id="nmKm" type="number" inputmode="numeric" placeholder="ex. 12500">
    <label>Surnom (facultatif)</label><input id="nmNick" placeholder="ex. La rouge">
    <button class="btn" onclick="saveNewMoto()">Enregistrer dans mon garage</button>
    <button class="btn sec" onclick="closeModal()">Annuler</button>`);
}
function saveNewMoto() {
  const x = window._newMoto;
  const m = { id: uid(), brand: x.brand, model: x.model, type: x.type, cc: x.cc, tr: x.tr, mot: x.mot, ref: x.ref,
    year: $("#nmYear").value, km: Math.max(0, parseInt($("#nmKm").value, 10) || 0), nick: $("#nmNick").value.trim() };
  if (x.manual) {
    m.brand = $("#nmBrand").value.trim(); m.model = $("#nmModel").value.trim();
    m.cc = parseInt($("#nmCc").value, 10) || 0; m.tr = $("#nmTr").value; m.mot = $("#nmMot").value;
    if (!m.brand || !m.model) { alertBox("Indiquez la marque et le modèle."); return; }
  }
  S.motos.push(m); S.cur = m.id; save(); closeModal(); addState.vinYear = ""; go("#/");
}
function alertBox(t) { modal(`<p>${esc(t)}</p><button class="btn" onclick="closeModal()">OK</button>`); }

function decodeVin() {
  const v = $("#vin").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const out = $("#vinOut");
  if (v.length !== 17) { out.innerHTML = `<div class="warnbox">Un VIN comporte 17 caractères (vous en avez saisi ${v.length}).</div>`; return; }
  if (/[IOQ]/.test(v)) { out.innerHTML = `<div class="warnbox">Les lettres I, O et Q n'existent pas dans un VIN : vérifiez la saisie (1, 0…).</div>`; return; }
  const brand = WMI[v.slice(0, 3)];
  const yc = v[9];
  const idx = VIN_YEAR.indexOf(yc);
  let years = [];
  if (idx >= 0) { years = [1980 + idx, 2010 + idx]; if (2040 + idx <= new Date().getFullYear() + 1) years.push(2040 + idx); }
  addState.vinYear = years.length ? String(years[years.length - 1] <= new Date().getFullYear() + 1 ? years[years.length - 1] : years[0]) : "";
  out.innerHTML = `<div class="card">
    <p><b>Constructeur (WMI ${esc(v.slice(0, 3))}) :</b> ${brand ? esc(brand) : "non reconnu dans le prototype"}</p>
    <p><b>Année modèle (10e caractère « ${esc(yc)} ») :</b> ${years.length ? years.join(" ou ") : "non déterminée"}</p>
    <p><b>N° de série :</b> ${esc(v.slice(11))}</p>
    <p class="mut small">Le décodage complet (modèle exact, version, références pièces) se fera via la base constructeur sous licence.</p>
    ${brand ? `<button class="btn" onclick="addState.brand='${esc(brand)}';addState.type='';addState.mode='liste';drawAdd()">Choisir le modèle ${esc(brand)}</button>` : ""}
  </div>`;
}

route(/^\/moto\/(.+)$/, (id) => {
  const m = S.motos.find((x) => x.id === id);
  if (!m) return "<p>Moto introuvable.</p>";
  setTitle(m.nick || motoName(m));
  return `<div class="card">
    <div style="font-size:1.3em;font-weight:800">${esc(motoName(m))}</div>
    <table>
      <tr><th>Année</th><td>${esc(m.year)}</td></tr>
      <tr><th>Cylindrée</th><td>${m.cc ? esc(m.cc) + " cm³" : "—"}</td></tr>
      <tr><th>Type</th><td>${esc(TYPES[m.type] || m.type)}</td></tr>
      <tr><th>Moteur</th><td>${m.mot === "elec" ? "Électrique" : esc(m.mot)}</td></tr>
      <tr><th>Transmission</th><td>${esc({ chaine: "Chaîne", courroie: "Courroie", cardan: "Cardan", variateur: "Variateur" }[m.tr] || "")}</td></tr>
    </table></div>
  <label>Kilométrage actuel</label>
  <input id="kmIn" type="number" inputmode="numeric" value="${esc(m.km)}">
  <button class="btn" onclick="updKm('${m.id}')">💾 Enregistrer le kilométrage</button>
  ${S.cur !== m.id ? `<button class="btn sec" onclick="S.cur='${m.id}';save();go('#/')">✅ Sélectionner cette moto</button>` : `<p class="mut">✅ C'est la moto sélectionnée.</p>`}
  <button class="btn sec" style="color:var(--bad)" onclick="delMoto('${m.id}')">🗑️ Supprimer</button>`;
}, "home");
function updKm(id) {
  const m = S.motos.find((x) => x.id === id);
  const v = parseInt($("#kmIn").value, 10);
  if (isNaN(v) || v < 0) { alertBox("Kilométrage invalide."); return; }
  if (v < m.km) { modal(`<p>Le nouveau kilométrage (${v} km) est inférieur à l'ancien (${m.km} km). Confirmer ?</p>
    <button class="btn" onclick="setKm('${id}',${v})">Confirmer</button><button class="btn sec" onclick="closeModal()">Annuler</button>`); return; }
  setKm(id, v);
}
function setKm(id, v) { const m = S.motos.find((x) => x.id === id); m.km = v; save(); closeModal(); vib(); go("#/"); }
function delMoto(id) {
  modal(`<p>Supprimer cette moto et son carnet d'entretien ?</p>
    <button class="btn" style="background:var(--bad)" onclick="reallyDel('${id}')">Supprimer</button><button class="btn sec" onclick="closeModal()">Annuler</button>`);
}
function reallyDel(id) {
  S.motos = S.motos.filter((m) => m.id !== id);
  S.carnet = S.carnet.filter((c) => c.moto !== id);
  if (S.cur === id) S.cur = S.motos.length ? S.motos[0].id : null;
  save(); closeModal(); go("#/garage");
}

/* ================= Diagnostic ================= */
route(/^\/diag$/, () => {
  setTitle("Diagnostic");
  const m = curMoto();
  return `<p class="mut">${m ? "Pour : <b>" + esc(motoName(m)) + "</b>" : "Astuce : sélectionnez votre moto pour des résultats adaptés."}</p>
  <h2>Quel est le symptôme ?</h2>
  <div class="list">${SYMPTOMS.map((s) => `<a href="#/d/${s[0]}"><span style="font-size:1.6em">${s[1]}</span><span class="grow"><b>${s[2]}</b></span><span class="arrow">›</span></a>`).join("")}</div>
  <h2>Autres outils de diagnostic</h2>
  <div class="list">
    <a href="#/codes"><span style="font-size:1.6em">🔢</span><span class="grow"><b>Codes défaut</b><br><span class="mut small">OBD, codes constructeur, voyant</span></span><span class="arrow">›</span></a>
    <a href="#" onclick="proFeature('Analyse audio du bruit par IA');return false"><span style="font-size:1.6em">🎙️</span><span class="grow"><b>Enregistrer le bruit</b> <span class="badge">Pro</span><br><span class="mut small">Analyse par IA</span></span><span class="arrow">›</span></a>
    <a href="#" onclick="proFeature('Identification de pièce ou de fuite par photo');return false"><span style="font-size:1.6em">📷</span><span class="grow"><b>Photo d'une pièce / fuite</b> <span class="badge">Pro</span><br><span class="mut small">Identification par IA</span></span><span class="arrow">›</span></a>
  </div>`;
}, "diag");

function proFeature(name) {
  modal(`<h2 style="margin-top:0">${esc(name)}</h2>
  <p>Cette fonction utilise un modèle d'IA hébergé sur le serveur MotoMeca (abonnement Pro, connexion requise). Elle n'est pas incluse dans ce prototype hors ligne.</p>
  <p class="mut small">Voir docs/ARCHITECTURE.md : service « ai-gateway ».</p>
  <button class="btn" onclick="closeModal()">Compris</button>`);
}

route(/^\/d\/(.+)$/, (id) => {
  const n = TREE[id];
  if (!n) return "<p>Étape inconnue.</p>";
  setTitle("Diagnostic");
  if (n.q) {
    return `<div class="card"><h2 style="margin-top:0">${esc(n.q)}</h2></div>
      <div class="list">${n.o.map((o) => `<a href="#/d/${o[1]}"><span class="grow">${esc(o[0])}</span><span class="arrow">›</span></a>`).join("")}</div>`;
  }
  const m = curMoto();
  const list = n.r.slice().sort((a, b) => b.p - a.p);
  return `<h1>Causes probables</h1>
    <p class="mut small">Classées de la plus fréquente à la plus rare. Commencez par les vérifications les plus simples.${m ? " Moto : " + esc(motoName(m)) + "." : ""}</p>
    ${list.map((c, i) => `<div class="card cause">
      <div class="row" style="align-items:flex-start"><b style="flex:1">${i + 1}. ${esc(c.c)}</b><span class="badge">${c.p} %</span></div>
      <div class="pct"><div style="width:${c.p}%"></div></div>
      <p class="small">Difficulté <span class="diff">${diffStars(c.d)}</span> · Coût estimé <b>${esc(c.e)}</b></p>
      <p class="small mut">🔎 ${esc(c.v)}</p>
      ${c.f ? ficheLink(c.f) : ""}
    </div>`).join("")}
    <p class="mut small">Fréquences et coûts : estimations indicatives (pièces + main-d'œuvre garage). En cas de doute sur la sécurité (freins, direction, pneus), ne roulez pas.</p>
    <a class="btn sec" href="#/diag">Recommencer un diagnostic</a>
    <a class="btn sec" href="#/assistant">Demander à l'assistant</a>`;
}, "diag");
function ficheLink(f) {
  if (f === "_codes") return `<a class="btn sm" href="#/codes">Lire les codes défaut</a>`;
  if (f === "_calc") return `<a class="btn sm" href="#/outil/melange">Calculateur mélange 2T</a>`;
  return FICHES[f] ? `<a class="btn sm" href="#/fiche/${f}">📄 Fiche : ${esc(FICHES[f].t)}</a>` : "";
}

route(/^\/codes$/, () => {
  setTitle("Codes défaut");
  setTimeout(() => { const i = $("#codeQ"); if (i) i.oninput = drawCodes; drawCodes(); }, 0);
  return `<div class="infobox small">Codes génériques OBD (norme SAE). Depuis Euro 5, les motos neuves disposent d'une prise OBD. Les codes constructeur et les codes clignotants (Honda, Yamaha, Suzuki…) seront ajoutés modèle par modèle à partir des manuels sous licence.</div>
  <input id="codeQ" placeholder="Rechercher : P0335, capteur, injecteur…">
  <div id="codeList"></div>`;
}, "diag");
function drawCodes() {
  const q = ($("#codeQ").value || "").toLowerCase();
  const l = CODES.filter((c) => !q || c.join(" ").toLowerCase().includes(q));
  $("#codeList").innerHTML = l.map((c) => `<div class="card"><b style="color:var(--acc)">${c[0]}</b> – ${esc(c[1])}<p class="small mut">Causes fréquentes : ${esc(c[2])}</p></div>`).join("") || `<p class="mut">Aucun code trouvé.</p>`;
}

/* ================= Fiches ================= */
route(/^\/fiches$/, () => {
  setTitle("Fiches de réparation");
  return CATEGORIES.map((c) => {
    const items = CATALOG.filter((x) => x.cat === c[0]);
    return `<h2>${c[1]} ${c[2]}</h2><div class="list">${items.map((x) => x.ok
      ? `<a href="#/fiche/${x.id}"><span class="grow"><b>${esc(x.t)}</b><br><span class="mut small">Difficulté <span class="diff">${diffStars(FICHES[x.id].diff)}</span> · ${esc(FICHES[x.id].time)}</span></span><span class="arrow">›</span></a>`
      : `<a href="#" onclick="soon(${CATALOG.indexOf(x)});return false" style="opacity:.55"><span class="grow">${esc(x.t)}</span><span class="badge">bientôt</span></a>`).join("")}</div>`;
  }).join("");
}, "fiches");
function soon(i) { const t = CATALOG[i].t; alertBox(`« ${t} » fait partie des fiches prévues dans les prochaines versions (voir le plan de développement).`); }

let F = { id: null, tab: "steps", cur: 0, handsfree: false };
route(/^\/fiche\/(.+)$/, (id) => {
  const f = FICHES[id];
  if (!f) return "<p>Fiche introuvable.</p>";
  if (F.id !== id) F = { id, tab: "steps", cur: 0, handsfree: false };
  setTitle(f.t);
  setTimeout(drawFiche, 0);
  return `<div id="ficheBox"></div>`;
}, "fiches");

function drawFiche() {
  const f = FICHES[F.id];
  const box = $("#ficheBox");
  if (!box) return;
  const m = curMoto();
  let warn = "";
  if (m && f.needs === "chaine" && m.tr !== "chaine") warn = `<div class="dangerbox">Votre ${esc(motoName(m))} n'a pas de transmission par chaîne : cette fiche ne s'applique pas.</div>`;
  if (m && f.needs4t && m.mot !== "4T") warn = `<div class="dangerbox">Cette fiche concerne les moteurs 4 temps.</div>`;
  const tabs = [["steps", "Étapes"], ["specs", "Couples & données"], ["parts", "Pièces"], ["video", "Vidéo"], ["schema", "Schéma"], ["safety", "Sécurité"]];
  let body = "";
  if (F.tab === "steps") {
    body = f.steps.map((s, i) => `<div class="step ${F.handsfree && i === F.cur ? "cur" : ""}" id="st${i}" onclick="F.cur=${i};${F.handsfree ? "drawFiche();readStep()" : ""}">
      <div class="n">${i + 1}</div><div style="flex:1"><b>${esc(s.t)}</b><p class="small">${esc(s.d)}</p>${s.ill ? `<div class="ill">${ILL[s.ill] || ""}</div>` : ""}</div></div>`).join("")
      + `<div style="height:${F.handsfree ? 70 : 0}px"></div>`;
  } else if (F.tab === "specs") {
    body = `<div class="warnbox small"><b>Valeurs indicatives.</b> Les couples réels dépendent du modèle, du diamètre et de la classe des vis : utilisez le manuel constructeur de votre moto${m ? " (" + esc(motoName(m)) + ")" : ""}. Les données exactes par modèle arriveront avec les licences constructeur.</div>
    <table><tr><th>Élément</th><th>Valeur</th></tr>${f.specs.map((s) => `<tr><td>${s[2] === "torque" ? "🔩 " : "📏 "}${esc(s[0])}</td><td><b>${esc(s[1])}</b></td></tr>`).join("")}</table>`;
  } else if (F.tab === "parts") {
    const q = encodeURIComponent((m ? motoName(m) + " " + m.year + " " : "moto ") + f.t);
    body = `<table><tr><th>Pièce</th><th>Origine</th><th>Équivalents</th></tr>${f.parts.map((p) => `<tr><td><b>${esc(p[0])}</b></td><td class="small">${esc(p[1])}</td><td class="small">${esc(p[2])}</td></tr>`).join("")}</table>
    <a class="btn sec" href="https://www.google.com/search?tbm=shop&q=${q}">🛒 Comparer les prix en ligne</a>
    <p class="mut small">Le comparateur intégré (stocks et prix de fournisseurs partenaires) est prévu en V2.</p>`;
  } else if (F.tab === "video") {
    const q = encodeURIComponent((m ? motoName(m) + " " : "moto ") + f.video);
    body = `<div class="card" style="text-align:center;padding:26px 14px">
      <div style="font-size:3em">🎬</div>
      <p><b>Tutoriel vidéo MotoMeca</b></p>
      <p class="mut small">Les tutoriels maison (chapitres synchronisés aux étapes, ralenti, boucle, téléchargement hors ligne) seront hébergés sur le CDN de l'application. En attendant, voici une recherche ciblée${m ? " pour votre " + esc(motoName(m)) : ""}.</p>
      <a class="btn" href="https://www.youtube.com/results?search_query=${q}">▶ Vidéos YouTube pour ce modèle</a></div>
      <h3>Chapitres</h3>
      <div class="list">${f.steps.map((s, i) => `<a href="#" onclick="F.tab='steps';F.cur=${i};drawFiche();setTimeout(()=>{const e=document.getElementById('st${i}');if(e)e.scrollIntoView({block:'center'})},50);return false">
        <span class="badge">${i + 1}</span><span class="grow">${esc(s.t)}</span><span class="arrow">›</span></a>`).join("")}</div>`;
  } else if (F.tab === "schema") {
    body = schemaHtml(f.schema);
  } else if (F.tab === "safety") {
    body = f.safety.map((s) => `<div class="dangerbox">⚠️ ${esc(s)}</div>`).join("");
  }
  box.innerHTML = `${warn}
    <div class="card">
      <p style="margin-top:0">${esc(f.intro)}</p>
      <div class="row small"><div>Difficulté<br><span class="diff">${diffStars(f.diff)}</span></div><div>Temps<br><b>${esc(f.time)}</b></div><div>Étapes<br><b>${f.steps.length}</b></div></div>
      <details style="margin-top:10px"><summary><b>🧰 Outillage nécessaire (${f.tools.length})</b></summary><ul class="small">${f.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>
    </div>
    <div class="tabs2">${tabs.map((t) => `<button class="${F.tab === t[0] ? "on" : ""}" onclick="F.tab='${t[0]}';drawFiche()">${t[1]}</button>`).join("")}</div>
    ${F.tab === "steps" && !F.handsfree ? `<button class="btn sec" onclick="startHandsfree()">🎧 Mode atelier mains libres</button>` : ""}
    ${body}
    ${F.handsfree && F.tab === "steps" ? `<div class="voicebar">
      <button class="btn sec" onclick="stepMove(-1)">⏮</button>
      <button class="btn sec" onclick="readStep()">🔊</button>
      <button class="btn" onclick="listenCmd()">🎤</button>
      <button class="btn sec" onclick="stepMove(1)">⏭</button>
      <button class="btn sec" onclick="stopHandsfree()">✖</button></div>` : ""}`;
  if (F.tab === "schema") bindSchema();
}

function startHandsfree() {
  F.handsfree = true;
  if (N) N.keepScreenOn(true);
  drawFiche(); readStep();
  if (!N) alertBox("La voix est disponible dans l'application Android.");
}
function stopHandsfree() { F.handsfree = false; if (N) { N.stopSpeaking(); N.keepScreenOn(false); } drawFiche(); }
function readStep() {
  const f = FICHES[F.id]; const s = f.steps[F.cur];
  speak(`Étape ${F.cur + 1} sur ${f.steps.length}. ${s.t}. ${s.d}`);
  const e = document.getElementById("st" + F.cur); if (e) e.scrollIntoView({ block: "center", behavior: "smooth" });
}
function stepMove(d) {
  const f = FICHES[F.id];
  const n = F.cur + d;
  if (n < 0 || n >= f.steps.length) { speak(n < 0 ? "C'est la première étape." : "Dernière étape terminée. Bon travail !"); return; }
  F.cur = n; vib(); drawFiche(); readStep();
}
function listenCmd() { if (N) N.listen(); else alertBox("Reconnaissance vocale disponible dans l'application Android."); }
window.onVoice = function (txt) {
  const t = (txt || "").toLowerCase();
  if (location.hash.startsWith("#/assistant")) { const i = $("#askIn"); if (i) { i.value = txt; ask(); } return; }
  if (!F.handsfree) return;
  if (/suivant|après|ensuite|next/.test(t)) stepMove(1);
  else if (/précédent|precedent|avant|retour/.test(t)) stepMove(-1);
  else if (/répète|repete|encore|relis/.test(t)) readStep();
  else if (/couple|serrage/.test(t)) {
    const f = FICHES[F.id];
    speak("Couples indicatifs : " + f.specs.filter((s) => s[2] === "torque").map((s) => s[0] + " : " + s[1].replace(/N·m/g, "newton mètre").replace(/≈/g, "environ")).join(". "));
  } else if (/stop|arrête|quitte/.test(t)) stopHandsfree();
  else speak("Commande non comprise. Dites suivant, précédent, répète, couples ou stop.");
};
window.onTorchOff = function () { torch = false; const e = $("#torchBtn"); if (e) e.classList.remove("on"); };

/* ================= Illustrations des étapes ================= */
const ILL = {
  paddock: `<svg viewBox="0 0 300 110" width="100%"><circle cx="70" cy="60" r="34" fill="none" stroke="var(--mut)" stroke-width="7"/>
    <path d="M70 60 L170 40 L240 40" stroke="var(--txt)" stroke-width="6" fill="none"/><path d="M40 108 L60 80 L95 80" stroke="var(--acc)" stroke-width="6" fill="none"/>
    <line x1="10" y1="108" x2="290" y2="108" stroke="var(--line)" stroke-width="2"/><text x="105" y="100" fill="var(--acc)" font-size="13">béquille d'atelier : roue décollée</text></svg>`,
  derive: `<svg viewBox="0 0 300 100" width="100%"><g fill="none" stroke="var(--mut)" stroke-width="4">${[0, 1, 2, 3].map((i) => `<rect x="${30 + i * 50}" y="35" width="60" height="30" rx="15"/>`).join("")}</g>
    <circle cx="145" cy="50" r="6" fill="var(--acc)"/><path d="M145 5 L145 38" stroke="var(--acc)" stroke-width="5"/><text x="160" y="20" fill="var(--acc)" font-size="13">chasser l'axe</text></svg>`,
  rivet: `<svg viewBox="0 0 300 110" width="100%"><rect x="40" y="35" width="120" height="40" rx="20" fill="none" stroke="var(--mut)" stroke-width="4"/>
    <circle cx="70" cy="55" r="9" fill="var(--acc)"/><circle cx="130" cy="55" r="9" fill="var(--acc)"/>
    <path d="M185 40 q20 15 0 30" stroke="var(--txt)" fill="none" stroke-width="3"/><text x="200" y="45" fill="var(--txt)" font-size="12">tête en</text><text x="200" y="62" fill="var(--txt)" font-size="12">champignon</text>
    <text x="40" y="100" fill="var(--acc)" font-size="12">Ø de tête : mesurer au pied à coulisse</text></svg>`,
  fleche: `<svg viewBox="0 0 300 120" width="100%"><circle cx="50" cy="60" r="18" fill="none" stroke="var(--mut)" stroke-width="4"/><circle cx="250" cy="60" r="40" fill="none" stroke="var(--mut)" stroke-width="4"/>
    <line x1="50" y1="42" x2="250" y2="20" stroke="var(--txt)" stroke-width="3"/><path d="M50 78 Q150 108 250 100" stroke="var(--txt)" stroke-width="3" fill="none"/>
    <line x1="150" y1="80" x2="150" y2="100" stroke="var(--acc)" stroke-width="3"/><text x="158" y="94" fill="var(--acc)" font-size="13">flèche</text></svg>`,
  etrier: `<svg viewBox="0 0 300 110" width="100%"><path d="M30 55 A70 70 0 0 1 170 55" stroke="var(--mut)" stroke-width="10" fill="none"/>
    <rect x="70" y="10" width="70" height="45" rx="8" fill="var(--card)" stroke="var(--txt)" stroke-width="3"/><line x1="78" y1="22" x2="132" y2="22" stroke="var(--acc)" stroke-width="4"/>
    <text x="150" y="25" fill="var(--acc)" font-size="13">axe des plaquettes</text><text x="150" y="75" fill="var(--txt)" font-size="13">vis de fixation</text>
    <circle cx="80" cy="50" r="4" fill="var(--txt)"/><circle cx="130" cy="50" r="4" fill="var(--txt)"/></svg>`,
  huile: `<svg viewBox="0 0 300 110" width="100%"><rect x="60" y="10" width="140" height="60" rx="10" fill="none" stroke="var(--mut)" stroke-width="4"/>
    <rect x="120" y="70" width="20" height="10" fill="var(--txt)"/><path d="M130 82 Q126 95 130 100 Q134 95 130 82" fill="var(--acc)"/>
    <rect x="90" y="96" width="80" height="12" rx="3" fill="none" stroke="var(--txt)" stroke-width="2"/><text x="205" y="80" fill="var(--acc)" font-size="13">bouchon</text></svg>`
};

/* ================= Schémas interactifs ================= */
const SCHEMAS = {
  transmission: {
    t: "Vue éclatée – transmission secondaire",
    parts: {
      pignon: ["Pignon de sortie de boîte", "Nombre de dents gravé. Typiquement 14 à 17 dents sur une moyenne cylindrée.", "Réf. via VIN · équivalents JT, Afam, Renthal"],
      chaine: ["Chaîne à joints toriques / X-ring", "Pas (520/525/530) et nombre de maillons gravés sur les plaques.", "Réf. via VIN · DID, RK, Regina"],
      couronne: ["Couronne", "Fixée au porte-couronne par 4 à 6 écrous, serrage en étoile.", "Réf. via VIN · JT, Afam, Renthal"],
      porte: ["Porte-couronne + tampons", "Les tampons caoutchouc amortissent les à-coups. À contrôler à chaque kit.", "Pièce d'origine"],
      axe: ["Axe de roue", "Graisser légèrement au remontage. Serrage au couple obligatoire.", "Pièce d'origine"],
      tendeur: ["Tendeurs / repères", "Les repères doivent être identiques des deux côtés pour l'alignement.", "Pièce d'origine"],
      cache: ["Cache-pignon", "Protège le pignon ; parfois support du récepteur d'embrayage.", "Pièce d'origine"]
    },
    svg: `<svg viewBox="0 0 340 230" width="100%">
      <g class="part" data-p="couronne"><circle cx="250" cy="115" r="62" fill="var(--card2)" stroke="var(--acc)" stroke-width="5" stroke-dasharray="6 4"/><circle cx="250" cy="115" r="62" fill="none" stroke="transparent" stroke-width="16"/></g>
      <g class="part" data-p="porte"><circle cx="250" cy="115" r="34" fill="var(--card)" stroke="var(--mut)" stroke-width="4"/>${[0, 1, 2, 3, 4].map((i) => { const a = i * 72 * Math.PI / 180; return `<circle cx="${250 + 46 * Math.cos(a)}" cy="${115 + 46 * Math.sin(a)}" r="4" fill="var(--txt)"/>`; }).join("")}</g>
      <g class="part" data-p="axe"><circle cx="250" cy="115" r="9" fill="var(--txt)"/></g>
      <g class="part" data-p="tendeur"><rect x="296" y="108" width="40" height="14" rx="3" fill="var(--mut)"/><line x1="306" y1="108" x2="306" y2="122" stroke="var(--bg)"/><line x1="316" y1="108" x2="316" y2="122" stroke="var(--bg)"/></g>
      <g class="part" data-p="chaine"><path d="M60 92 L250 53 M60 138 L250 177" stroke="transparent" stroke-width="26"/><path d="M60 92 L250 53 M60 138 L250 177" stroke="var(--txt)" stroke-width="8" stroke-dasharray="10 4"/></g>
      <g class="part" data-p="cache"><path d="M18 70 h70 v90 h-70 z" fill="none" stroke="var(--info)" stroke-width="3" stroke-dasharray="5 5"/><path d="M18 70 h70 v90 h-70 z" fill="none" stroke="transparent" stroke-width="14"/></g>
      <g class="part" data-p="pignon"><circle cx="60" cy="115" r="23" fill="var(--card2)" stroke="var(--acc)" stroke-width="5" stroke-dasharray="4 3"/><circle cx="60" cy="115" r="6" fill="var(--txt)"/></g>
      <text x="10" y="222" fill="var(--mut)" font-size="12">Touchez une pièce pour afficher ses infos</text></svg>`
  },
  etrier: {
    t: "Vue éclatée – étrier de frein radial",
    parts: {
      corps: ["Corps d'étrier", "Fixation radiale par 2 vis. Ne jamais ouvrir les deux moitiés d'un étrier monobloc/assemblé.", "Pièce d'origine"],
      pistons: ["Pistons (x4)", "Nettoyer à l'eau savonneuse, jamais d'outil métallique.", "Kit joints de réfection"],
      plaquettes: ["Plaquettes", "Remplacer à la limite d'usure (rainure témoin).", "Réf. via VIN · Brembo, EBC, SBS, Ferodo"],
      axe: ["Axe des plaquettes", "Couple faible (≈ 15–18 N·m), vérifier l'usure (rainures).", "Pièce d'origine"],
      ressort: ["Ressort anti-bruit", "Respecter le sens de montage (flèche vers l'avant sur certains).", "Pièce d'origine"],
      purge: ["Vis de purge", "Serrage léger, capuchon toujours en place.", "Pièce d'origine"],
      disque: ["Disque", "Épaisseur mini gravée (MIN TH). Voile limite ≈ 0,3 mm en général.", "Brembo, Galfer, EBC…"]
    },
    svg: `<svg viewBox="0 0 340 220" width="100%">
      <g class="part" data-p="disque"><path d="M20 200 A150 150 0 0 1 320 200" stroke="var(--mut)" stroke-width="16" fill="none"/></g>
      <g class="part" data-p="corps"><rect x="90" y="40" width="160" height="80" rx="14" fill="var(--card2)" stroke="var(--txt)" stroke-width="3"/></g>
      <g class="part" data-p="pistons">${[0, 1, 2, 3].map((i) => `<circle cx="${118 + i * 35}" cy="95" r="12" fill="var(--card)" stroke="var(--acc)" stroke-width="3"/>`).join("")}</g>
      <g class="part" data-p="plaquettes"><rect x="102" y="122" width="136" height="16" rx="4" fill="var(--acc)"/></g>
      <g class="part" data-p="axe"><rect x="80" y="55" width="180" height="7" rx="3" fill="var(--info)"/></g>
      <g class="part" data-p="ressort"><path d="M120 70 L220 70 L210 78 L130 78 Z" fill="var(--warn)"/></g>
      <g class="part" data-p="purge"><rect x="236" y="28" width="12" height="18" fill="var(--ok)"/></g>
      <text x="10" y="215" fill="var(--mut)" font-size="12">Touchez une pièce pour afficher ses infos</text></svg>`
  },
  huile: {
    t: "Circuit de lubrification (4T, carter humide)",
    parts: {
      carter: ["Carter d'huile", "Réserve d'huile. Bouchon de vidange au point bas (aimanté).", "Rondelle neuve à chaque vidange"],
      crepine: ["Crépine", "Pré-filtre à l'aspiration de la pompe. À nettoyer lors d'une révision moteur.", "Pièce d'origine"],
      pompe: ["Pompe à huile", "Entraînée par le moteur, met le circuit sous pression.", "Pièce d'origine"],
      filtre: ["Filtre à huile", "Remplacé à chaque vidange. Huiler le joint au montage.", "Hiflofiltro, K&N, Mahle…"],
      mano: ["Mano-contact de pression", "Allume le voyant rouge si la pression chute : arrêt immédiat.", "Pièce d'origine"],
      vilo: ["Vilebrequin / bielles", "Paliers lubrifiés sous pression.", "—"],
      culasse: ["Culasse / arbres à cames", "L'huile remonte puis redescend par gravité vers le carter.", "—"]
    },
    svg: `<svg viewBox="0 0 340 240" width="100%">
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--acc)"/></marker></defs>
      <g class="part" data-p="culasse"><rect x="100" y="10" width="140" height="40" rx="8" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="120" y="35" fill="var(--txt)" font-size="12">Culasse / cames</text></g>
      <g class="part" data-p="vilo"><rect x="100" y="95" width="140" height="40" rx="8" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="130" y="120" fill="var(--txt)" font-size="12">Vilebrequin</text></g>
      <g class="part" data-p="carter"><path d="M60 180 h220 v45 h-220 z" fill="rgba(255,122,26,.15)" stroke="var(--acc)" stroke-width="2"/><text x="135" y="210" fill="var(--txt)" font-size="12">Carter</text></g>
      <g class="part" data-p="crepine"><rect x="80" y="192" width="30" height="14" fill="var(--mut)"/></g>
      <g class="part" data-p="pompe"><circle cx="40" cy="150" r="16" fill="var(--card)" stroke="var(--acc)" stroke-width="3"/><text x="31" y="155" fill="var(--txt)" font-size="11">P</text></g>
      <g class="part" data-p="filtre"><rect x="20" y="70" width="40" height="40" rx="6" fill="var(--card)" stroke="var(--info)" stroke-width="3"/><text x="27" y="95" fill="var(--txt)" font-size="10">filtre</text></g>
      <g class="part" data-p="mano"><circle cx="75" cy="60" r="8" fill="var(--bad)"/></g>
      <path d="M95 195 L50 165" stroke="var(--acc)" stroke-width="3" marker-end="url(#ar)" fill="none"/>
      <path d="M40 134 L40 112" stroke="var(--acc)" stroke-width="3" marker-end="url(#ar)" fill="none"/>
      <path d="M60 85 L98 112" stroke="var(--acc)" stroke-width="3" marker-end="url(#ar)" fill="none"/>
      <path d="M40 70 L40 30 L98 30" stroke="var(--acc)" stroke-width="3" marker-end="url(#ar)" fill="none"/>
      <path d="M240 30 L300 30 L300 175" stroke="var(--mut)" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#ar)" fill="none"/>
      <path d="M240 115 L270 115 L270 175" stroke="var(--mut)" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#ar)" fill="none"/></svg>`
  },
  charge: {
    t: "Schéma électrique – circuit de charge et démarrage (générique)",
    parts: {
      stator: ["Stator (alternateur)", "Produit du courant alternatif triphasé – 3 fils souvent JAUNES (Y).", "Fils : Jaune / Jaune / Jaune"],
      reg: ["Régulateur / redresseur", "Convertit en continu et limite la tension (≈ 13,5–14,8 V).", "Sortie : Rouge (R) = +, Vert (G) = masse (code japonais courant)"],
      batt: ["Batterie 12 V", "Débrancher (–) en premier, rebrancher (+) en premier.", "Rouge = +, Noir/Vert = –"],
      fuse: ["Fusible principal", "Souvent 20–30 A, près du relais de démarreur.", "Rouge"],
      relais: ["Relais de démarreur", "Commande le fort courant du démarreur.", "Bobine : Jaune/Rouge (Y/R) – Vert/Jaune (G/Y) selon marques"],
      dem: ["Démarreur", "Fort courant (≈ 100 A) au démarrage.", "Câble épais"],
      cle: ["Contacteur à clé", "Alimente le circuit après contact.", "Rouge → Noir (Bk) après contact (Honda)"]
    },
    svg: `<svg viewBox="0 0 340 250" width="100%">
      <g class="part" data-p="stator"><circle cx="40" cy="60" r="26" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="24" y="65" fill="var(--txt)" font-size="11">Stator</text></g>
      <path d="M66 50 H120 M66 60 H120 M66 70 H120" stroke="#ffd60a" stroke-width="3"/>
      <g class="part" data-p="reg"><rect x="120" y="35" width="60" height="50" rx="6" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="128" y="64" fill="var(--txt)" font-size="11">Régul.</text></g>
      <path d="M180 50 H230 V120" stroke="#ff3b30" stroke-width="3" fill="none"/>
      <path d="M180 75 H200 V230" stroke="#34c759" stroke-width="3" fill="none"/>
      <g class="part" data-p="fuse"><rect x="222" y="120" width="16" height="26" fill="var(--warn)"/></g>
      <path d="M230 146 V170" stroke="#ff3b30" stroke-width="3"/>
      <g class="part" data-p="batt"><rect x="200" y="170" width="70" height="45" rx="5" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="214" y="198" fill="var(--txt)" font-size="12">12 V</text></g>
      <path d="M250 170 V150 H290" stroke="#ff3b30" stroke-width="5" fill="none"/>
      <g class="part" data-p="relais"><rect x="290" y="130" width="40" height="40" rx="5" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="294" y="155" fill="var(--txt)" font-size="10">Relais</text></g>
      <path d="M310 170 V200" stroke="#ff3b30" stroke-width="5"/>
      <g class="part" data-p="dem"><circle cx="310" cy="218" r="18" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="302" y="222" fill="var(--txt)" font-size="10">M</text></g>
      <path d="M230 120 V100 H270" stroke="#ff3b30" stroke-width="2" fill="none"/>
      <g class="part" data-p="cle"><rect x="270" y="85" width="50" height="30" rx="5" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="278" y="104" fill="var(--txt)" font-size="10">Clé</text></g>
      <path d="M200 230 H120" stroke="#34c759" stroke-width="3"/><text x="70" y="235" fill="var(--mut)" font-size="11">masse</text>
      <text x="10" y="140" fill="#ffd60a" font-size="11">■ Jaune : AC stator</text><text x="10" y="156" fill="#ff3b30" font-size="11">■ Rouge : +12 V</text><text x="10" y="172" fill="#34c759" font-size="11">■ Vert : masse</text></svg>`
  },
  frein: {
    t: "Circuit de freinage hydraulique avant",
    parts: {
      mc: ["Maître-cylindre + bocal", "Niveau entre MIN et MAX. Liquide DOT 4 courant.", "Pièce d'origine"],
      durite: ["Durite", "Durites aviation inox : meilleure fermeté.", "Rondelles cuivre neuves aux banjos"],
      etr1: ["Étrier gauche", "Purger par la vis du haut.", "—"],
      etr2: ["Étrier droit", "Purger par la vis du haut.", "—"],
      abs: ["Modulateur ABS", "Ne pas laisser d'air y entrer ; purge spécifique sur certains modèles.", "Pièce d'origine"]
    },
    svg: `<svg viewBox="0 0 340 220" width="100%">
      <g class="part" data-p="mc"><rect x="140" y="10" width="60" height="34" rx="6" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="150" y="32" fill="var(--txt)" font-size="11">Maître-c.</text></g>
      <g class="part" data-p="abs"><rect x="145" y="80" width="50" height="34" rx="6" fill="var(--card2)" stroke="var(--info)" stroke-width="2"/><text x="157" y="102" fill="var(--txt)" font-size="11">ABS</text></g>
      <g class="part" data-p="durite"><path d="M170 44 V80 M170 114 V140 L60 170 M170 140 L280 170" stroke="transparent" stroke-width="22" fill="none"/><path d="M170 44 V80 M170 114 V140 L60 170 M170 140 L280 170" stroke="var(--acc)" stroke-width="4" fill="none"/></g>
      <g class="part" data-p="etr1"><rect x="30" y="165" width="60" height="34" rx="8" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="40" y="186" fill="var(--txt)" font-size="11">Étrier G</text></g>
      <g class="part" data-p="etr2"><rect x="250" y="165" width="60" height="34" rx="8" fill="var(--card2)" stroke="var(--txt)" stroke-width="2"/><text x="260" y="186" fill="var(--txt)" font-size="11">Étrier D</text></g></svg>`
  }
};

function schemaHtml(id) {
  const s = SCHEMAS[id];
  if (!s) return "<p>Schéma indisponible.</p>";
  return `<h3>${esc(s.t)}</h3><div class="card" id="schemaSvg" data-s="${id}">${s.svg}</div>
    <div id="partInfo" class="card mut">Touchez une pièce du schéma.</div>
    <button class="btn sec" onclick="proFeature('Export PDF et impression des schémas')">📄 Exporter en PDF</button>`;
}
function bindSchema() {
  const box = $("#schemaSvg"); if (!box) return;
  const s = SCHEMAS[box.dataset.s];
  box.querySelectorAll(".part").forEach((g) => {
    g.addEventListener("click", () => {
      box.querySelectorAll(".part").forEach((x) => x.classList.remove("sel"));
      g.classList.add("sel");
      const p = s.parts[g.dataset.p];
      if (p) { $("#partInfo").classList.remove("mut"); $("#partInfo").innerHTML = `<b style="color:var(--acc)">${esc(p[0])}</b><p class="small">${esc(p[1])}</p><p class="small mut">🔖 ${esc(p[2])}</p>`; vib(15); }
    });
  });
}
route(/^\/schemas$/, () => {
  setTitle("Schémas techniques");
  return `<div class="list">${Object.keys(SCHEMAS).map((k) => `<a href="#/schema/${k}"><span style="font-size:1.5em">📐</span><span class="grow">${esc(SCHEMAS[k].t)}</span><span class="arrow">›</span></a>`).join("")}
    <a href="#/schema/calage"><span style="font-size:1.5em">⏱️</span><span class="grow">Repères de calage de distribution</span><span class="arrow">›</span></a></div>
    <p class="mut small">Les vues éclatées complètes avec références d'origine (par modèle) seront issues des microfiches constructeur sous licence.</p>`;
}, "fiches");
route(/^\/schema\/(.+)$/, (id) => {
  if (id === "calage") {
    setTitle("Calage de distribution");
    return `<div class="dangerbox">Un mauvais calage peut provoquer le contact soupapes/pistons et détruire le moteur. Suivez impérativement le manuel de votre modèle.</div>
    <div class="card"><h3 style="margin-top:0">Principe général (4T à chaîne de distribution)</h3>
    <ol class="small"><li>Déposer les bougies pour tourner le moteur facilement à la main, dans le sens normal de rotation.</li>
    <li>Amener le cylindre de référence au point mort haut (PMH) compression : repère « T » (ou trait indiqué) du volant aligné avec le repère du carter (regard de calage).</li>
    <li>Vérifier que les repères des pignons d'arbres à cames sont alignés avec le plan de joint de la culasse (ou entre eux), selon le dessin du manuel.</li>
    <li>Compter les maillons ou axes entre les repères quand le manuel l'exige.</li>
    <li>Après remontage du tendeur, faire 2 tours complets à la main et revérifier tous les repères avant de démarrer.</li></ol></div>
    <p class="mut small">Les photos des repères par modèle (« T », « IN/EX », flèches) proviendront des manuels sous licence.</p>`;
  }
  const s = SCHEMAS[id]; if (!s) return "<p>Schéma introuvable.</p>";
  setTitle("Schéma");
  setTimeout(bindSchema, 0);
  return schemaHtml(id);
}, "fiches");

/* ================= Entretien ================= */
function itemsFor(m) {
  return MAINT.filter((x) => !(x.only4t && m.mot !== "4T") && !(x.onlyChain && m.tr !== "chaine") && !(x.onlyWater && m.ref !== "eau"));
}
function dueItems(m) {
  return itemsFor(m).map((x) => {
    const last = S.carnet.filter((c) => c.moto === m.id && c.op === x.id).sort((a, b) => b.km - a.km || (b.date > a.date ? 1 : -1))[0];
    let state = "ok", info = "";
    if (!last) { state = "warn"; info = "jamais enregistré"; }
    else {
      const parts = [];
      let worst = 1;
      if (x.km) { const left = last.km + x.km - m.km; parts.push(left >= 0 ? `dans ${left.toLocaleString("fr-FR")} km` : `dépassé de ${(-left).toLocaleString("fr-FR")} km`); worst = Math.min(worst, left / x.km); }
      if (x.mois) {
        const d = new Date(last.date); d.setMonth(d.getMonth() + x.mois);
        const days = Math.round((d - new Date()) / 86400000);
        parts.push(days >= 0 ? `avant le ${d.toLocaleDateString("fr-FR")}` : `en retard de ${-days} j`);
        worst = Math.min(worst, days / (x.mois * 30));
      }
      state = worst < 0 ? "bad" : worst < 0.1 ? "warn" : "ok";
      info = parts.join(" · ");
    }
    return Object.assign({}, x, { state, info, last });
  });
}
function badge(st) { return st === "bad" ? `<span class="badge b-bad">À faire</span>` : st === "warn" ? `<span class="badge b-warn">Bientôt</span>` : `<span class="badge b-ok">OK</span>`; }

let entTab = "plan";
route(/^\/entretien$/, () => {
  setTitle("Entretien");
  const m = curMoto();
  if (!m) return `<p>Sélectionnez d'abord une moto.</p><a class="btn" href="#/ajout">➕ Ajouter ma moto</a>`;
  const tabs = [["plan", "Plan"], ["carnet", "Carnet"], ["hiver", "Hivernage"]];
  let body = "";
  if (entTab === "plan") {
    body = `<div class="infobox small">Intervalles <b>génériques</b>. Le plan constructeur exact de votre ${esc(motoName(m))} remplacera ces valeurs dans la version sous licence.</div>
      ${dueItems(m).map((d) => `<div class="card"><div class="row"><b style="flex:3">${esc(d.t)}</b>${badge(d.state)}</div>
      <p class="small mut">Tous les ${[d.km ? d.km.toLocaleString("fr-FR") + " km" : "", d.mois ? d.mois + " mois" : ""].filter(Boolean).join(" ou ")} · ${esc(d.info)}</p>
      <button class="btn sm" onclick="addEntry('${d.id}')">✔ Marquer comme fait</button>${d.fiche ? `<a class="btn sec sm" href="#/fiche/${d.fiche}">📄 Fiche</a>` : ""}</div>`).join("")}`;
  } else if (entTab === "carnet") {
    const list = S.carnet.filter((c) => c.moto === m.id).sort((a, b) => b.km - a.km);
    const total = list.reduce((s, c) => s + (parseFloat(c.cost) || 0), 0);
    body = `<button class="btn" onclick="addEntry('')">➕ Nouvelle intervention</button>
      <p class="mut small">${list.length} intervention(s) · total ${total.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</p>
      ${list.map((c) => `<div class="card"><div class="row"><b style="flex:3">${esc(opName(c.op))}</b><span class="mut small" style="text-align:right">${new Date(c.date).toLocaleDateString("fr-FR")}</span></div>
        <p class="small">${Number(c.km).toLocaleString("fr-FR")} km${c.cost ? " · " + esc(c.cost) + " €" : ""}${c.who ? " · " + esc(c.who) : ""}</p>${c.note ? `<p class="small mut">${esc(c.note)}</p>` : ""}
        <button class="btn sec sm" onclick="delEntry('${c.id}')">Supprimer</button></div>`).join("")}
      ${list.length ? `<button class="btn sec" onclick="exportCarnet()">📤 Exporter le carnet (texte)</button>` : ""}
      <p class="mut small">Photos et factures jointes : prévues en V1 (stockage sécurisé dans le cloud).</p>`;
  } else {
    body = `<h3>❄️ Préparation à l'hivernage</h3>${checklist("h", HIVERNAGE)}<h3>🌱 Remise en route</h3>${checklist("r", REMISE)}
      <button class="btn sec" onclick="S.done={};save();render()">Réinitialiser les listes</button>`;
  }
  return `<p class="mut">${esc(motoName(m))} · <b>${Number(m.km).toLocaleString("fr-FR")} km</b> <a href="#/moto/${m.id}" style="color:var(--acc)">modifier</a></p>
    <div class="tabs2">${tabs.map((t) => `<button class="${entTab === t[0] ? "on" : ""}" onclick="entTab='${t[0]}';render()">${t[1]}</button>`).join("")}</div>${body}`;
}, "entretien");
function checklist(p, arr) {
  return `<div class="list">${arr.map((t, i) => { const k = p + i; return `<button class="item" onclick="S.done['${k}']=!S.done['${k}'];save();render()">
    <span style="font-size:1.4em">${S.done[k] ? "☑️" : "⬜"}</span><span class="grow ${S.done[k] ? "mut" : ""}">${esc(t)}</span></button>`; }).join("")}</div>`;
}
function opName(id) { const x = MAINT.find((y) => y.id === id); return x ? x.t : (id || "Autre intervention"); }
function addEntry(op) {
  const m = curMoto();
  modal(`<h2 style="margin-top:0">Intervention</h2>
    <label>Opération</label><select id="ceOp">${itemsFor(m).map((x) => `<option value="${x.id}" ${x.id === op ? "selected" : ""}>${esc(x.t)}</option>`).join("")}<option value="autre" ${op ? "" : "selected"}>Autre…</option></select>
    <input id="ceOther" placeholder="Décrire l'intervention (si « Autre »)">
    <div class="row"><div><label>Date</label><input id="ceDate" type="date" value="${today()}"></div><div><label>Km</label><input id="ceKm" type="number" inputmode="numeric" value="${m.km}"></div></div>
    <div class="row"><div><label>Coût (€)</label><input id="ceCost" type="number" inputmode="decimal"></div><div><label>Par</label><select id="ceWho"><option>Moi-même</option><option>Garage</option><option>Concession</option></select></div></div>
    <label>Notes / références pièces</label><textarea id="ceNote" rows="2"></textarea>
    <button class="btn" onclick="saveEntry()">Enregistrer</button><button class="btn sec" onclick="closeModal()">Annuler</button>`);
}
function saveEntry() {
  const m = curMoto();
  let op = $("#ceOp").value;
  if (op === "autre") op = $("#ceOther").value.trim() || "Autre intervention";
  const km = parseInt($("#ceKm").value, 10) || m.km;
  S.carnet.push({ id: uid(), moto: m.id, op, date: $("#ceDate").value || today(), km, cost: $("#ceCost").value, who: $("#ceWho").value, note: $("#ceNote").value.trim() });
  if (km > m.km) m.km = km;
  save(); closeModal(); vib(); render();
}
function delEntry(id) { S.carnet = S.carnet.filter((c) => c.id !== id); save(); render(); }
function exportCarnet() {
  const m = curMoto();
  const txt = `Carnet d'entretien – ${motoName(m)} (${m.year})\nKilométrage : ${m.km} km\n\n` +
    S.carnet.filter((c) => c.moto === m.id).sort((a, b) => a.km - b.km).map((c) => `${c.date} · ${c.km} km · ${opName(c.op)}${c.cost ? " · " + c.cost + " €" : ""} · ${c.who}${c.note ? "\n   " + c.note : ""}`).join("\n");
  modal(`<h2 style="margin-top:0">Export</h2><p class="small mut">Copiez ce texte (appui long) pour l'envoyer ou l'archiver. L'export PDF certifié pour la revente est prévu en V1.</p>
    <textarea rows="12" readonly>${esc(txt)}</textarea><button class="btn" onclick="closeModal()">Fermer</button>`);
}

/* ================= Outils ================= */
route(/^\/outils$/, () => {
  setTitle("Outils");
  return `<h2>Calculateurs</h2><div class="grid">
    ${tile("#/outil/rapport", "⚙️", "Transmission", "Pignon / couronne")}
    ${tile("#/outil/cylindree", "🧮", "Cylindrée", "Alésage × course")}
    ${tile("#/outil/melange", "🛢️", "Mélange 2T", "Huile / essence")}
    ${tile("#/outil/unites", "🔁", "Conversions", "Couple, pression…")}
  </div>
  <h2>Atelier</h2><div class="grid">
    ${tile("#/outil/lampe", "🔦", "Lampe torche", "Flash du téléphone")}
    ${tile("#/outil/niveau", "🫧", "Niveau à bulle", "Capteurs du téléphone")}
    ${tile("#/outil/minuteur", "⏱️", "Minuteur", "Séchage, purge…")}
    ${tile("#/outil/outillage", "🧰", "Outillage", "Par niveau")}
  </div>
  <h2>Pièces & pros</h2><div class="list">
    <a href="#" onclick="partsSearch();return false"><span style="font-size:1.5em">🛒</span><span class="grow"><b>Rechercher une pièce</b><br><span class="mut small">Comparateur intégré en V2</span></span><span class="arrow">›</span></a>
    <a href="https://www.google.com/maps/search/garage+moto" ><span style="font-size:1.5em">📍</span><span class="grow"><b>Garages moto à proximité</b><br><span class="mut small">Ouvre la carte</span></span><span class="arrow">›</span></a>
    <a href="#" onclick="dealer();return false"><span style="font-size:1.5em">🏢</span><span class="grow"><b>Concessionnaires de ma marque</b></span><span class="arrow">›</span></a>
  </div>
  <h2>Réglages</h2><div class="list">
    <button class="item" onclick="S.light=!S.light;save();render()"><span style="font-size:1.4em">${S.light ? "☀️" : "🌙"}</span><span class="grow">Thème : <b>${S.light ? "clair" : "sombre"}</b></span></button>
    <button class="item" onclick="S.big=!S.big;save();render()"><span style="font-size:1.4em">🧤</span><span class="grow">Mode gants (gros texte) : <b>${S.big ? "activé" : "désactivé"}</b></span></button>
    <a href="#/apropos"><span style="font-size:1.4em">ℹ️</span><span class="grow">À propos & confidentialité (RGPD)</span><span class="arrow">›</span></a>
  </div>`;
}, "outils");
function partsSearch() {
  const m = curMoto();
  window._psPrefix = m ? motoName(m) + " " + m.year : "moto";
  modal(`<h2 style="margin-top:0">Rechercher une pièce</h2><label>Pièce</label><input id="psQ" placeholder="ex. filtre à huile, plaquettes avant">
  <button class="btn" onclick="doPartsSearch()">Rechercher</button>
  <button class="btn sec" onclick="closeModal()">Annuler</button>`);
}
function doPartsSearch() {
  const url = "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(window._psPrefix + " " + $("#psQ").value);
  closeModal();
  if (N) N.openUrl(url); else location.href = url;
}
function dealer() {
  const m = curMoto();
  const q = encodeURIComponent("concessionnaire " + (m ? m.brand : "moto"));
  if (N) N.openUrl("https://www.google.com/maps/search/" + q); else location.href = "https://www.google.com/maps/search/" + q;
}

route(/^\/outil\/(\w+)$/, (k) => {
  const T = TOOLS[k]; if (!T) return "<p>Outil inconnu.</p>";
  setTitle(T.t);
  setTimeout(() => T.init && T.init(), 0);
  return T.html();
}, "outils");

let torch = false, timers = [];
function stopTimers() { timers.forEach((t) => clearInterval(t)); timers = []; window.ondeviceorientation = null; if (torch && N) { N.torch(false); torch = false; } }

const TOOLS = {
  rapport: {
    t: "Rapport de transmission",
    html: () => `<div class="row"><div><label>Pignon (dents)</label><input id="p1" type="number" value="16"></div><div><label>Couronne (dents)</label><input id="c1" type="number" value="43"></div></div>
      <h3>Comparer avec</h3><div class="row"><div><label>Pignon</label><input id="p2" type="number" value="15"></div><div><label>Couronne</label><input id="c2" type="number" value="45"></div></div>
      <div id="rOut" class="card"></div>`,
    init: () => {
      const f = () => {
        const p1 = +$("#p1").value, c1 = +$("#c1").value, p2 = +$("#p2").value, c2 = +$("#c2").value;
        if (!p1 || !c1 || !p2 || !c2) { $("#rOut").innerHTML = "Renseignez toutes les dentures."; return; }
        const r1 = c1 / p1, r2 = c2 / p2, d = (r1 / r2 - 1) * 100;
        $("#rOut").innerHTML = `<p>Rapport actuel : <b>${r1.toFixed(3)}</b></p><p>Rapport comparé : <b>${r2.toFixed(3)}</b></p>
          <p>Vitesse à régime égal : <b style="color:var(--acc)">${d >= 0 ? "+" : ""}${d.toFixed(1)} %</b></p>
          <p class="small mut">${r2 > r1 ? "Démultiplication plus courte : meilleures accélérations, vitesse max et régime de croisière plus élevé." : r2 < r1 ? "Démultiplication plus longue : régime plus bas sur autoroute, reprises plus molles." : "Rapport identique."}</p>
          <p class="small mut">Rappel : changer le nombre de dents peut nécessiter de modifier la longueur de chaîne et fausser le compteur.</p>`;
      };
      ["p1", "c1", "p2", "c2"].forEach((i) => ($("#" + i).oninput = f)); f();
    }
  },
  cylindree: {
    t: "Cylindrée",
    html: () => `<div class="row"><div><label>Alésage (mm)</label><input id="al" type="number" step="0.01" value="80"></div><div><label>Course (mm)</label><input id="co" type="number" step="0.01" value="68.6"></div></div>
      <label>Nombre de cylindres</label><input id="nc" type="number" value="2"><div id="cOut" class="card"></div>`,
    init: () => {
      const f = () => {
        const a = +$("#al").value, c = +$("#co").value, n = +$("#nc").value;
        const v = Math.PI / 4 * a * a * c * n / 1000;
        $("#cOut").innerHTML = `<p>Cylindrée : <b style="color:var(--acc);font-size:1.3em">${v.toFixed(1)} cm³</b></p><p class="small mut">Par cylindre : ${(v / (n || 1)).toFixed(1)} cm³ · Rapport alésage/course : ${(a / c).toFixed(2)} (${a > c ? "super-carré" : a < c ? "longue course" : "carré"})</p>`;
      };
      ["al", "co", "nc"].forEach((i) => ($("#" + i).oninput = f)); f();
    }
  },
  melange: {
    t: "Mélange 2 temps",
    html: () => `<label>Quantité d'essence (litres)</label><input id="ml" type="number" step="0.1" value="5">
      <label>Taux de mélange (préconisation du constructeur ou de l'huile)</label>
      <select id="mr">${[20, 25, 30, 32, 40, 50, 60, 80, 100].map((r) => `<option value="${r}" ${r === 50 ? "selected" : ""}>${r}:1 (${(100 / r).toFixed(1)} %)</option>`).join("")}</select>
      <div id="mOut" class="card"></div>
      <div class="warnbox small">Respectez le taux indiqué par le constructeur de la moto et de l'huile. Les motos avec pompe à huile (graissage séparé) ne demandent pas de mélange.</div>`,
    init: () => {
      const f = () => {
        const l = +$("#ml").value, r = +$("#mr").value;
        $("#mOut").innerHTML = `<p>Huile 2T à ajouter : <b style="color:var(--acc);font-size:1.4em">${Math.round(l * 1000 / r)} ml</b></p><p class="small mut">pour ${l} L d'essence à ${r}:1</p>`;
      };
      $("#ml").oninput = f; $("#mr").onchange = f; f();
    }
  },
  unites: {
    t: "Conversions",
    html: () => `<label>Type</label><select id="uk">${Object.keys(UNITS).map((k) => `<option>${k}</option>`).join("")}</select>
      <label>Valeur</label><input id="uv" type="number" step="any" value="1"><label>Unité de départ</label><select id="uf"></select><div id="uOut" class="card"></div>`,
    init: () => {
      const fill = () => { const u = UNITS[$("#uk").value]; $("#uf").innerHTML = Object.keys(u).map((x) => `<option>${x}</option>`).join(""); calc(); };
      const calc = () => {
        const u = UNITS[$("#uk").value], v = +$("#uv").value, from = $("#uf").value;
        let html = "";
        if (u._f) { html = u._f(v, from); }
        else { const base = v * u[from]; html = Object.keys(u).filter((x) => x !== from).map((x) => `<p>${(base / u[x]).toLocaleString("fr-FR", { maximumFractionDigits: 3 })} <b>${x}</b></p>`).join(""); }
        $("#uOut").innerHTML = html;
      };
      $("#uk").onchange = fill; $("#uv").oninput = calc; $("#uf").onchange = calc; fill();
    }
  },
  lampe: {
    t: "Lampe torche",
    html: () => `<div id="torchBtn" class="torch" onclick="toggleTorch()">🔦</div><p style="text-align:center" class="mut">Touchez pour allumer / éteindre le flash.</p>
      <button class="btn sec" onclick="document.body.style.background=document.body.style.background?'':'#fff'">⬜ Écran blanc (secours)</button>`
  },
  niveau: {
    t: "Niveau à bulle",
    html: () => `<div class="bubble-wrap"><div class="cross"></div><div class="cross2"></div><div id="bub" class="bubble"></div></div>
      <div class="bigtime" id="ang" style="font-size:2em">0,0° / 0,0°</div><p class="mut small" style="text-align:center">Posez le téléphone à plat sur la surface (selle, carter, support de top-case…).</p>`,
    init: () => {
      window.ondeviceorientation = (e) => {
        const b = e.beta || 0, g = e.gamma || 0;
        const x = Math.max(-1, Math.min(1, g / 20)), y = Math.max(-1, Math.min(1, b / 20));
        const el = $("#bub"); if (!el) return;
        el.style.transform = `translate(${-x * 120}px, ${-y * 80}px)`;
        const ok = Math.abs(b) < 1 && Math.abs(g) < 1;
        el.style.background = ok ? "var(--ok)" : "var(--warn)";
        $("#ang").textContent = `${g.toFixed(1).replace(".", ",")}° / ${b.toFixed(1).replace(".", ",")}°`;
      };
    }
  },
  minuteur: {
    t: "Minuteur",
    html: () => `<div class="bigtime" id="tm">00:00</div>
      <div class="grid">${[1, 5, 10, 15, 30, 60].map((m) => `<button class="btn sec" onclick="startTimer(${m * 60})">${m} min</button>`).join("")}</div>
      <button class="btn" onclick="startTimer(0)">⏹ Arrêter</button>
      <p class="mut small">Pratique pour : temps de séchage d'un joint pâte, égouttage de vidange, charge rapide…</p>`
  },
  outillage: {
    t: "Outillage conseillé",
    html: () => Object.keys(TOOLKITS).map((k) => `<h2>${k}</h2><div class="card"><ul class="small">${TOOLKITS[k].map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")
  }
};

const UNITS = {
  "Couple": { "N·m": 1, "kgf·m": 9.80665, "lbf·ft": 1.355818, "lbf·in": 0.1129848 },
  "Pression": { "bar": 1, "psi": 0.0689476, "kPa": 0.01, "kgf/cm²": 0.980665 },
  "Distance": { "km": 1, "mile": 1.609344, "m": 0.001 },
  "Volume": { "L": 1, "ml": 0.001, "US gal": 3.785412, "UK gal": 4.54609, "fl oz (US)": 0.0295735 },
  "Longueur": { "mm": 1, "cm": 10, "pouce": 25.4 },
  "Température": { "°C": 1, "°F": 1, _f: (v, f) => f === "°C" ? `<p>${(v * 9 / 5 + 32).toFixed(1)} <b>°F</b></p>` : `<p>${((v - 32) * 5 / 9).toFixed(1)} <b>°C</b></p>` },
  "Consommation": { "L/100 km": 1, "mpg (UK)": 1, _f: (v, f) => v ? (f === "L/100 km" ? `<p>${(282.481 / v).toFixed(1)} <b>mpg (UK)</b></p>` : `<p>${(282.481 / v).toFixed(2)} <b>L/100 km</b></p>`) : "" }
};

function toggleTorch() {
  if (!N) { alertBox("La lampe nécessite l'application Android."); return; }
  const ok = N.torch(!torch);
  if (ok) { torch = !torch; $("#torchBtn").classList.toggle("on", torch); vib(20); }
  else alertBox("Flash indisponible sur cet appareil.");
}
function startTimer(sec) {
  timers.forEach((t) => clearInterval(t)); timers = [];
  let left = sec;
  const show = () => { const e = $("#tm"); if (e) e.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0"); };
  show();
  if (!sec) return;
  if (N) N.keepScreenOn(true);
  timers.push(setInterval(() => {
    left--; show();
    if (left <= 0) { timers.forEach((t) => clearInterval(t)); timers = []; vib(800); speak("Minuteur terminé."); if (N) N.keepScreenOn(false); }
  }, 1000));
}

/* ================= Assistant (hors ligne) ================= */
let chat = [];
route(/^\/assistant$/, () => {
  setTitle("Assistant mécanique");
  const m = curMoto();
  if (!chat.length) chat.push({ me: false, t: `Bonjour ! Je suis l'assistant MotoMeca${m ? " pour votre <b>" + esc(motoName(m)) + "</b>" : ""}. Décrivez un symptôme ou demandez une opération (ex. « ma moto ne démarre pas », « changer les plaquettes », « code P0335 »).` });
  setTimeout(() => { const c = $("#chatBox"); if (c) c.scrollTop = c.scrollHeight; }, 0);
  return `<div class="infobox small">Version hors ligne : l'assistant cherche dans la base de l'application. Le mécanicien IA conversationnel (Pro, connecté, multilingue) arrivera avec le serveur MotoMeca.</div>
  <div class="chat" id="chatBox">${chat.map((x) => `<div class="msg ${x.me ? "me" : ""}">${x.t}</div>`).join("")}</div>
  <div style="height:130px"></div>
  <div class="voicebar" style="bottom:72px">
    <input id="askIn" placeholder="Votre question…" style="flex:4;margin:0" onkeydown="if(event.key==='Enter')ask()">
    <button class="btn sec" style="flex:1" onclick="listenCmd()">🎤</button><button class="btn" style="flex:1" onclick="ask()">➤</button></div>`;
}, "home");

function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function ask() {
  const i = $("#askIn"); const q = (i.value || "").trim(); if (!q) return;
  chat.push({ me: true, t: esc(q) });
  chat.push({ me: false, t: answer(q) });
  render();
}
function answer(q) {
  const n = norm(q);
  const res = [];
  const code = n.match(/\b([pcbu][0-9]{4}|[pcbu][0-9]xxx)\b/i);
  if (code) {
    const c = CODES.find((x) => x[0].toLowerCase() === code[1].toLowerCase());
    res.push(c ? `🔢 <b>${c[0]}</b> : ${esc(c[1])}. Causes fréquentes : ${esc(c[2])} <a href="#/codes" style="color:inherit">Tous les codes</a>`
      : `🔢 Je ne connais pas encore le code ${esc(code[1].toUpperCase())} (les codes constructeur arriveront avec les manuels sous licence).`);
  }
  const kw = [
    [["demarre pas", "demarre plus", "demarrage", "ne part pas", "demarreur"], "start"],
    [["puissance", "ratés", "rates", "broute", "accelere pas", "patine"], "power"],
    [["fumee", "fume"], "smoke"],
    [["bruit", "claque", "cliquetis", "grince", "siffle", "tac"], "noise"],
    [["vibr", "tremble", "guidonnage"], "vib"],
    [["fuite", "fuit", "goutte", "suinte"], "leak"],
    [["voyant", "temoin", "abs allume", "lumiere"], "light"],
    [["spongieux", "freine mal", "frein mou", "frein frotte"], "brake"]
  ];
  const fichesKw = [
    [["chaine", "kit", "pignon", "couronne"], "kitchaine"],
    [["plaquette", "frein avant", "etrier"], "plaquettes"],
    [["vidange", "huile moteur", "filtre a huile"], "vidange"],
    [["batterie", "charge", "regulateur"], "batterie"]
  ];
  for (const [ws, f] of fichesKw) if (ws.some((w) => n.includes(w))) res.push(`📄 <a href="#/fiche/${f}" style="color:inherit"><b>Fiche : ${esc(FICHES[f].t)}</b></a> (difficulté ${FICHES[f].diff}/5, ${esc(FICHES[f].time)})`);
  for (const [ws, s] of kw) if (ws.some((w) => n.includes(w))) { const sy = SYMPTOMS.find((x) => x[0] === s); res.push(`🩺 <a href="#/d/${s}" style="color:inherit"><b>Diagnostic guidé : ${esc(sy[2])}</b></a>`); }
  if (/couple|serrage|nm\b/.test(n)) res.push("🔩 Les couples de serrage sont dans l'onglet « Couples & données » de chaque fiche (valeurs indicatives ; le manuel de votre modèle fait foi).");
  if (/melange|2t|deux temps/.test(n)) res.push(`🛢️ <a href="#/outil/melange" style="color:inherit"><b>Calculateur de mélange 2T</b></a>`);
  if (/hivern|hiver|remise en route|printemps/.test(n)) res.push(`❄️ <a href="#/entretien" style="color:inherit"><b>Listes hivernage / remise en route</b></a> (onglet Hivernage)`);
  if (res.length) return "Voici ce que je vous propose :<br>" + res.join("<br>");
  return "Je n'ai pas trouvé de réponse dans la base hors ligne. Essayez avec des mots comme « démarre pas », « fuite », « plaquettes », « vidange », « chaîne », ou un code défaut (P0xxx).";
}

route(/^\/apropos$/, () => {
  setTitle("À propos");
  return `<div class="card"><b>MotoMeca Pro – prototype v0.1</b><p class="small mut">Assistant mécanique moto. Code de démonstration : sélection de moto, diagnostic par symptômes, fiches complètes avec vidéo et schémas, entretien, outils.</p></div>
  <h2>Confidentialité (RGPD)</h2>
  <div class="card small">
    <p>• Ce prototype fonctionne <b>entièrement hors ligne</b> : vos motos, kilométrages et carnet sont stockés <b>uniquement sur votre téléphone</b>.</p>
    <p>• Aucune donnée personnelle n'est envoyée à un serveur. Les liens externes (YouTube, cartes, recherche) ouvrent votre navigateur.</p>
    <p>• Vous pouvez tout effacer à tout moment ci-dessous (droit à l'effacement).</p></div>
  <button class="btn sec" style="color:var(--bad)" onclick="wipeAll()">🗑️ Effacer toutes mes données</button>
  <h2>Avertissement</h2>
  <div class="warnbox small">Les informations sont fournies à titre indicatif. La mécanique comporte des risques : en cas de doute, notamment sur les freins, la direction ou les pneus, confiez votre moto à un professionnel. Le manuel d'atelier de votre modèle fait toujours foi.</div>`;
}, "outils");
function wipeAll() {
  modal(`<p>Effacer toutes les motos, le carnet et les réglages ?</p><button class="btn" style="background:var(--bad)" onclick="localStorage.removeItem(KEY);S=load();closeModal();go('#/')">Tout effacer</button><button class="btn sec" onclick="closeModal()">Annuler</button>`);
}

render();
