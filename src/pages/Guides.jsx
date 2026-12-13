import React, { useState } from 'react';
import { ChevronRight, Hand, Smile, Wind, TrendingDown, BookOpen, Zap } from 'lucide-react';
import Header from '../components/Header.jsx';

// ---------------------------------------------------------------- Illustrations SVG

function HarpTop({ x = 20, y = 40, w = 320, highlight = [], dim = [] }) {
  const hw = w / 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={8} fill="#94a3b8" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect
            x={x + i * hw + 5}
            y={y + 10}
            width={hw - 10}
            height={20}
            rx={4}
            fill={highlight.includes(i + 1) ? '#a855f7' : dim.includes(i + 1) ? '#f472b6' : '#0f172a'}
          />
          <text x={x + i * hw + hw / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="#cbd5e1">{i + 1}</text>
        </g>
      ))}
    </g>
  );
}

function SvgHold() {
  return (
    <svg viewBox="0 0 360 220" className="w-full rounded-xl bg-slate-900">
      <text x="180" y="22" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontWeight="700">Main gauche : pince entre pouce et index</text>
      <HarpTop x={70} y={70} w={220} />
      {/* main gauche stylisée */}
      <path d="M40 160 Q30 110 70 95 L95 95 Q105 100 95 112 L78 118 Q70 140 85 170 Z" fill="#fcd34d" opacity="0.85" />
      <path d="M70 70 Q60 50 85 48 L120 52 Q128 58 118 66 L95 70 Z" fill="#fcd34d" opacity="0.85" />
      <text x="40" y="195" fontSize="11" fill="#fde68a">pouce dessous</text>
      <text x="120" y="45" fontSize="11" fill="#fde68a">index dessus</text>
      {/* main droite en coque */}
      <path d="M300 60 Q350 110 300 170 Q285 165 290 150 Q315 110 290 75 Q288 62 300 60 Z" fill="#fdba74" opacity="0.8" />
      <text x="275" y="195" fontSize="11" fill="#fed7aa">main droite en coque</text>
      <path d="M180 140 L180 118" stroke="#60a5fa" strokeWidth="3" markerEnd="url(#arr)" />
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#60a5fa" />
        </marker>
      </defs>
      <text x="180" y="158" textAnchor="middle" fontSize="11" fill="#93c5fd">numéros vers le haut, trou 1 à gauche</text>
    </svg>
  );
}

function SvgEmbouchure() {
  return (
    <svg viewBox="0 0 360 260" className="w-full rounded-xl bg-slate-900">
      <text x="180" y="22" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontWeight="700">Pucker (lèvres en « O »)</text>
      <HarpTop x={20} y={50} w={320} highlight={[4]} />
      <ellipse cx={20 + 3.5 * 32} cy={70} rx={26} ry={30} fill="none" stroke="#f87171" strokeWidth="6" />
      <text x="180" y="120" textAnchor="middle" fontSize="11" fill="#cbd5e1">Les lèvres n'ouvrent qu'un seul trou (ici le 4)</text>

      <text x="180" y="155" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontWeight="700">Tongue Blocking (blocage de langue)</text>
      <HarpTop x={20} y={185} w={320} highlight={[4]} dim={[1, 2, 3]} />
      <ellipse cx={20 + 2 * 32} cy={205} rx={72} ry={32} fill="none" stroke="#f87171" strokeWidth="6" />
      <text x="180" y="250" textAnchor="middle" fontSize="11" fill="#cbd5e1">Bouche sur 4 trous, la langue (rose) bouche 1-2-3 : l'air passe par le 4</text>
    </svg>
  );
}

