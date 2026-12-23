import React from 'react';
import { educationData } from '../data/education';

export default function EducationLedger() {
  return (
    <div className="border-t border-b border-borderDark/80 divide-y divide-borderDark/80">
      {educationData.map((item, idx) => (
        <div
          key={idx}
          className="py-5 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-8 group transition-colors hover:bg-surface/30 px-2 sm:px-5 rounded-lg"
        >
          {/* Column 1: Date with status dot (+ Mobile Top-Right Badge) */}
          <div className="md:w-52 shrink-0 flex items-center justify-between gap-2.5 md:justify-start md:gap-3">
            <div className="flex items-center gap-2.5 md:gap-3 min-w-0">
              <span
                className={`inline-block w-2 h-2 md:w-2.5 md:h-2.5 rounded-full shrink-0 ${item.periodCrimson
                  ? 'bg-crimson shadow-[0_0_8px_rgba(212,21,20,0.8)] crimson-pulse'
                  : 'bg-neutral-500'
                  }`}
              />
              <span
                className={`font-mono text-[11px] sm:text-sm tracking-wider truncate ${item.periodCrimson
                  ? 'text-crimson font-semibold'
                  : 'text-neutral-400'
                  }`}
              >
                {item.period}
              </span>
            </div>

            <span
              className={`md:hidden shrink-0 inline-block font-mono text-[10px] px-2.5 py-0.5 rounded border tracking-wider uppercase ${item.isCrimsonStatus
                ? 'text-crimson border-crimson/40 bg-crimson/10 font-semibold shadow-[0_0_10px_rgba(212,21,20,0.15)]'
                : 'text-neutral-300 border-neutral-800 bg-neutral-900/60 font-medium'
                }`}
            >
              {item.statusBadge}
            </span>
          </div>

          {/* Column 2: Qualification & Institution */}
          <div className="flex-1 min-w-0 md:pr-4">
            <h3 className="font-display font-bold text-lg sm:text-xl lg:text-[22px] text-iceWhite group-hover:text-white transition-colors leading-snug">
              {item.title}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-silver/80 mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {item.details ? (
                item.details.map((part, pIdx) => (
                  <React.Fragment key={pIdx}>
                    {pIdx > 0 && <span className="text-neutral-600 text-xs">·</span>}
                    <span>{part}</span>
                  </React.Fragment>
                ))
              ) : (
                <span>{item.institution}</span>
              )}
            </p>
          </div>

          {/* Column 3: Status / CGPA Badge (Desktop unchanged) */}
          <div className="hidden md:flex shrink-0 md:text-right items-center md:justify-end">
            <span
              className={`inline-block font-mono text-xs sm:text-[13px] px-3.5 py-1.5 rounded border tracking-wider uppercase ${item.isCrimsonStatus
                ? 'text-crimson border-crimson/40 bg-crimson/10 font-semibold shadow-[0_0_12px_rgba(212,21,20,0.15)]'
                : 'text-neutral-300 border-neutral-800 bg-neutral-900/60 font-medium'
                }`}
            >
              {item.statusBadge}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
