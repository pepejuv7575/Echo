import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Header({ title, subtitle, onBack, right }) {
  return (
    <header className="sticky top-0 z-20 bg-slate-950/95 backdrop-blur border-b border-slate-800 safe-top">
      <div className="flex items-center gap-2 px-3 h-16">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Retour"
            className="w-12 h-12 flex items-center justify-center rounded-xl active:bg-slate-800"
          >
            <ArrowLeft size={28} />
          </button>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{title}</h1>
          {subtitle && <p className="text-xs text-slate-400 truncate">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}
