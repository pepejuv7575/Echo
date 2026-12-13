import React, { useMemo, useState } from 'react';
import { Plus, Search, Music, User, Gift } from 'lucide-react';
import Header from '../components/Header.jsx';
import { useStore } from '../lib/store.jsx';
import { CATEGORIES, DIFFICULTIES } from '../data/songs.js';

const DIFF_COLORS = {
  'Débutant': 'bg-emerald-500/15 text-emerald-300 border-emerald-600/50',
  'Intermédiaire': 'bg-amber-500/15 text-amber-300 border-amber-600/50',
  'Avancé': 'bg-red-500/15 text-red-300 border-red-600/50'
};

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 px-4 h-10 rounded-full border text-sm font-semibold ${
        active ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300'
      }`}
    >
      {children}
    </button>
  );
}

export default function Library({ openSong, newSong }) {
  const { allSongs } = useStore();
  const [q, setQ] = useState('');
  const [diff, setDiff] = useState('Tous');
  const [cat, setCat] = useState('Tous');

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return allSongs.filter((song) => {
      if (diff !== 'Tous' && song.difficulty !== diff) return false;
      if (cat === 'Mes tablatures' && !song.user) return false;
      if (cat !== 'Tous' && cat !== 'Mes tablatures' && song.category !== cat) return false;
      if (s && !(`${song.title} ${song.origin || ''}`.toLowerCase().includes(s))) return false;
      return true;
    });
  }, [allSongs, q, diff, cat]);

  return (
    <div>
      <Header
        title="Morceaux"
        subtitle={`${allSongs.length} tablatures hors ligne`}
        right={
          <button
            onClick={newSong}
            className="h-12 px-4 rounded-xl bg-purple-600 active:bg-purple-700 flex items-center gap-2 font-semibold"
          >
            <Plus size={22} /> Créer
          </button>
        }
      />
      <div className="p-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un morceau…"
            className="w-full h-12 pl-11 pr-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-purple-500 outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['Tous', ...DIFFICULTIES].map((d) => (
            <Chip key={d} active={diff === d} onClick={() => setDiff(d)}>{d}</Chip>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['Tous', ...CATEGORIES, 'Mes tablatures'].map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
              {c === 'Noël' ? '🎄 Noël' : c}
            </Chip>
          ))}
        </div>

        <ul className="space-y-2 pb-4">
          {list.map((song) => (
            <li key={song.id}>
              <button
                onClick={() => openSong(song.id)}
                className="w-full text-left p-4 rounded-2xl bg-slate-900 border border-slate-800 active:bg-slate-800 flex gap-3 items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  {song.user ? <User className="text-purple-400" /> : song.category === 'Noël' ? <Gift className="text-red-400" /> : <Music className="text-blue-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-lg leading-tight truncate">{song.title}</p>
                  <p className="text-xs text-slate-400 truncate">{song.origin || 'Ma tablature'}</p>
                  <div className="flex gap-1.5 mt-1.5 flex-wrap">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full border ${DIFF_COLORS[song.difficulty] || DIFF_COLORS['Débutant']}`}>
                      {song.difficulty}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-300">
                      {song.category}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-400">
                      {song.bpm} BPM
                    </span>
                  </div>
                </div>
              </button>
            </li>
          ))}
          {list.length === 0 && (
            <li className="text-center text-slate-500 py-10">Aucun morceau ne correspond.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
