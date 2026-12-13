// =============================================================
//  Modèle de l'harmonica diatonique 10 trous (accordage Richter)
// =============================================================

// Notes MIDI d'un harmonica en Do (C). 60 = Do4 (do du milieu du piano)
export const BLOW_C = [60, 64, 67, 72, 76, 79, 84, 88, 91, 96]; // Souffler
export const DRAW_C = [62, 67, 71, 74, 77, 81, 83, 86, 89, 93]; // Aspirer

// Nombre maximum de demi-tons de "bend" possibles par trou (index 0 = trou 1)
export const MAX_DRAW_BEND = [1, 2, 3, 1, 0, 1, 0, 0, 0, 0];
export const MAX_BLOW_BEND = [0, 0, 0, 0, 0, 0, 0, 1, 1, 2];
// Trous où l'overblow (souffle) et l'overdraw (aspiration) sont possibles
export const OVERBLOW_HOLES = [1, 4, 5, 6];
export const OVERDRAW_HOLES = [7, 9, 10];

// Tonalités d'harmonica courantes (décalage en demi-tons par rapport au Do)
export const KEYS = [
  { id: 'G', label: 'Sol', en: 'G', offset: -5 },
  { id: 'Ab', label: 'La♭', en: 'A♭', offset: -4 },
  { id: 'A', label: 'La', en: 'A', offset: -3 },
  { id: 'Bb', label: 'Si♭', en: 'B♭', offset: -2 },
  { id: 'B', label: 'Si', en: 'B', offset: -1 },
  { id: 'C', label: 'Do', en: 'C', offset: 0 },
  { id: 'Db', label: 'Ré♭', en: 'D♭', offset: 1 },
  { id: 'D', label: 'Ré', en: 'D', offset: 2 },
  { id: 'Eb', label: 'Mi♭', en: 'E♭', offset: 3 },
  { id: 'E', label: 'Mi', en: 'E', offset: 4 },
  { id: 'F', label: 'Fa', en: 'F', offset: 5 },
  { id: 'Fs', label: 'Fa♯', en: 'F♯', offset: 6 }
];

export function getKey(id) {
  return KEYS.find((k) => k.id === id) || KEYS[5];
}

const FR = ['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
const EN = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];

export function noteName(midi, naming = 'fr', withOctave = true) {
  const m = Math.round(midi);
  const pc = ((m % 12) + 12) % 12;
  const oct = Math.floor(m / 12) - 1;
  const n = (naming === 'en' ? EN : FR)[pc];
  return withOctave ? `${n}${oct}` : n;
}

export function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

export function freqToMidi(f) {
  return 69 + 12 * Math.log2(f / 440);
}

/**
 * Hauteur MIDI d'une note jouée sur l'harmonica.
 * @param {{hole:number, action:'blow'|'draw', bend?:number, over?:boolean}} n
 */
export function noteMidi(n, keyId = 'C') {
  const i = n.hole - 1;
  const off = getKey(keyId).offset;
  if (n.over) {
    // Overblow : note aspirée + 1/2 ton ; Overdraw : note soufflée + 1/2 ton
    return (n.action === 'blow' ? DRAW_C[i] : BLOW_C[i]) + 1 + off;
  }
  const base = n.action === 'blow' ? BLOW_C[i] : DRAW_C[i];
  return base - (n.bend || 0) + off;
}

/** Libellé de tablature (ex : "-4'", "(4)'", "6o") */
export function tokenLabel(n, drawStyle = 'minus') {
  const b = "'".repeat(n.bend || 0);
  const o = n.over ? 'o' : '';
  if (n.action === 'draw') {
    return drawStyle === 'paren' ? `(${n.hole})${b}${o}` : `-${n.hole}${b}${o}`;
  }
  return `${n.hole}${b}${o}`;
}

/** Catégorie couleur : blow | draw | bend | over */
export function tokenKind(n) {
  if (n.over) return 'over';
  if (n.bend > 0) return 'bend';
  return n.action;
}

export function actionLabel(n) {
  if (n.over) return n.action === 'blow' ? 'Overblow' : 'Overdraw';
  const base = n.action === 'blow' ? 'Souffler' : 'Aspirer';
  if (n.bend === 1) return `${base} + bend ½ ton`;
  if (n.bend === 2) return `${base} + bend 1 ton`;
  if (n.bend === 3) return `${base} + bend 1 ton ½`;
  return base;
}

/** Toutes les notes jouables de l'harmonica (pour l'accordeur et le guide) */
export function allPlayableNotes(keyId = 'C') {
  const out = [];
  for (let h = 1; h <= 10; h++) {
    out.push({ hole: h, action: 'blow', bend: 0, over: false });
    out.push({ hole: h, action: 'draw', bend: 0, over: false });
    for (let b = 1; b <= MAX_DRAW_BEND[h - 1]; b++) out.push({ hole: h, action: 'draw', bend: b, over: false });
    for (let b = 1; b <= MAX_BLOW_BEND[h - 1]; b++) out.push({ hole: h, action: 'blow', bend: b, over: false });
    if (OVERBLOW_HOLES.includes(h)) out.push({ hole: h, action: 'blow', bend: 0, over: true });
    if (OVERDRAW_HOLES.includes(h)) out.push({ hole: h, action: 'draw', bend: 0, over: true });
  }
  return out.map((n) => ({ ...n, midi: noteMidi(n, keyId) }));
}

