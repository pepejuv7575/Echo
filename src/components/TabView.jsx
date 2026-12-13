import React, { useEffect, useRef } from 'react';
import { noteMidi, noteName, tokenKind, tokenLabel } from '../lib/harmonica.js';

export const KIND_STYLES = {
  blow: { box: 'border-blue-500/70 bg-blue-500/10 text-blue-300', active: 'bg-blue-500 text-white border-blue-300' },
  draw: { box: 'border-orange-500/70 bg-orange-500/10 text-orange-300', active: 'bg-orange-500 text-white border-orange-300' },
  bend: { box: 'border-purple-500/70 bg-purple-500/10 text-purple-300', active: 'bg-purple-500 text-white border-purple-300' },
  over: { box: 'border-pink-500/70 bg-pink-500/10 text-pink-300', active: 'bg-pink-500 text-white border-pink-300' }
};

export function Legend() {
  const items = [
    ['blow', '4', 'Souffler'],
    ['draw', '-4', 'Aspirer'],
    ['bend', "-4'", 'Bend'],
    ['over', '6o', 'Overblow']
  ];
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {items.map(([k, sym, lbl]) => (
        <span key={k} className={`px-2 py-1 rounded-lg border font-bold ${KIND_STYLES[k].box}`}>
          {sym} <span className="font-normal opacity-80">{lbl}</span>
        </span>
      ))}
    </div>
  );
}

/**
 * Affiche une tablature analysée (résultat de parseTab).
 */
export default function TabView({ parsed, activeIndex = -1, settings, onTokenTap, large = true }) {
  const refs = useRef({});
  const lastScrolled = useRef(-1);

  useEffect(() => {
    if (activeIndex < 0 || activeIndex === lastScrolled.current) return;
    const el = refs.current[activeIndex];
    if (el && el.scrollIntoView) {
      // ne défile que lorsqu'on change de ligne (offsetTop différent)
      const prev = refs.current[lastScrolled.current];
      if (!prev || prev.offsetTop !== el.offsetTop) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    lastScrolled.current = activeIndex;
  }, [activeIndex]);

  if (!parsed || parsed.lines.length === 0) {
    return <p className="text-slate-500 italic">Tablature vide.</p>;
  }

  return (
    <div className="space-y-3">
      {parsed.lines.map((line, li) => {
        if (line.kind === 'spacer') return <div key={li} className="h-2" />;
        if (line.kind === 'comment') {
          return (
            <p key={li} className="text-sm text-slate-400 italic pt-2">
              {line.text}
            </p>
          );
        }
        return (
          <div key={li} className="flex flex-wrap gap-1.5 items-end">
            {line.tokens.map((t, ti) => {
              if (t.type === 'bar') {
                return <span key={ti} className="w-0.5 h-10 bg-slate-700 mx-1 self-center rounded" />;
              }
              if (t.type === 'error') {
                return (
                  <span key={ti} className="px-2 py-1 rounded-lg border-2 border-red-600 bg-red-900/40 text-red-300 font-mono">
                    {t.raw}
                  </span>
                );
              }
              const isActive = t.index === activeIndex;
              if (t.type === 'rest') {
                return (
                  <span
                    key={ti}
                    ref={(el) => (refs.current[t.index] = el)}
                    className={`min-w-[2.2rem] text-center px-2 py-2 rounded-xl border-2 border-dashed ${
                      isActive ? 'border-white text-white' : 'border-slate-700 text-slate-600'
                    } ${large ? 'text-xl' : 'text-base'}`}
                  >
                    ⏸
                  </span>
                );
              }
              const kind = tokenKind(t);
              const st = KIND_STYLES[kind];
              const midi = noteMidi(t, settings.key);
              return (
                <button
                  key={ti}
                  ref={(el) => (refs.current[t.index] = el)}
                  onClick={() => onTokenTap && onTokenTap(t)}
                  className={`relative flex flex-col items-center rounded-xl border-2 transition-all duration-100 ${
                    large ? 'min-w-[3.2rem] px-2 py-1.5' : 'min-w-[2.6rem] px-1.5 py-1'
                  } ${isActive ? `${st.active} scale-110 shadow-lg shadow-white/10 z-10` : st.box} ${
                    t.warning ? 'ring-2 ring-yellow-500/60' : ''
                  }`}
                >
                  <span className={`font-extrabold leading-none tracking-tight ${large ? 'text-2xl' : 'text-lg'}`}>
                    {tokenLabel(t, settings.drawStyle)}
                  </span>
                  {settings.showNoteNames && (
                    <span className={`leading-none mt-1 ${isActive ? 'text-white/90' : 'text-slate-400'} text-[11px]`}>
                      {noteName(midi, settings.naming, false)}
                    </span>
                  )}
                  {t.dur !== 1 && (
                    <span className="absolute -top-1.5 -right-1.5 text-[9px] bg-slate-800 text-slate-300 rounded px-1">
                      {t.dur}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
