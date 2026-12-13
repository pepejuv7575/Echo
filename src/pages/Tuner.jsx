import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, Target } from 'lucide-react';
import Header from '../components/Header.jsx';
import { KIND_STYLES } from '../components/TabView.jsx';
import { useStore } from '../lib/store.jsx';
import { allPlayableNotes, freqToMidi, midiToFreq, noteName, tokenLabel, tokenKind, actionLabel } from '../lib/harmonica.js';
import { detectPitch } from '../lib/pitch.js';
import { getCtx, playNote } from '../lib/audio.js';

function Gauge({ cents, active }) {
  const c = Math.max(-50, Math.min(50, cents || 0));
  const angle = (c / 50) * 60;
  const good = active && Math.abs(c) <= 10;
  return (
    <svg viewBox="0 0 300 170" className="w-full max-w-sm mx-auto">
      <path d="M30 150 A120 120 0 0 1 270 150" fill="none" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
      <path d="M128 31 A120 120 0 0 1 172 31" fill="none" stroke="#22c55e" strokeWidth="14" />
      {[-50, -25, 0, 25, 50].map((v) => {
        const a = ((v / 50) * 60 - 90) * (Math.PI / 180);
        return (
          <text key={v} x={150 + 140 * Math.cos(a)} y={150 + 140 * Math.sin(a) + 4} textAnchor="middle" fontSize="11" fill="#94a3b8">
            {v > 0 ? `+${v}` : v}
          </text>
        );
      })}
      <g transform={`rotate(${active ? angle : 0} 150 150)`} style={{ transition: 'transform 0.08s linear' }}>
        <line x1="150" y1="150" x2="150" y2="40" stroke={active ? (good ? '#22c55e' : '#f8fafc') : '#475569'} strokeWidth="5" strokeLinecap="round" />
      </g>
      <circle cx="150" cy="150" r="10" fill="#e2e8f0" />
    </svg>
  );
}