function SvgBreath() {
  return (
    <svg viewBox="0 0 360 200" className="w-full rounded-xl bg-slate-900">
      <defs>
        <marker id="ab" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#3b82f6" /></marker>
        <marker id="ao" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#f97316" /></marker>
      </defs>
      {/* ventre */}
      <circle cx="70" cy="100" r="45" fill="none" stroke="#64748b" strokeWidth="3" />
      <text x="70" y="104" textAnchor="middle" fontSize="11" fill="#cbd5e1">ventre</text>
      <text x="70" y="165" textAnchor="middle" fontSize="11" fill="#94a3b8">respiration</text>
      <text x="70" y="180" textAnchor="middle" fontSize="11" fill="#94a3b8">abdominale</text>
      <rect x="250" y="80" width="90" height="40" rx="8" fill="#94a3b8" />
      <text x="295" y="105" textAnchor="middle" fontSize="12" fill="#0f172a" fontWeight="700">harmonica</text>
      <path d="M120 80 L240 80" stroke="#3b82f6" strokeWidth="5" markerEnd="url(#ab)" />
      <text x="180" y="70" textAnchor="middle" fontSize="12" fill="#93c5fd" fontWeight="700">SOUFFLER : « hoo »</text>
      <path d="M240 122 L120 122" stroke="#f97316" strokeWidth="5" markerEnd="url(#ao)" />
      <text x="180" y="145" textAnchor="middle" fontSize="12" fill="#fdba74" fontWeight="700">ASPIRER : « hii »</text>
      <text x="180" y="190" textAnchor="middle" fontSize="11" fill="#cbd5e1">Gorge ouverte, débit d'air doux et régulier</text>
    </svg>
  );
}

function SvgBend() {
  const stages = [
    { x: 60, label: '« i »', tongueY: 60, note: 'Ré (-4)' },
    { x: 180, label: '« ou »', tongueY: 78, note: '…' },
    { x: 300, label: '« oh »', tongueY: 96, note: 'Do♯ (-4\')' }
  ];
  return (
    <svg viewBox="0 0 360 220" className="w-full rounded-xl bg-slate-900">
      <text x="180" y="20" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontWeight="700">La langue recule et s'abaisse</text>
      {stages.map((s, i) => (
        <g key={i}>
          {/* cavité buccale */}
          <path d={`M${s.x - 45} 50 Q${s.x} 30 ${s.x + 45} 50 L${s.x + 45} 120 L${s.x - 45} 120 Z`} fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          {/* langue */}
          <path d={`M${s.x - 45} 120 Q${s.x - 10} ${s.tongueY} ${s.x + 40} ${s.tongueY + 25} L${s.x + 45} 120 Z`} fill="#f472b6" />
          <text x={s.x} y="145" textAnchor="middle" fontSize="13" fill="#d8b4fe" fontWeight="700">{s.label}</text>
          <text x={s.x} y="165" textAnchor="middle" fontSize="11" fill="#cbd5e1">{s.note}</text>
          {i < 2 && <text x={s.x + 60} y="90" textAnchor="middle" fontSize="20" fill="#a855f7">→</text>}
        </g>
      ))}
      <path d="M40 195 L320 210" stroke="#a855f7" strokeWidth="4" />
      <text x="180" y="196" textAnchor="middle" fontSize="11" fill="#d8b4fe">la note descend progressivement</text>
    </svg>
  );
}

// ---------------------------------------------------------------- Contenu des guides

