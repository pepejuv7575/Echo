import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import { useStore } from '../lib/store.jsx';
import { KEYS } from '../lib/harmonica.js';
import { playNote } from '../lib/audio.js';

function Section({ title, children }) {
  return (
    <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3">
      <h2 className="font-bold text-lg">{title}</h2>
      {children}
    </section>
  );
}

function Seg({ options, value, onChange }) {
  return (
    <div className="flex gap-2">
      {options.map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={`flex-1 h-12 rounded-xl border font-semibold ${
            value === v ? 'bg-purple-600 border-purple-400' : 'bg-slate-800 border-slate-700 text-slate-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Switch({ label, on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} className="w-full flex items-center justify-between h-12">
      <span>{label}</span>
      <span className={`w-14 h-8 rounded-full p-1 transition ${on ? 'bg-purple-600' : 'bg-slate-700'}`}>
        <span className={`block w-6 h-6 rounded-full bg-white transition ${on ? 'translate-x-6' : ''}`} />
      </span>
    </button>
  );
}

export default function Settings() {
  const { settings, updateSettings, userSongs, importSongs } = useStore();
  const [io, setIo] = useState('');
  const [msg, setMsg] = useState('');

  const exportSongs = async () => {
    const txt = JSON.stringify(userSongs, null, 2);
    setIo(txt);
    try {
      await navigator.clipboard.writeText(txt);
      setMsg(`${userSongs.length} tablature(s) copiée(s) dans le presse-papiers.`);
    } catch (e) {
      setMsg('Copiez le texte ci-dessous pour sauvegarder vos tablatures.');
    }
  };

  const doImport = () => {
    try {
      const data = JSON.parse(io);
      const list = Array.isArray(data) ? data : [data];
      importSongs(list);
      setMsg(`${list.length} tablature(s) importée(s).`);
      setIo('');
    } catch (e) {
      setMsg('Texte invalide : collez un export JSON de tablatures.');
    }
  };

  return (
    <div className="pb-6">
      <Header title="Réglages" />
      <div className="p-3 space-y-3">
        <Section title="Tonalité de l'harmonica">
          <p className="text-sm text-slate-400">Notes, sons et accordeur s'adaptent à la tonalité gravée sur votre harmonica.</p>
          <div className="grid grid-cols-4 gap-2">
            {KEYS.map((k) => (
              <button
                key={k.id}
                onClick={() => {
                  updateSettings({ key: k.id });
                  playNote(440 * Math.pow(2, (60 + k.offset - 69) / 12), 0.4);
                }}
                className={`h-14 rounded-xl border flex flex-col items-center justify-center ${
                  settings.key === k.id ? 'bg-purple-600 border-purple-400' : 'bg-slate-800 border-slate-700'
                }`}
              >
                <span className="font-bold">{k.label}</span>
                <span className="text-[11px] opacity-70">{k.en}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section title="Affichage">
          <p className="text-sm text-slate-400">Nom des notes</p>
          <Seg options={[['fr', 'Do Ré Mi'], ['en', 'C D E']]} value={settings.naming} onChange={(v) => updateSettings({ naming: v })} />
          <p className="text-sm text-slate-400">Notation de l'aspiration</p>
          <Seg options={[['minus', '-4'], ['paren', '(4)']]} value={settings.drawStyle} onChange={(v) => updateSettings({ drawStyle: v })} />
          <Switch label="Afficher le nom des notes sous la tablature" on={settings.showNoteNames} onChange={(v) => updateSettings({ showNoteNames: v })} />
        </Section>

        <Section title="Son & lecture">
          <label className="block">
            <span className="text-sm text-slate-400">Volume : {Math.round(settings.volume * 100)} %</span>
            <input type="range" min="0" max="1" step="0.05" value={settings.volume} onChange={(e) => updateSettings({ volume: parseFloat(e.target.value) })} className="w-full" />
          </label>
          <Switch label="Clic du métronome" on={settings.metronomeSound} onChange={(v) => updateSettings({ metronomeSound: v })} />
          <Switch label="Jouer la mélodie (synthétiseur)" on={settings.playMelody} onChange={(v) => updateSettings({ playMelody: v })} />
          <Switch label="Décompte d'une mesure" on={settings.countIn} onChange={(v) => updateSettings({ countIn: v })} />
        </Section>

        <Section title="Sauvegarde de mes tablatures">
          <p className="text-sm text-slate-400">Vos tablatures sont enregistrées sur le téléphone. Exportez-les pour les garder ou les partager.</p>
          <div className="flex gap-2">
            <button onClick={exportSongs} className="flex-1 h-12 rounded-xl bg-slate-800 border border-slate-700 font-semibold">Exporter</button>
            <button onClick={doImport} className="flex-1 h-12 rounded-xl bg-slate-800 border border-slate-700 font-semibold">Importer</button>
          </div>
          <textarea
            value={io}
            onChange={(e) => setIo(e.target.value)}
            rows={4}
            placeholder="Collez ici un export pour l'importer…"
            className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 font-mono text-xs"
          />
          {msg && <p className="text-sm text-emerald-300">{msg}</p>}
        </Section>

        <Section title="À propos">
          <p className="text-sm text-slate-400">
            Harmonica Facile 1.0 — application 100 % gratuite, sans publicité, sans compte et sans connexion Internet.
            Les sons sont générés en direct par un synthétiseur intégré ; l'analyse du micro se fait uniquement sur le téléphone.
          </p>
        </Section>
      </div>
    </div>
  );
}