// =============================================================
//  Lecture des tablatures
// =============================================================
//  Syntaxe :
//    4        souffler trou 4          -4 ou (4)  aspirer trou 4
//    -4'      bend 1/2 ton             -3''       bend 1 ton   -3''' bend 1 ton 1/2
//    8'       bend soufflé (trous 8-10)
//    6o       overblow                 -7o        overdraw
//    :2       durée en temps (ex : 5:2, -4:0.5) — 1 temps par défaut
//    _        silence (ex : _:2)       |          barre de mesure (visuelle)
//    # texte  ligne de commentaire / paroles / section
// =============================================================

export function parseToken(raw) {
  let s = raw.trim();
  if (!s) return null;
  if (s === '|') return { type: 'bar', raw };

  let dur = 1;
  const ci = s.indexOf(':');
  if (ci >= 0) {
    const d = parseFloat(s.slice(ci + 1).replace(',', '.'));
    if (!(d > 0) || d > 32) return { type: 'error', raw, error: `Durée invalide dans « ${raw} »` };
    dur = d;
    s = s.slice(0, ci);
  }

  if (s === '_' || s.toLowerCase() === 'r') return { type: 'rest', raw, dur };

  s = s.replace(/[’‘´`]/g, "'").replace(/["″”“]/g, "''").replace(/[–—−]/g, '-');

  let draw = false;
  if (s.startsWith('-')) {
    draw = true;
    s = s.slice(1);
  }
  if (s.startsWith('(')) {
    const close = s.indexOf(')');
    if (close < 0) return { type: 'error', raw, error: `Parenthèse non fermée dans « ${raw} »` };
    draw = true;
    s = s.slice(1, close) + s.slice(close + 1);
  }

  const m = /^(\d{1,2})('{0,3})(o?)$/i.exec(s);
  if (!m) return { type: 'error', raw, error: `Symbole inconnu « ${raw} »` };

  const hole = parseInt(m[1], 10);
  const bend = m[2].length;
  const over = m[3].length > 0;
  if (hole < 1 || hole > 10) return { type: 'error', raw, error: `Trou ${hole} inexistant (1 à 10)` };
  if (bend > 0 && over) return { type: 'error', raw, error: `Bend et overblow combinés dans « ${raw} »` };

  const action = draw ? 'draw' : 'blow';
  let warning = null;
  if (over) {
    const ok = draw ? OVERDRAW_HOLES.includes(hole) : OVERBLOW_HOLES.includes(hole);
    if (!ok) warning = `${draw ? 'Overdraw' : 'Overblow'} peu courant sur le trou ${hole}`;
  } else if (bend > 0) {
    const max = draw ? MAX_DRAW_BEND[hole - 1] : MAX_BLOW_BEND[hole - 1];
    if (bend > max) warning = `Bend de ${bend} demi-ton(s) impossible sur ${draw ? '-' : ''}${hole}`;
  }

  return { type: 'note', raw, hole, action, bend, over, dur, warning };
}

/** Découpe un texte de tablature en lignes de jetons. */
export function parseTab(text) {
  const lines = [];
  const problems = [];
  let index = 0;
  let beat = 0;
  const events = [];

  (text || '').split(/\r?\n/).forEach((line, lineNo) => {
    const trimmed = line.trim();
    if (!trimmed) {
      lines.push({ kind: 'spacer' });
      return;
    }
    if (trimmed.startsWith('#')) {
      lines.push({ kind: 'comment', text: trimmed.replace(/^#+\s*/, '') });
      return;
    }
    const tokens = [];
    trimmed.split(/\s+/).forEach((raw) => {
      // permet "|" collé : "4|5"
      raw.split(/(\|)/).filter(Boolean).forEach((part) => {
        const t = parseToken(part);
        if (!t) return;
        if (t.type === 'error') {
          problems.push({ line: lineNo + 1, msg: t.error });
          tokens.push(t);
          return;
        }
        if (t.warning) problems.push({ line: lineNo + 1, msg: t.warning });
        if (t.type === 'note' || t.type === 'rest') {
          t.index = index++;
          t.start = beat;
          beat += t.dur;
          events.push(t);
        }
        tokens.push(t);
      });
    });
    lines.push({ kind: 'tab', tokens });
  });

  // supprime les lignes vides en début/fin
  while (lines.length && lines[0].kind === 'spacer') lines.shift();
  while (lines.length && lines[lines.length - 1].kind === 'spacer') lines.pop();

  return { lines, events, totalBeats: beat, problems };
}
