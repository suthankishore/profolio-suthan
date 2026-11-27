import React from 'react';

export default function ProjectFilter({ currentFilter, onSelectFilter, totalCount, clientCount }) {
  return (
    <div className="flex items-center gap-6 border-b border-borderDark pb-3 mb-8">
      <button
        onClick={() => onSelectFilter('all')}
        className={`relative font-mono text-xs uppercase tracking-wider pb-2 transition-colors ${
          currentFilter === 'all'
            ? 'text-white font-semibold'
            : 'text-mutedSilver hover:text-brightSilver'
        }`}
      >
        <span>ALL ({totalCount.toString().padStart(2, '0')})</span>
        {currentFilter === 'all' && (
          <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-crimson shadow-[0_0_6px_rgba(212,21,20,0.8)]" />
        )}
      </button>

      <button
        onClick={() => onSelectFilter('client')}
        className={`relative font-mono text-xs uppercase tracking-wider pb-2 transition-colors ${
          currentFilter === 'client'
            ? 'text-white font-semibold'
            : 'text-mutedSilver hover:text-brightSilver'
        }`}
      >
        <span>CLIENT PROJECTS ({clientCount.toString().padStart(2, '0')})</span>
        {currentFilter === 'client' && (
          <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-crimson shadow-[0_0_6px_rgba(212,21,20,0.8)]" />
        )}
      </button>
    </div>
  );
}