export default function Tuner() {
  const { settings } = useStore();
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(null); // { freq, midi, cents }
  const [target, setTarget] = useState(null);
  const [success, setSuccess] = useState(false);

  const res = useRef({});
  const canvasRef = useRef(null);
  const history = useRef([]);
  const holdStart = useRef(0);

  const notes = useMemo(() => allPlayableNotes(settings.key), [settings.key]);

  const stop = () => {
    const r = res.current;
    cancelAnimationFrame(r.raf);
    if (r.stream) r.stream.getTracks().forEach((t) => t.stop());
    if (r.source) try { r.source.disconnect(); } catch (e) { /* ignore */ }
    res.current = {};
    setRunning(false);
    setReading(null);
  };

  useEffect(() => stop, []);

  const start = async () => {
    setError('');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Micro non disponible sur cet appareil.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      const c = getCtx();
      const source = c.createMediaStreamSource(stream);
      const analyser = c.createAnalyser();
      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0.5;
      source.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      const spec = new Uint8Array(analyser.frequencyBinCount);
      res.current = { stream, source, analyser, buf, spec, raf: 0, frame: 0 };
      setRunning(true);
      history.current = [];

      const loop = () => {
        const r = res.current;
        if (!r.analyser) return;
        r.frame++;
        // spectre FFT
        r.analyser.getByteFrequencyData(r.spec);
        drawSpectrum(r.spec, c.sampleRate, r.analyser.fftSize);
        // hauteur (1 image sur 2 pour économiser la batterie)
        if (r.frame % 2 === 0) {
          r.analyser.getFloatTimeDomainData(r.buf);
          const f = detectPitch(r.buf, c.sampleRate);
          if (f) {
            const m = freqToMidi(f);
            history.current.push(m);
            if (history.current.length > 5) history.current.shift();
            const sorted = [...history.current].sort((a, b) => a - b);
            const med = sorted[Math.floor(sorted.length / 2)];
            const nearest = Math.round(med);
            setReading({ freq: midiToFreq(med), midi: med, nearest, cents: (med - nearest) * 100 });
          } else {
            history.current = [];
            setReading(null);
          }
        }
        r.raf = requestAnimationFrame(loop);
      };
      res.current.raf = requestAnimationFrame(loop);
    } catch (e) {
      setRunning(false);
      if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) {
        setError('Accès au micro refusé. Ouvrez Paramètres Android › Applications › Harmonica Facile › Autorisations, puis autorisez le micro.');
      } else {
        setError(e && e.message ? e.message : 'Impossible de démarrer le micro.');
      }
    }
  };

  const drawSpectrum = (spec, sampleRate, fftSize) => {
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext('2d');
    const W = cv.width;
    const H = cv.height;
    g.clearRect(0, 0, W, H);
    const maxBin = Math.min(spec.length, Math.floor((3200 * fftSize) / sampleRate));
    const bars = 96;
    const per = maxBin / bars;
    for (let i = 0; i < bars; i++) {
      let v = 0;
      for (let j = Math.floor(i * per); j < Math.floor((i + 1) * per); j++) v = Math.max(v, spec[j]);
      const h = (v / 255) * H;
      g.fillStyle = `hsl(${260 - i * 1.6}, 80%, 60%)`;
      g.fillRect(i * (W / bars), H - h, W / bars - 1, h);
    }
  };

  // positions de l'harmonica correspondant à la note entendue
  const matches = reading ? notes.filter((n) => n.midi === reading.nearest) : [];

  // mode cible
  let targetDiff = null;
  if (target && reading) targetDiff = (reading.midi - target.midi) * 100; // en cents
  useEffect(() => {
    if (!target || targetDiff === null) {
      holdStart.current = 0;
      return;
    }
    if (Math.abs(targetDiff) <= 25) {
      if (!holdStart.current) holdStart.current = performance.now();
      else if (performance.now() - holdStart.current > 400 && !success) setSuccess(true);
    } else {
      holdStart.current = 0;
    }
  }, [targetDiff, target, success]);

  const chooseTarget = (n) => {
    setTarget(n);
    setSuccess(false);
    holdStart.current = 0;
  };

  const active = !!reading;
  const shownCents = target && reading ? Math.max(-50, Math.min(50, targetDiff)) : reading ? reading.cents : 0;

  return (
    <div className="pb-6">
      <Header title="Accordeur" subtitle="Détection de notes 100 % locale via le micro" />
      <div className="p-3 space-y-4">
        <button
          onClick={running ? stop : start}
          className={`w-full h-16 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 ${
            running ? 'bg-red-600 active:bg-red-700' : 'bg-emerald-600 active:bg-emerald-700'
          }`}
        >
          {running ? <MicOff size={26} /> : <Mic size={26} />}
          {running ? 'Arrêter le micro' : 'Activer le micro'}
        </button>
        {error && <p className="p-3 rounded-xl bg-red-950 border border-red-700 text-red-200 text-sm">{error}</p>}

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 text-center">
          <div className="text-6xl font-black h-16">
            {reading ? noteName(reading.nearest, settings.naming) : '—'}
          </div>
          <div className="text-slate-400 h-6">
            {reading ? `${reading.freq.toFixed(1)} Hz · ${reading.cents > 0 ? '+' : ''}${reading.cents.toFixed(0)} cents · ${noteName(reading.nearest, settings.naming === 'fr' ? 'en' : 'fr')}` : running ? 'Jouez une note…' : 'Micro éteint'}
          </div>
          <Gauge cents={shownCents} active={active} />
          {target && (
            <p className={`text-lg font-bold ${success ? 'text-emerald-400' : 'text-slate-200'}`}>
              {success
                ? '✅ Réussi ! Note cible tenue.'
                : !reading
                ? `Cible : ${tokenLabel(target, settings.drawStyle)} (${noteName(target.midi, settings.naming)})`
                : Math.abs(targetDiff) <= 25
                ? 'Presque… tenez la note !'
                : targetDiff > 0
                ? `Trop haut de ${(targetDiff / 100).toFixed(1)} demi-ton(s)${target.bend ? ' — creusez davantage le bend' : ''}`
                : `Trop bas de ${(-targetDiff / 100).toFixed(1)} demi-ton(s)${target.bend ? ' — relâchez un peu le bend' : ''}`}
            </p>
          )}
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-2">Correspond sur votre harmonica :</p>
          <div className="flex flex-wrap gap-2 min-h-[3.5rem]">
            {matches.length === 0 && <span className="text-slate-600 text-sm">{reading ? 'Note absente de cet harmonica' : '—'}</span>}
            {matches.map((n, i) => (
              <span key={i} className={`px-3 py-2 rounded-xl border-2 font-bold ${KIND_STYLES[tokenKind(n)].active}`}>
                {tokenLabel(n, settings.drawStyle)} <span className="font-normal text-xs">{actionLabel(n)}</span>
              </span>
            ))}
          </div>
        </div>

        <canvas ref={canvasRef} width={600} height={120} className="w-full h-24 rounded-xl bg-slate-900 border border-slate-800" />
        <p className="text-[11px] text-slate-500 -mt-2">Spectre FFT (0 – 3 200 Hz)</p>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Target size={20} className="text-purple-400" />
            <h2 className="font-bold flex-1">Mode entraînement : choisir une cible</h2>
            {target && (
              <button onClick={() => chooseTarget(null)} className="text-sm text-slate-400 px-2 h-9">Effacer</button>
            )}
          </div>
          <p className="text-xs text-slate-400 mb-2">Idéal pour travailler les bends : choisissez la note visée puis jouez-la.</p>
          {target && (
            <button
              onClick={() => playNote(midiToFreq(target.midi), 1.2)}
              className="mb-3 w-full h-12 rounded-xl bg-slate-800 active:bg-slate-700 flex items-center justify-center gap-2"
            >
              <Volume2 size={20} /> Écouter la cible {tokenLabel(target, settings.drawStyle)}
            </button>
          )}
          <div className="grid grid-cols-5 gap-1.5">
            {notes.map((n, i) => {
              const sel = target && target.hole === n.hole && target.action === n.action && target.bend === n.bend && target.over === n.over;
              const k = tokenKind(n);
              return (
                <button
                  key={i}
                  onClick={() => chooseTarget(n)}
                  className={`h-12 rounded-lg border-2 font-bold text-sm ${sel ? KIND_STYLES[k].active : KIND_STYLES[k].box}`}
                >
                  {tokenLabel(n, settings.drawStyle)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
