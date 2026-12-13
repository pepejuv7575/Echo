import React, { useRef } from 'react';
import { noteMidi, noteName } from '../lib/harmonica.js';

/**
 * Schéma interactif d'un harmonica 10 trous.
 * Moitié haute = souffler (bleu), moitié basse = aspirer (orange).
 * onPress(note) au toucher, onRelease() au relâchement.
 */
export default function HarmonicaSvg({ keyId, naming, selected, onPress, onRelease }) {
  const pressing = useRef(false);

  const down = (e, hole, action) => {
    e.preventDefault();
    pressing.current = true;
    onPress({ hole, action, bend: 0, over: false });
  };
  const up = () => {
    if (!pressing.current) return;
    pressing.current = false;
    onRelease();
  };

  const holeW = 88;
  const gap = 8;
  const x0 = 46;

  return (
    <svg
      viewBox="0 0 1000 330"
      className="w-full select-none"
      style={{ touchAction: 'none' }}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={up}
    >
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset="0.5" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="combG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e293b" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* capots métalliques */}
      <rect x="10" y="10" width="980" height="46" rx="20" fill="url(#metal)" />
      <rect x="10" y="274" width="980" height="46" rx="20" fill="url(#metal)" />
      <text x="500" y="41" textAnchor="middle" fontSize="22" fontWeight="700" fill="#334155">
        ↑ SOUFFLER (haut)
      </text>
      <text x="500" y="305" textAnchor="middle" fontSize="22" fontWeight="700" fill="#334155">
        ↓ ASPIRER (bas)
      </text>

      {/* peigne */}
      <rect x="22" y="56" width="956" height="218" fill="url(#combG)" />

      {Array.from({ length: 10 }, (_, i) => {
        const hole = i + 1;
        const x = x0 + i * (holeW + gap);
        const blowMidi = noteMidi({ hole, action: 'blow' }, keyId);
        const drawMidi = noteMidi({ hole, action: 'draw' }, keyId);
        const selBlow = selected && selected.hole === hole && selected.action === 'blow';
        const selDraw = selected && selected.hole === hole && selected.action === 'draw';
        return (
          <g key={hole}>
            {/* moitié souffler */}
            <g onPointerDown={(e) => down(e, hole, 'blow')} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={64}
                width={holeW}
                height={98}
                rx={14}
                fill={selBlow ? '#3b82f6' : '#1e3a8a'}
                stroke="#60a5fa"
                strokeWidth={selBlow ? 5 : 2}
              />
              <text x={x + holeW / 2} y={108} textAnchor="middle" fontSize="30" fontWeight="800" fill="#ffffff">
                {noteName(blowMidi, naming, false)}
              </text>
              <text x={x + holeW / 2} y={142} textAnchor="middle" fontSize="20" fill="#bfdbfe">
                {noteName(blowMidi, naming, true).replace(/^[^\d-]+/, '')}
              </text>
            </g>
            {/* moitié aspirer */}
            <g onPointerDown={(e) => down(e, hole, 'draw')} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={168}
                width={holeW}
                height={98}
                rx={14}
                fill={selDraw ? '#f97316' : '#7c2d12'}
                stroke="#fb923c"
                strokeWidth={selDraw ? 5 : 2}
              />
              <text x={x + holeW / 2} y={214} textAnchor="middle" fontSize="30" fontWeight="800" fill="#ffffff">
                {noteName(drawMidi, naming, false)}
              </text>
              <text x={x + holeW / 2} y={248} textAnchor="middle" fontSize="20" fill="#fed7aa">
                {noteName(drawMidi, naming, true).replace(/^[^\d-]+/, '')}
              </text>
            </g>
            {/* numéro du trou */}
            <circle cx={x + holeW / 2} cy={165} r={17} fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" pointerEvents="none" />
            <text x={x + holeW / 2} y={173} textAnchor="middle" fontSize="22" fontWeight="800" fill="#f8fafc" pointerEvents="none">
              {hole}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
