import React from 'react';
import { bentoSkills } from '../data/skills';

export default function SkillGroup() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
      {bentoSkills.map((bento, idx) => (
        <div
          key={idx}
          className="bg-surface/80 border border-borderSubtle/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-crimson/40 hover:bg-surfaceAlt/60 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group h-full"
        >
          <div>
            {/* Category Title & Subtitle without artificial AI module numbering */}
            <div className="mb-5 pb-4 border-b border-borderDark/60">
              <h3 className="font-display font-bold text-lg sm:text-xl text-iceWhite group-hover:text-white transition-colors">
                {bento.category}
              </h3>
              <p className="font-sans text-xs text-silver/60 mt-1 tracking-wide">
                {bento.subtitle}
              </p>
            </div>

            {/* Skill items list */}
            <ul className="space-y-3">
              {bento.skills.map((skill, sIdx) => (
                <li
                  key={sIdx}
                  className="font-mono text-xs sm:text-[13px] text-silver/90 flex items-center gap-2.5 group-hover:text-crispWhite transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-crimson transition-colors shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean Card Footer */}
          <div className="pt-5 mt-6 border-t border-borderDark/60 flex items-center justify-between">
            <span className="font-mono text-[11px] text-mutedSilver">
              {bento.skills.length} Technologies
            </span>
            <span className="font-mono text-[11px] text-silver/60 group-hover:text-silver transition-colors">
              Production
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
