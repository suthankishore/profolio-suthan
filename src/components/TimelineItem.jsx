import React, { useEffect, useState, useRef } from 'react';
import { experienceData } from '../data/experience';

export default function TimelineItem() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0.25);
  const [activeNodes, setActiveNodes] = useState([true, false, false]);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const rawProgress = (viewportTrigger - rect.top) / Math.max(1, rect.height * 0.85);
      const clamped = Math.max(0.22, Math.min(1, rawProgress));
      setScrollProgress(clamped);

      const numItems = experienceData.length;
      const newActive = experienceData.map((_, idx) => {
        const threshold = (idx + 0.25) / numItems;
        return clamped >= threshold;
      });
      setActiveNodes(newActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-6 sm:space-y-8">
      {/* Base Continuous 1.5px Vertical Line with Scroll Crimson Progress Beam */}
      <div className="absolute left-[11px] sm:left-[15px] top-6 bottom-6 w-[1.5px] bg-[#262626] overflow-hidden">
        <div
          className="w-full bg-crimson shadow-[0_0_12px_#D41514] transition-all duration-150"
          style={{ height: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {experienceData.map((item, idx) => {
        const isActive = activeNodes[idx];
        const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
        return (
          <article
            key={item.id || idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className={`relative transition-opacity duration-300 ${isDimmed ? 'opacity-60' : 'opacity-100'}`}
          >
            {/* Glowing Red Target Node on Left Rail */}
            <span
              className={`timeline-node-outer absolute -left-8 sm:-left-12 top-5 sm:top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? 'bg-crimson/30 border border-crimson shadow-[0_0_16px_rgba(212,21,20,0.65)] scale-105'
                  : 'bg-crimson/15 border border-crimson/50'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-crimson ${
                  idx === 0 ? 'crimson-pulse' : ''
                }`}
              />
            </span>

            {/* Left-Crimson-Bordered Card Styled in Portfolio Theme */}
            <div className="bg-surface/90 border border-borderSubtle border-l-[3.5px] border-l-crimson rounded-2xl p-5 sm:p-7 space-y-4 hover:-translate-y-0.5 hover:border-crimson/55 hover:border-l-crimson hover:bg-surfaceAlt/60 hover:shadow-[0_12px_32px_rgba(0,0,0,0.6),0_0_20px_rgba(212,21,20,0.14)] transition-all duration-300 shadow-xl group">
              {/* Top Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-iceWhite group-hover:text-white transition-colors leading-snug">
                    {item.role}
                  </h3>
                  <div className="font-mono text-xs text-mutedSilver flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-2 mt-1">
                    <span className="text-silver font-semibold">{item.company}</span>
                    <span className="hidden sm:inline text-borderDark">•</span>
                    <span className="uppercase tracking-wider">{item.location}</span>
                  </div>
                </div>

                <span
                  className={`self-start font-mono text-xs px-3 py-1 rounded border tracking-wider uppercase shrink-0 ${
                    item.isCurrent
                      ? 'text-crimson border-crimson/40 bg-crimson/10 font-semibold shadow-[0_0_12px_rgba(212,21,20,0.15)]'
                      : 'text-neutral-300 border-neutral-800 bg-neutral-900/60 font-medium'
                  }`}
                >
                  {item.periodBadge}
                </span>
              </div>

              {/* Clean Concise Bullet Points */}
              <ul className="space-y-2.5 pt-1 font-sans text-xs sm:text-sm text-silver/85 group-hover:text-iceWhite leading-relaxed transition-colors duration-300">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="text-crimson font-mono text-xs mt-0.5 shrink-0 font-bold">›</span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Tech Stack Tags (Mobile: 3 per row without STACK //; Desktop: unchanged) */}
              <div className="pt-3 border-t border-borderDark/60 flex flex-col gap-1.5 sm:hidden font-mono text-xs text-mutedSilver">
                {[0, 3].map((startIdx) => {
                  const rowPills = item.techPills.slice(startIdx, startIdx + 3);
                  if (rowPills.length === 0) return null;
                  return (
                    <div key={startIdx} className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar">
                      {rowPills.map((pill, pillIdx) => (
                        <span
                          key={pillIdx}
                          className="px-2 py-0.5 rounded bg-surfaceAlt border border-borderSubtle text-silver text-[9.5px] font-mono whitespace-nowrap shrink-0 group-hover:border-crimson/30 transition-colors"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  );
                })}
              </div>

              <div className="hidden sm:flex pt-3 border-t border-borderDark/60 flex-wrap items-center gap-2 font-mono text-xs text-mutedSilver">
                <span className="text-mutedSilver uppercase text-[10px] tracking-wider font-semibold">STACK //</span>
                {item.techPills.map((pill, pillIdx) => (
                  <span
                    key={pillIdx}
                    className="px-2.5 py-1 rounded bg-surfaceAlt border border-borderSubtle text-silver text-[11px] font-mono group-hover:border-crimson/30 hover:text-white hover:border-crimson/60 transition-colors"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
