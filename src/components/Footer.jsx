import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-borderDark py-8 bg-obsidian text-mutedSilver">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div>
          <span>© 2026 SUTHAN KISHORE</span>
        </div>

        <div>
          <span>ENGINEERED IN TAMIL NADU</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse-subtle shadow-[0_0_6px_rgba(212,21,20,0.8)]" />
          <span className="text-brightSilver uppercase">ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
}
