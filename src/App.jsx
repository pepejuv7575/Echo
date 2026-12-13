import React, { useEffect, useRef, useState } from 'react';
import { Library as LibIcon, Piano, BookOpen, Gauge, Settings as Cog } from 'lucide-react';
import { App as CapApp } from '@capacitor/app';
import Library from './pages/Library.jsx';
import Player from './pages/Player.jsx';
import Editor from './pages/Editor.jsx';
import Explorer from './pages/Explorer.jsx';
import Guides from './pages/Guides.jsx';
import Tuner from './pages/Tuner.jsx';
import Settings from './pages/Settings.jsx';

const TABS = [
  { id: 'library', label: 'Morceaux', icon: LibIcon },
  { id: 'harmonica', label: 'Harmonica', icon: Piano },
  { id: 'guides', label: 'Guides', icon: BookOpen },
  { id: 'tuner', label: 'Accordeur', icon: Gauge },
  { id: 'settings', label: 'Réglages', icon: Cog }
];

export default function App() {
  const [tab, setTab] = useState('library');
  // pile d'écrans au-dessus de la bibliothèque : {name:'player'|'editor', ...}
  const [stack, setStack] = useState([]);
  const stateRef = useRef({ tab, stack });
  stateRef.current = { tab, stack };

  const push = (screen) => setStack((s) => [...s, screen]);
  const pop = () => setStack((s) => s.slice(0, -1));
  const replaceTop = (screen) => setStack((s) => [...s.slice(0, -1), screen]);

  // bouton retour Android
  useEffect(() => {
    let handle;
    try {
      const p = CapApp.addListener('backButton', () => {
        const { tab: t, stack: st } = stateRef.current;
        if (st.length > 0) setStack(st.slice(0, -1));
        else if (t !== 'library') setTab('library');
        else CapApp.exitApp();
      });
      Promise.resolve(p).then((h) => (handle = h)).catch(() => {});
    } catch (e) {
      /* navigateur : pas de bouton retour natif */
    }
    return () => {
      if (handle && handle.remove) handle.remove();
    };
  }, []);

  const top = stack[stack.length - 1];

  let content;
  if (tab === 'library' && top) {
    if (top.name === 'player') {
      content = (
        <Player
          key={top.songId}
          songId={top.songId}
          onBack={pop}
          onEdit={(id) => push({ name: 'editor', songId: id })}
          onDuplicate={(id) => push({ name: 'editor', duplicateOf: id })}
        />
      );
    } else {
      content = (
        <Editor
          key={(top.songId || '') + (top.duplicateOf || '') + stack.length}
          songId={top.songId}
          duplicateOf={top.duplicateOf}
          onBack={pop}
          onSaved={(id) => {
            // on remplace l'éditeur (et un éventuel lecteur en dessous) par le lecteur du morceau enregistré
            setStack((s) => {
              const base = s.slice(0, -1).filter((x) => !(x.name === 'player' && x.songId === id));
              return [...base, { name: 'player', songId: id }];
            });
          }}
        />
      );
    }
  } else if (tab === 'library') {
    content = <Library openSong={(id) => push({ name: 'player', songId: id })} newSong={() => push({ name: 'editor' })} />;
  } else if (tab === 'harmonica') content = <Explorer />;
  else if (tab === 'guides') content = <Guides />;
  else if (tab === 'tuner') content = <Tuner />;
  else content = <Settings />;

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 overflow-y-auto pb-20">{content}</main>
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-slate-950 border-t border-slate-800 safe-bottom">
        <div className="grid grid-cols-5 h-16">
          {TABS.map((t) => {
            const Icon = t.icon;
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  if (t.id === tab && t.id === 'library') setStack([]);
                  setTab(t.id);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 ${on ? 'text-purple-400' : 'text-slate-500'}`}
              >
                <Icon size={24} />
                <span className="text-[11px] font-semibold">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