const GUIDES = [
  {
    id: 'lire',
    icon: BookOpen,
    title: 'Lire une tablature',
    color: 'text-sky-400',
    content: () => (
      <>
        <p>Une tablature indique <b>quel trou</b> jouer et <b>comment</b> :</p>
        <ul>
          <li><b className="text-blue-300">4</b> : souffler dans le trou 4 (bleu).</li>
          <li><b className="text-orange-300">-4</b> ou <b className="text-orange-300">(4)</b> : aspirer dans le trou 4 (orange).</li>
          <li><b className="text-purple-300">-4'</b> : aspirer en faisant un bend d'½ ton. <b className="text-purple-300">-3''</b> = 1 ton, <b className="text-purple-300">-3'''</b> = 1 ton ½ (violet).</li>
          <li><b className="text-purple-300">8'</b> : bend soufflé (trous 8 à 10).</li>
          <li><b className="text-pink-300">6o</b> : overblow / <b className="text-pink-300">-7o</b> : overdraw (rose, technique avancée).</li>
          <li>Le petit chiffre dans le coin = durée en temps (2 = note longue, 0.5 = note courte).</li>
          <li><b>|</b> sépare les mesures, ⏸ est un silence.</li>
        </ul>
        <p>Dans le lecteur, lancez le <b>défilement automatique</b> : la note à jouer s'allume au rythme du métronome. Baissez le tempo pour commencer !</p>
      </>
    )
  },
  {
    id: 'tenir',
    icon: Hand,
    title: 'Tenir l\'harmonica',
    color: 'text-yellow-400',
    content: () => (
      <>
        <SvgHold />
        <ol>
          <li>Prenez l'harmonica dans la <b>main gauche</b>, numéros <b>vers le haut</b>, trou 1 (graves) <b>à gauche</b>.</li>
          <li>Pincez-le entre le <b>pouce</b> (dessous) et l'<b>index</b> (dessus), le plus loin possible vers l'arrière pour laisser les lèvres bien s'enfoncer.</li>
          <li>La <b>main droite</b> forme une coque derrière l'harmonica : en l'ouvrant et la fermant, vous obtenez l'effet « wah-wah ».</li>
          <li>Coudes détendus, épaules basses, tête droite : l'air doit circuler librement.</li>
        </ol>
        <p className="tip">💡 Enfoncez l'harmonica <b>profondément</b> entre les lèvres (partie humide de la lèvre) : c'est le secret d'un son plein et étanche.</p>
      </>
    )
  },
  {
    id: 'embouchure',
    icon: Smile,
    title: 'Embouchure : Pucker vs Tongue Blocking',
    color: 'text-red-400',
    content: () => (
      <>
        <SvgEmbouchure />
        <h3>Pucker (lèvres pincées)</h3>
        <ul>
          <li>Formez un petit « O » comme pour siffler ou boire à la paille.</li>
          <li>Seul un trou doit sonner. Testez : soufflez dans le 4, puis vérifiez qu'on n'entend pas le 3 ou le 5.</li>
          <li>Avantages : simple, idéal pour débuter et pour les bends.</li>
        </ul>
        <h3>Tongue Blocking (blocage de langue)</h3>
        <ul>
          <li>Ouvrez la bouche sur environ 4 trous.</li>
          <li>Posez le bout de la langue sur l'harmonica pour boucher les 3 trous de gauche : l'air passe uniquement par le trou de droite.</li>
          <li>Avantages : son plus gros, permet les effets d'accords (« slaps », octaves). Technique du blues traditionnel.</li>
        </ul>
        <p className="tip">💡 Commencez par le Pucker. Le Tongue Blocking s'apprend ensuite, sans abandonner le premier : les pros utilisent les deux.</p>
      </>
    )
  },
  {
    id: 'respiration',
    icon: Wind,
    title: 'Respiration : souffler et aspirer sans forcer',
    color: 'text-blue-400',
    content: () => (
      <>
        <SvgBreath />
        <ol>
          <li><b>Respirez à travers l'harmonica</b>, pas « dans » l'harmonica : il s'agit d'un courant d'air doux, pas d'une force.</li>
          <li>Utilisez la <b>respiration abdominale</b> : le ventre se gonfle à l'aspiration, se rentre au souffle.</li>
          <li><b>Souffler</b> : prononcez silencieusement « hoo ». <b>Aspirer</b> : prononcez silencieusement « hii ».</li>
          <li>Gardez la <b>gorge ouverte</b> comme pour bâiller. Ne gonflez pas les joues.</li>
          <li>Alternez souffle et aspiration pour ne jamais être à court d'air. Si vous êtes essoufflé, profitez d'un silence pour respirer par le nez.</li>
        </ol>
        <p className="tip">💡 Exercice : 4 temps en soufflant dans le 4, 4 temps en aspirant dans le 4, pendant 2 minutes, avec le métronome à 60 BPM. Le son doit rester stable et clair.</p>
        <p className="tip">⚠️ Aspirer trop fort abîme les anches (surtout les trous 1 à 4) et fausse les notes.</p>
      </>
    )
  },
  {
    id: 'bends',
    icon: TrendingDown,
    title: 'Réussir ses bends pas à pas',
    color: 'text-purple-400',
    content: () => (
      <>
        <SvgBend />
        <p>Le <b>bend</b> (altération) fait baisser une note en changeant la forme de la bouche. On commence par le <b>trou 4 aspiré</b> (Ré → Do♯ sur un harmonica en Do).</p>
        <ol>
          <li><b>Son propre d'abord</b> : jouez -4 seul, clair et stable, avec une embouchure Pucker.</li>
          <li><b>Le « i »</b> : en aspirant, placez la langue en position « i » (comme dans « hii »).</li>
          <li><b>Glissez vers « ou »</b> : tout en aspirant, enchaînez lentement « i… ou » (« kii-ouu »). La langue recule et s'abaisse, la cavité buccale s'agrandit.</li>
          <li><b>Abaissez la mâchoire</b> légèrement, comme pour dire « oh ». Le point d'aspiration recule vers la gorge.</li>
          <li><b>N'aspirez pas plus fort !</b> Le bend vient de la forme de la bouche, pas de la puissance.</li>
          <li><b>Vérifiez avec l'accordeur</b> de l'application : choisissez la cible « -4' » et regardez l'aiguille descendre.</li>
          <li>Ensuite : -1', -6', puis le trou 2 (-2', -2'') et le redoutable trou 3 (-3', -3'', -3''').</li>
        </ol>
        <p className="tip">💡 Les bends sont plus faciles sur les harmonicas graves (Sol, La) et plus difficiles sur les aigus. Il faut souvent des jours, voire des semaines : c'est normal !</p>
        <p className="tip">🎯 Les bends soufflés (8', 9', 10'') se font avec le même principe, en soufflant, la langue un peu plus en avant.</p>
      </>
    )
  },
  {
    id: 'overblow',
    icon: Zap,
    title: 'Overblows (avancé)',
    color: 'text-pink-400',
    content: () => (
      <>
        <p>L'<b>overblow</b> (trous 1, 4, 5, 6) et l'<b>overdraw</b> (trous 7, 9, 10) donnent les notes manquantes de la gamme chromatique.</p>
        <ol>
          <li>Maîtrisez d'abord les bends aspirés du même trou (ex. -6').</li>
          <li>Sur le trou 6, soufflez avec la position de langue d'un bend (« kouh »), en concentrant l'air.</li>
          <li>L'anche de souffle se bloque et un son plus aigu apparaît brusquement : c'est l'overblow (6o = Si♭ sur un Do).</li>
          <li>Un harmonica bien réglé (anches basses) aide énormément.</li>
        </ol>
        <p className="tip">💡 Commencez par 6o, le plus facile, puis 5o et 4o.</p>
      </>
    )
  }
];

export default function Guides() {
  const [open, setOpen] = useState(null);
  const guide = GUIDES.find((g) => g.id === open);

  if (guide) {
    const C = guide.content;
    return (
      <div className="pb-6">
        <Header title={guide.title} onBack={() => setOpen(null)} />
        <article className="guide p-4 space-y-3 text-slate-200 leading-relaxed">
          <C />
        </article>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <Header title="Guides & technique" subtitle="Apprendre pas à pas" />
      <ul className="p-3 space-y-2">
        {GUIDES.map((g) => {
          const Icon = g.icon;
          return (
            <li key={g.id}>
              <button onClick={() => setOpen(g.id)} className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 active:bg-slate-800 flex items-center gap-3 text-left">
                <span className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                  <Icon className={g.color} size={26} />
                </span>
                <span className="flex-1 font-semibold text-lg">{g.title}</span>
                <ChevronRight className="text-slate-500" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
