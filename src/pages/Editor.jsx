import React, { useMemo, useRef, useState } from 'react';
import { Save, Delete, CornerDownLeft, Eye, Keyboard } from 'lucide-react';
import Header from '../components/Header.jsx';
import TabView, { Legend } from '../components/TabView.jsx';
import { useStore } from '../lib/store.jsx';
import { parseTab } from '../lib/harmonica.js';
import { CATEGORIES, DIFFICULTIES } from '../data/songs.js';

const EMPTY = {
  title: '',
  origin: '',
  category: 'Folk',
  difficulty: 'Débutant',
  bpm: 90,
  beatsPerBar: 4,
  notes: '',
  tab: '# Ma première phrase\n4 -4 5 -5 6:2\n'
};

export default function Editor({ songId, duplicateOf, onBack, onSaved }) {
  const { getSong, saveSong, settings } = useStore();

  const initial = useMemo(() => {
    if (songId) {
      const s = getSong(songId);
      if (s) return { ...s };
    }
    if (duplicateOf) {
      const s = getSong(duplicateOf);
      if (s) return { ...s, id: undefined, user: true, title: `${s.title} (ma version)` };
    }
    return { ...EMPTY };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [song, setSong] = useState(initial);
  const [error, setError] = useState('');
  const [showPad, setShowPad] = useState(true);
  const taRef = useRef(null);

  const parsed = useMemo(() => parseTab(song.tab), [song.tab]);
  const set = (k, v) => setSong((s) => ({ ...s, [k]: v }));

  const insert = (text, { token = false } = {}) => {
    const ta = taRef.current;
    const value = song.tab;
    const startPos = ta ? ta.selectionStart : value.length;
    const endPos = ta ? ta.selectionEnd : value.length;
    let ins = text;
    if (token) {
      const prev = value.slice(0, startPos).slice(-1);
      if (prev && prev !== ' ' && prev !== '\n') ins = ' ' + ins;
    }
    const next = value.slice(0, startPos) + ins + value.slice(endPos);
    set('tab', next);
    const caret = startPos + ins.length;
    requestAnimationFrame(() => {
      if (ta) {
        ta.focus({ preventScroll: true });
        ta.setSelectionRange(caret, caret);
      }
    });
  };

  const backspace = () => {
    const ta = taRef.current;
    const value = song.tab;
    const s = ta ? ta.selectionStart : value.length;
    const e = ta ? ta.selectionEnd : value.length;
    let next;
    let caret;
    if (s !== e) {
      next = value.slice(0, s) + value.slice(e);
      caret = s;
    } else if (s > 0) {
      next = value.slice(0, s - 1) + value.slice(s);
      caret = s - 1;
    } else return;
    set('tab', next);
    requestAnimationFrame(() => {
      if (ta) {
        ta.focus({ preventScroll: true });
        ta.setSelectionRange(caret, caret);
      }
    });
  };

  const save = () => {
    if (!song.title.trim()) {
      setError('Donnez un titre à votre tablature.');
      return;
    }
    if (parsed.events.length === 0) {
      setError('La tablature ne contient aucune note.');
      return;
    }
    const id = song.id && String(song.id).startsWith('u_') ? song.id : 'u_' + Date.now();
    const clean = {
      id,
      title: song.title.trim(),
      origin: song.origin?.trim() || 'Ma tablature',
      category: song.category,
      difficulty: song.difficulty,
      bpm: Math.max(30, Math.min(240, parseInt(song.bpm, 10) || 90)),
      beatsPerBar: Math.max(2, Math.min(12, parseInt(song.beatsPerBar, 10) || 4)),
      notes: song.notes || '',
      tab: song.tab
    };
    saveSong(clean);
    onSaved(id);
  };

  const PadBtn = ({ label, onClick, cls = '' }) => (
    <button
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`h-11 rounded-lg font-bold text-lg active:scale-95 ${cls}`}
    >
      {label}
    </button>
  );

  const fieldCls = 'w-full h-12 px-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-purple-500 outline-none';

  return (
    <div className="pb-6">
      <Header
        title={songId ? 'Modifier la tablature' : 'Nouvelle tablature'}
        onBack={onBack}
        right={
          <button onClick={save} className="h-12 px-4 rounded-xl bg-emerald-600 active:bg-emerald-700 flex items-center gap-2 font-semibold">
            <Save size={22} /> Enregistrer
          </button>
        }
      />
      <div className="p-3 space-y-3">
        {error && <p className="p-3 rounded-xl bg-red-950 border border-red-700 text-red-200">{error}</p>}

        <input className={fieldCls} placeholder="Titre *" value={song.title} onChange={(e) => set('title', e.target.value)} />
        <input className={fieldCls} placeholder="Origine / compositeur" value={song.origin || ''} onChange={(e) => set('origin', e.target.value)} />
        <div className="grid grid-cols-2 gap-2">
          <select className={fieldCls} value={song.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className={fieldCls} value={song.difficulty} onChange={(e) => set('difficulty', e.target.value)}>
            {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <label className="text-xs text-slate-400">
            Tempo (BPM)
            <input type="number" inputMode="numeric" className={fieldCls} value={song.bpm} onChange={(e) => set('bpm', e.target.value)} />
          </label>
          <label className="text-xs text-slate-400">
            Temps par mesure
            <input type="number" inputMode="numeric" className={fieldCls} value={song.beatsPerBar || 4} onChange={(e) => set('beatsPerBar', e.target.value)} />
          </label>
        </div>
        <textarea
          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-purple-500 outline-none text-sm"
          rows={2}
          placeholder="Conseils / notes (facultatif)"
          value={song.notes || ''}
          onChange={(e) => set('notes', e.target.value)}
        />

        <div className="flex items-center justify-between">
          <h2 className="font-bold">Tablature</h2>
          <button onClick={() => setShowPad((v) => !v)} className="h-10 px-3 rounded-lg bg-slate-800 flex items-center gap-2 text-sm">
            <Keyboard size={18} /> {showPad ? 'Masquer le clavier' : 'Clavier harmonica'}
          </button>
        </div>
        <textarea
          ref={taRef}
          value={song.tab}
          onChange={(e) => set('tab', e.target.value)}
          rows={8}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-purple-500 outline-none font-mono text-lg"
        />

        {showPad && (
          <div className="space-y-1.5 p-2 rounded-2xl bg-slate-900 border border-slate-800">
            <p className="text-[11px] text-blue-300">Souffler</p>
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }, (_, i) => (
                <PadBtn key={i} label={i + 1} onClick={() => insert(String(i + 1), { token: true })} cls="bg-blue-600/30 text-blue-200 border border-blue-600" />
              ))}
            </div>
            <p className="text-[11px] text-orange-300">Aspirer</p>
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }, (_, i) => (
                <PadBtn key={i} label={i + 1} onClick={() => insert(settings.drawStyle === 'paren' ? `(${i + 1})` : `-${i + 1}`, { token: true })} cls="bg-orange-600/30 text-orange-200 border border-orange-600" />
              ))}
            </div>
            <div className="grid grid-cols-5 gap-1 pt-1">
              <PadBtn label="'" onClick={() => insert("'")} cls="bg-purple-600/30 text-purple-200 border border-purple-600" />
              <PadBtn label="o" onClick={() => insert('o')} cls="bg-pink-600/30 text-pink-200 border border-pink-600" />
              <PadBtn label=":2" onClick={() => insert(':2')} cls="bg-slate-800 text-slate-200" />
              <PadBtn label=":½" onClick={() => insert(':0.5')} cls="bg-slate-800 text-slate-200" />
              <PadBtn label="_" onClick={() => insert('_', { token: true })} cls="bg-slate-800 text-slate-200" />
              <PadBtn label="|" onClick={() => insert('|', { token: true })} cls="bg-slate-800 text-slate-200" />
              <PadBtn label="#" onClick={() => insert('\n# ')} cls="bg-slate-800 text-slate-200" />
              <PadBtn label="␣" onClick={() => insert(' ')} cls="bg-slate-800 text-slate-200" />
              <PadBtn label={<CornerDownLeft className="mx-auto" size={20} />} onClick={() => insert('\n')} cls="bg-slate-700 text-slate-100" />
              <PadBtn label={<Delete className="mx-auto" size={20} />} onClick={backspace} cls="bg-red-900/60 text-red-200" />
            </div>
          </div>
        )}

        <details className="text-sm text-slate-400 bg-slate-900 rounded-xl p-3 border border-slate-800">
          <summary className="font-semibold text-slate-200">Aide sur la syntaxe</summary>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li><b className="text-blue-300">4</b> = souffler dans le trou 4</li>
            <li><b className="text-orange-300">-4</b> ou <b className="text-orange-300">(4)</b> = aspirer dans le trou 4</li>
            <li><b className="text-purple-300">-4'</b> = bend d'½ ton, <b className="text-purple-300">-3''</b> = 1 ton, <b className="text-purple-300">-3'''</b> = 1 ton ½</li>
            <li><b className="text-pink-300">6o</b> = overblow, <b className="text-pink-300">-7o</b> = overdraw</li>
            <li><b>:2</b> après une note = 2 temps (ex : <code>5:2</code>, <code>-4:0.5</code>)</li>
            <li><b>_</b> = silence d'un temps, <b>|</b> = barre de mesure</li>
            <li>Une ligne commençant par <b>#</b> = titre de section ou paroles</li>
          </ul>
        </details>

        <div className="flex items-center gap-2 pt-2">
          <Eye size={18} className="text-slate-400" />
          <h2 className="font-bold">Aperçu</h2>
          <span className="text-xs text-slate-500">({parsed.events.length} notes · {parsed.totalBeats} temps)</span>
        </div>
        <Legend />
        {parsed.problems.length > 0 && (
          <div className="text-sm text-yellow-300 bg-yellow-950/40 border border-yellow-800 rounded-xl p-2 space-y-0.5">
            {parsed.problems.map((p, i) => <p key={i}>⚠ Ligne {p.line} : {p.msg}</p>)}
          </div>
        )}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
          <TabView parsed={parsed} settings={settings} large={false} />
        </div>
      </div>
    </div>
  );
}
