import React from 'react';

export default function StatusPill({ label, pulsing = true, variant = 'crimson' }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface border border-borderSubtle rounded-full text-xs font-mono text-silver tracking-wider">
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          variant === 'crimson' ? 'bg-crimson shadow-[0_0_6px_rgba(212,21,20,0.8)]' : 'bg-emerald-500'
        } ${pulsing ? 'animate-pulse-subtle' : ''}`}
      />
      <span className="uppercase text-[11px] font-medium tracking-wider">{label}</span>
    </div>
  );
}
