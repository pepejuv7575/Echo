import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Square, Minus, Plus, Pencil, Copy, Trash2, Volume2, VolumeX, Music2, Timer } from 'lucide-react';
import Header from '../components/Header.jsx';
import TabView, { Legend } from '../components/TabView.jsx';
import { useStore } from '../lib/store.jsx';
import { parseTab, noteMidi, midiToFreq } from '../lib/harmonica.js';
import { getCtx, playClick, playNote, startVoice } from '../lib/audio.js';

function Toggle({ on, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 h-12 rounded-xl border flex items-center justify-center gap-1.5 text-sm font-semibold ${
        on ? 'bg-purple-600/30 border-purple-500 text-purple-100' : 'bg-slate-900 border-slate-700 text-slate-400'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

export default function Player({ songId, onBack, onEdit, onDuplicate }) {
  const { getSong, settings, updateSettings, deleteSong } = useStore();
  const song = getSong(songId);

  const parsed = useMemo(() => parseTab(song ? song.tab : ''), [song]);
  const bpb = song?.beatsPerBar || 4;

  const [bpm, setBpm] = useState(song?.bpm || 90);
  const [playing, setPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [beatInBar, setBeatInBar] = useState(-1);
  const [countdown, setCountdown] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const st = useRef(null); // état du séquenceur
  const posBeat = useRef(0); // position de reprise (en temps)
  const wakeLock = useRef(null);

  const stopEngine = useCallback(() => {
    const s = st.current;
    if (s) {
      clearInterval(s.timer);
      cancelAnimationFrame(s.raf);
      s.voices.forEach((v) => v.kill());
      st.current = null;
    }
    if (wakeLock.current) {
      wakeLock.current.release().catch(() => {});
      wakeLock.current = null;
    }
  }, []);

  useEffect(() => stopEngine, [stopEngine]);

  const start = useCallback(
    (fromBeat, tempo) => {
      stopEngine();
      const c = getCtx();
      const spb = 60 / tempo;
      const startBeat = Math.floor(fromBeat);
      const countBeats = settings.countIn && startBeat === 0 ? bpb : 0;
      const t0 = c.currentTime + 0.15;
      const events = parsed.events;
      let nextEv = events.findIndex((e) => e.start >= startBeat);
      if (nextEv < 0) nextEv = events.length;

      const s = {
        t0, spb, startBeat, countBeats, nextClick: 0, nextEv, voices: [], timer: 0, raf: 0, lastBeat: -99
      };
      const timeOfSongBeat = (b) => t0 + (countBeats + b - startBeat) * spb;
      const endTime = timeOfSongBeat(parsed.totalBeats);

      const schedule = () => {
        const horizon = c.currentTime + 0.15;
        // clics du métronome
        while (true) {
          const t = t0 + s.nextClick * spb;
          if (t > horizon || t >= endTime - 0.001) break;
          const songBeat = startBeat + s.nextClick - countBeats;
          const inCount = s.nextClick < countBeats;
          if (inCount || settings.metronomeSound) {
            const accent = inCount ? s.nextClick === 0 : ((songBeat % bpb) + bpb) % bpb === 0;
            playClick(t, accent);
          }
          s.nextClick++;
        }
        // notes de la mélodie
        while (s.nextEv < events.length) {
          const ev = events[s.nextEv];
          const t = timeOfSongBeat(ev.start);
          if (t > horizon) break;
          if (settings.playMelody && ev.type === 'note') {
            const v = playNote(midiToFreq(noteMidi(ev, settings.key)), ev.dur * spb * 0.92, Math.max(t, c.currentTime), 0.6);
            s.voices.push(v);
            if (s.voices.length > 64) s.voices.splice(0, 32);
          }
          s.nextEv++;
        }
      };

      const frame = () => {
        const now = c.currentTime;
        const g = (now - t0) / spb; // temps écoulés depuis le début (décompte inclus)
        const songBeat = startBeat + g - countBeats;
        if (g < countBeats) {
          setCountdown(Math.max(1, countBeats - Math.floor(Math.max(0, g))));
          setActiveIndex(-1);
        } else {
          setCountdown(0);
          let idx = -1;
          for (let i = 0; i < events.length; i++) {
            if (events[i].start <= songBeat + 1e-6) idx = events[i].index;
            else break;
          }
          setActiveIndex(idx);
          posBeat.current = Math.max(0, songBeat);
        }
        const wholeBeat = Math.floor(g >= 0 ? g : -1);
        if (wholeBeat !== s.lastBeat && g >= 0) {
          s.lastBeat = wholeBeat;
          const sb = startBeat + wholeBeat - countBeats;
          setBeatInBar(g < countBeats ? wholeBeat % bpb : ((sb % bpb) + bpb) % bpb);
        }
        if (now >= endTime) {
          stopEngine();
          setPlaying(false);
          setActiveIndex(-1);
          setBeatInBar(-1);
          setCountdown(0);
          posBeat.current = 0;
          return;
        }
        s.raf = requestAnimationFrame(frame);
      };

      st.current = s;
      schedule();
      s.timer = setInterval(schedule, 25);
      s.raf = requestAnimationFrame(frame);
      setPlaying(true);

      if (navigator.wakeLock && navigator.wakeLock.request) {
        navigator.wakeLock.request('screen').then((w) => (wakeLock.current = w)).catch(() => {});
      }
    },
    [parsed, settings, bpb, stopEngine]
  );

  const togglePlay = () => {
    if (playing) {
      stopEngine();
      setPlaying(false);
      setCountdown(0);
    } else {
      if (posBeat.current >= parsed.totalBeats) posBeat.current = 0;
      start(posBeat.current, bpm);
    }
  };

  const stop = () => {
    stopEngine();
    setPlaying(false);
    setActiveIndex(-1);
    setBeatInBar(-1);
    setCountdown(0);
    posBeat.current = 0;
  };

  const changeBpm = (v) => {
    const nb = Math.max(30, Math.min(240, Math.round(v)));
    setBpm(nb);
    if (playing) start(posBeat.current, nb);
  };

  // relance avec les nouveaux réglages si on change une option en cours de lecture
  const toggleSetting = (k) => {
    updateSettings({ [k]: !settings[k] });
  };
  useEffect(() => {
    if (st.current) start(posBeat.current, bpm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.metronomeSound, settings.playMelody, settings.key]);

  const onTokenTap = (t) => {
    if (t.type !== 'note') return;
    if (playing) return;
    const v = startVoice(midiToFreq(noteMidi(t, settings.key)));
    v.stop(getCtx().currentTime + 0.6);
    posBeat.current = t.start;
    setActiveIndex(t.index);
  };

  if (!song) {
    return (
      <div>
        <Header title="Introuvable" onBack={onBack} />
        <p className="p-6 text-slate-400">Ce morceau n'existe plus.</p>
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col">
      <Header
        title={song.title}
        subtitle={`${song.difficulty} · ${song.category} · harmonica en ${settings.key === 'C' ? 'Do' : settings.key}`}
        onBack={() => { stop(); onBack(); }}
        right={
          song.user ? (
            <div className="flex">
              <button onClick={() => { stop(); onEdit(song.id); }} className="w-12 h-12 flex items-center justify-center rounded-xl active:bg-slate-800" aria-label="Modifier">
                <Pencil size={22} />
              </button>
              <button onClick={() => setConfirmDelete(true)} className="w-12 h-12 flex items-center justify-center rounded-xl active:bg-slate-800 text-red-400" aria-label="Supprimer">
                <Trash2 size={22} />
              </button>
            </div>
          ) : (
            <button onClick={() => { stop(); onDuplicate(song.id); }} className="h-12 px-3 flex items-center gap-1 rounded-xl active:bg-slate-800 text-sm" aria-label="Copier pour modifier">
              <Copy size={20} /> Copier
            </button>
          )
        }
      />

      {confirmDelete && (
        <div className="m-3 p-4 rounded-2xl bg-red-950 border border-red-700">
          <p className="font-semibold mb-3">Supprimer « {song.title} » définitivement ?</p>
          <div className="flex gap-2">
            <button onClick={() => setConfirmDelete(false)} className="flex-1 h-12 rounded-xl bg-slate-800">Annuler</button>
            <button onClick={() => { stop(); deleteSong(song.id); onBack(); }} className="flex-1 h-12 rounded-xl bg-red-600 font-bold">Supprimer</button>
          </div>
        </div>
      )}

      <div className="flex-1 p-3 pb-72 space-y-3">
        {song.notes && <p className="text-sm text-slate-300 bg-slate-900 rounded-xl p-3 border border-slate-800">💡 {song.notes}</p>}
        <Legend />
        {parsed.problems.length > 0 && (
          <div className="text-xs text-yellow-300 bg-yellow-950/40 border border-yellow-800 rounded-xl p-2">
            {parsed.problems.slice(0, 4).map((p, i) => <p key={i}>Ligne {p.line} : {p.msg}</p>)}
          </div>
        )}
        <TabView parsed={parsed} activeIndex={activeIndex} settings={settings} onTokenTap={onTokenTap} />
        <p className="text-xs text-slate-500 pt-2">Astuce : touchez une note pour l'écouter et démarrer la lecture à partir de là.</p>
      </div>

      {/* Barre de contrôle fixe */}
      <div className="fixed bottom-16 inset-x-0 z-30 bg-slate-950/95 backdrop-blur border-t border-slate-800 p-3 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-2 flex-1 justify-center">
            {Array.from({ length: bpb }, (_, i) => (
              <span
                key={`${i}-${beatInBar === i ? 'on' : 'off'}`}
                className={`w-5 h-5 rounded-full ${
                  beatInBar === i ? (i === 0 ? 'bg-purple-400 beat-pulse' : 'bg-blue-400 beat-pulse') : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
          {countdown > 0 && <span className="text-3xl font-black text-purple-300 w-10 text-center">{countdown}</span>}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => changeBpm(bpm - 5)} className="w-14 h-14 rounded-xl bg-slate-800 active:bg-slate-700 flex items-center justify-center" aria-label="Moins vite">
            <Minus size={26} />
          </button>
          <div className="flex-1 text-center">
            <div className="text-3xl font-black leading-none">{bpm}</div>
            <div className="text-xs text-slate-400">BPM</div>
          </div>
          <button onClick={() => changeBpm(bpm + 5)} className="w-14 h-14 rounded-xl bg-slate-800 active:bg-slate-700 flex items-center justify-center" aria-label="Plus vite">
            <Plus size={26} />
          </button>
          <button onClick={stop} className="w-14 h-14 rounded-xl bg-slate-800 active:bg-slate-700 flex items-center justify-center" aria-label="Arrêter">
            <Square size={24} />
          </button>
          <button
            onClick={togglePlay}
            className={`w-20 h-14 rounded-xl flex items-center justify-center ${playing ? 'bg-orange-500 active:bg-orange-600' : 'bg-purple-600 active:bg-purple-700'}`}
            aria-label={playing ? 'Pause' : 'Lecture'}
          >
            {playing ? <Pause size={30} /> : <Play size={30} />}
          </button>
        </div>
        <input type="range" min="30" max="240" value={bpm} onChange={(e) => changeBpm(e.target.value)} className="w-full" />

        <div className="flex gap-2">
          <Toggle on={settings.metronomeSound} onClick={() => toggleSetting('metronomeSound')} icon={settings.metronomeSound ? <Volume2 size={18} /> : <VolumeX size={18} />} label="Clic" />
          <Toggle on={settings.playMelody} onClick={() => toggleSetting('playMelody')} icon={<Music2 size={18} />} label="Mélodie" />
          <Toggle on={settings.countIn} onClick={() => toggleSetting('countIn')} icon={<Timer size={18} />} label="Décompte" />
        </div>
      </div>
    </div>
  );
}
