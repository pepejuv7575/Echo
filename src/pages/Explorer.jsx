import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import Header from '../components/Header.jsx';
import HarmonicaSvg from '../components/HarmonicaSvg.jsx';
import { KIND_STYLES } from '../components/TabView.jsx';
import { useStore } from '../lib/store.jsx';
import {
  noteMidi, noteName, midiToFreq, tokenLabel, tokenKind, actionLabel, getKey,
  MAX_DRAW_BEND, MAX_BLOW_BEND, OVERBLOW_HOLES, OVERDRAW_HOLES
} from '../lib/harmonica.js';
import { getCtx, startVoice, playNote } from '../lib/audio.js';

export default function Explorer() {
  const { settings } = useStore();
  const [selected, setSelected] = useState({ hole: 4, action: 'blow', bend: 0, over: false });
  const voice = useRef(null);

  const press = (n) => {
    if (voice.current) voice.current.stop();
    setSelected(n);
    voice.current = startVoice(midiToFreq(noteMidi(n, settings.key)));
  };
  const release = () => {
    if (voice.current) {
      voice.current.stop();
      voice.current = null;
    }
  };

  const playSeq = (notes, step = 0.42) => {
    const c = getCtx();
    let t = c.currentTime + 0.05;
    notes.forEach((n) => {
      playNote(midiToFreq(noteMidi(n, settings.key)), step * 0.9, t);
      t += step;
    });
  };

  const hole = selected.hole;
  const variants = [{ hole, action: 'blow', bend: 0, over: false }, { hole, action: 'draw', bend: 0, over: false }];
  for (let b = 1; b <= MAX_DRAW_BEND[hole - 1]; b++) variants.push({ hole, action: 'draw', bend: b, over: false });
  for (let b = 1; b <= MAX_BLOW_BEND[hole - 1]; b++) variants.push({ hole, action: 'blow', bend: b, over: false });
  if (OVERBLOW_HOLES.includes(hole)) variants.push({ hole, action: 'blow', bend: 0, over: true });
  if (OVERDRAW_HOLES.includes(hole)) variants.push({ hole, action: 'draw', bend: 0, over: true });

  const midi = noteMidi(selected, settings.key);
  const key = getKey(settings.key);

  const B = (h) => ({ hole: h, action: 'blow', bend: 0, over: false });
  const D = (h) => ({ hole: h, action: 'draw', bend: 0, over: false });
  const majorScale = [B(4), D(4), B(5), D(5), B(6), D(6), D(7), B(7)];
  const bluesScale = [D(2), { hole: 3, action: 'draw', bend: 2, over: false }, B(4), { hole: 4, action: 'draw', bend: 1, over: false }, D(4), D(5), D(6)];

  return (
    <div className="pb-6">
      <Header title="Harmonica interactif" subtitle={`Harmonica en ${key.label} (${key.en}) — touchez un trou`} />
      <div className="p-3 space-y-4">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-2">
          <HarmonicaSvg keyId={settings.key} naming={settings.naming} selected={selected} onPress={press} onRelease={release} />
        </div>

        <div className={`rounded-2xl border-2 p-4 ${KIND_STYLES[tokenKind(selected)].box}`}>
          <div className="flex items-baseline justify-between">
            <span className="text-4xl font-black">{tokenLabel(selected, settings.drawStyle)}</span>
            <span className="text-sm opacity-80">{actionLabel(selected)}</span>
          </div>
          <p className="text-3xl font-bold text-white mt-2">
            {noteName(midi, 'fr')} <span className="text-slate-400 text-xl">/ {noteName(midi, 'en')}</span>
          </p>
          <p className="text-slate-400 text-sm">{midiToFreq(midi).toFixed(1)} Hz · Trou {hole}</p>
        </div>

        <div>
          <h2 className="font-bold mb-2">Variantes du trou {hole} (maintenir pour écouter)</h2>
          <div className="grid grid-cols-3 gap-2">
            {variants.map((v, i) => {
              const k = tokenKind(v);
              const isSel = v.action === selected.action && v.bend === selected.bend && v.over === selected.over && v.hole === selected.hole;
              return (
                <button
                  key={i}
                  onPointerDown={(e) => { e.preventDefault(); press(v); }}
                  onPointerUp={release}
                  onPointerLeave={release}
                  onPointerCancel={release}
                  style={{ touchAction: 'none' }}
                  className={`h-20 rounded-xl border-2 flex flex-col items-center justify-center ${isSel ? KIND_STYLES[k].active : KIND_STYLES[k].box}`}
                >
                  <span className="text-2xl font-black">{tokenLabel(v, settings.drawStyle)}</span>
                  <span className="text-xs">{noteName(noteMidi(v, settings.key), settings.naming)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => playSeq(majorScale)} className="h-14 rounded-xl bg-blue-600/30 border border-blue-600 flex items-center justify-center gap-2 font-semibold">
            <Play size={20} /> Gamme majeure
          </button>
          <button onClick={() => playSeq(bluesScale)} className="h-14 rounded-xl bg-purple-600/30 border border-purple-600 flex items-center justify-center gap-2 font-semibold">
            <Play size={20} /> Gamme blues
          </button>
        </div>

        <div>
          <h2 className="font-bold mb-2">Tableau complet des notes</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="text-xs text-center w-full">
              <thead className="bg-slate-900">
                <tr>
                  <th className="p-2 text-left">Trou</th>
                  {Array.from({ length: 10 }, (_, i) => <th key={i} className="p-2">{i + 1}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Overblow', (h) => (OVERBLOW_HOLES.includes(h) ? { hole: h, action: 'blow', bend: 0, over: true } : null), 'text-pink-300'],
                  ['Bend souffle', (h) => (MAX_BLOW_BEND[h - 1] ? { hole: h, action: 'blow', bend: 1, over: false } : null), 'text-purple-300'],
                  ['Souffler', (h) => B(h), 'text-blue-300 font-bold'],
                  ['Aspirer', (h) => D(h), 'text-orange-300 font-bold'],
                  ["Bend ½", (h) => (MAX_DRAW_BEND[h - 1] >= 1 ? { hole: h, action: 'draw', bend: 1, over: false } : null), 'text-purple-300'],
                  ['Bend 1', (h) => (MAX_DRAW_BEND[h - 1] >= 2 ? { hole: h, action: 'draw', bend: 2, over: false } : null), 'text-purple-300'],
                  ['Bend 1½', (h) => (MAX_DRAW_BEND[h - 1] >= 3 ? { hole: h, action: 'draw', bend: 3, over: false } : null), 'text-purple-300'],
                  ['Overdraw', (h) => (OVERDRAW_HOLES.includes(h) ? { hole: h, action: 'draw', bend: 0, over: true } : null), 'text-pink-300']
                ].map(([label, fn, cls]) => (
                  <tr key={label} className="border-t border-slate-800">
                    <td className="p-2 text-left text-slate-400 whitespace-nowrap">{label}</td>
                    {Array.from({ length: 10 }, (_, i) => {
                      const n = fn(i + 1);
                      return (
                        <td key={i} className={`p-1.5 ${cls}`}>
                          {n ? (
                            <button onClick={() => { setSelected(n); playNote(midiToFreq(noteMidi(n, settings.key)), 0.6); }}>
                              {noteName(noteMidi(n, settings.key), settings.naming, false)}
                            </button>
                          ) : '·'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">Octaves en notation internationale : Do4 = do du milieu du piano.</p>
        </div>
      </div>
    </div>
  );
}
