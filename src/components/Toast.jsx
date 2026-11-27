import React from 'react';

export default function Toast({ message, isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div
      id="toast"
      className="fixed bottom-6 right-6 z-50 max-w-sm bg-surfaceAlt/95 backdrop-blur-md border border-borderBright rounded-xl p-3.5 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      <span className="w-2 h-2 rounded-full bg-crimson animate-pulse-subtle shadow-[0_0_8px_rgba(212,21,20,0.8)] shrink-0" />
      <span className="font-mono text-xs text-brightSilver">
        {message}
      </span>
      <button
        onClick={onClose}
        className="ml-auto text-mutedSilver hover:text-white text-xs font-mono px-1"
      >
        ×
      </button>
    </div>
  );
}
