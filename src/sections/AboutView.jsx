import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/profile';
import { telemetrySkills } from '../data/skills';
import { achievementsData } from '../data/achievements';
import { certificationsData } from '../data/certifications';
import SectionHeading from '../components/SectionHeading';
import EducationLedger from '../components/EducationLedger';
import StatusPill from '../components/StatusPill';
import Reveal from '../components/Reveal';
import { playClickSfx } from '../utils/sound';

export default function AboutView({ onShowToast }) {
  const [isColor, setIsColor] = useState(false);
  const [activeTelemetrySkill, setActiveTelemetrySkill] = useState(
    telemetrySkills[0].items[0]
  );

  return (
    <div className="w-full">

      {/* ========================================================== */}
      {/* PART 01 // ENGINEERING PROFILE — About Me */}
      {/* ========================================================== */}
      <section className="pt-10 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          title="About Me."
          rightElement={<StatusPill label="Open to Full-Time & Internships" />}
          centerOnMobile
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">

          {/* Left: Clean rounded portrait card */}
          <div className="lg:col-span-4 w-full max-w-[280px] sm:max-w-sm mx-auto lg:max-w-none">
            <div className="relative aspect-[4/5] rounded-2xl border border-borderSubtle overflow-hidden bg-surface shadow-2xl group">
              <img
                src={profileData.avatarUrl}
                alt={profileData.name}
                className={`w-full h-full object-cover transition-all duration-500 ${isColor ? 'filter-none' : 'grayscale contrast-110'
                  }`}
              />

              {/* Bottom Gradient Caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent flex items-end justify-between">
                <div>
                  <span className="font-display font-semibold text-sm text-white block">
                    {profileData.name}
                  </span>
                  <span className="font-mono text-[11px] text-mutedSilver">
                    Tamil Nadu, India
                  </span>
                </div>

                {/* Color / B&W Toggle */}
                <button
                  onClick={() => setIsColor(!isColor)}
                  className="px-2.5 py-1 rounded-lg bg-surface/80 backdrop-blur-md border border-borderSubtle text-[10px] font-mono uppercase tracking-wider text-silver hover:text-white transition-all"
                >
                  {isColor ? 'B&W' : 'COLOR'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Headline + Bio narrative + 3 Pillars */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6">
            <h3 className="font-display font-bold text-[18px] sm:text-2xl lg:text-3xl text-iceWhite leading-[1.35] sm:leading-snug max-w-3xl text-left">
              Full-Stack Web Developer engineering reliable, production-ready software from database to interface.
            </h3>

            <div className="space-y-3 sm:space-y-4 max-w-3xl">
              <p className="font-sans text-[13px] sm:text-base text-silver/90 leading-relaxed mobile-clean-justify sm:text-left">
                {profileData.detailedBio.replace(/—/g, '—\u200B')}
              </p>

              <p className="font-sans text-[13px] sm:text-base text-silver/90 leading-relaxed mobile-clean-justify sm:text-left">
                I focus on writing maintainable code and building user interfaces that solve real operational problems. I also package responsive web apps into Android builds (Capacitor / PWA) when clients need mobile access. I am currently looking for Full-Time and Internship opportunities where I can contribute to production software, collaborate with strong engineering teams, and grow as a developer.
              </p>
            </div>

            {/* 3 Open Hairline Engineering Pillars */}
            <div className="pt-5 sm:pt-6 border-t border-borderDark grid grid-cols-3 divide-x divide-borderDark border-b pb-5 sm:pb-6">
              {profileData.pillars.map((pillar) => (
                <div key={pillar.id} className="px-2 first:pl-0 last:pr-0 sm:px-5 sm:first:pl-0 sm:last:pr-0 text-center lg:text-left">
                  <span className="font-mono text-[9px] sm:text-xs text-crimson font-bold block mb-1 tracking-tight sm:tracking-normal">
                    {pillar.label}
                  </span>
                  <p className="font-display font-semibold text-[11px] sm:text-sm text-brightSilver leading-tight sm:leading-normal">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================== */}
      {/* PART 02 // EDUCATION — Education Ledger */}
      {/* ========================================================== */}
      <section className="py-14 sm:py-20 lg:py-28 relative bg-dot-matrix-fallback border-y border-borderDark/60 overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <Reveal>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
                Education<span className="text-crimson">.</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
                Academic degree and specialized full-stack engineering training.
              </p>
            </div>
          </Reveal>
          <Reveal delay={35}>
            <EducationLedger />
          </Reveal>
        </div>
      </section>

      {/* ========================================================== */}
      {/* PART 03 // INTERACTIVE TELEMETRY MATRIX — Technical Skills */}
      {/* ========================================================== */}
      <section className="py-14 sm:py-20 lg:py-24 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center mb-12 sm:mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Technical Skills<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
              Hover or click any skill pill to inspect real project footprint.
            </p>
          </div>
        </Reveal>

        {/* Live Telemetry Readout Bar */}
        <Reveal delay={30}>
          <div className="p-4 sm:px-5 bg-surfaceAlt/80 border border-borderSubtle rounded-xl mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-6 shadow-md">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-crimson animate-pulse-subtle shrink-0" />
              <span className="font-mono text-xs font-bold text-crimson uppercase tracking-wider">
                TELEMETRY READOUT:
              </span>
              <span className="font-mono text-xs text-iceWhite font-semibold">
                {activeTelemetrySkill.name}
              </span>
            </div>

            <div className="font-mono text-xs text-silver sm:text-right">
              <span className="text-mutedSilver mr-2">DEPLOYED IN //</span>
              <span className="text-brightSilver font-medium">
                {activeTelemetrySkill.projects.join(' • ')}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Categorized 2-Column Skill Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {telemetrySkills.map((cat, cIdx) => (
            <Reveal key={cIdx} delay={(cIdx % 2) * 40} className="h-full">
              <div className="bg-surface/90 border border-borderSubtle rounded-2xl p-5 sm:p-7 flex flex-col h-full">
                <span className="font-mono text-xs text-crimson font-semibold tracking-wider block mb-4 pb-3 border-b border-borderDark/60">
                  {cat.category}
                </span>

                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {cat.items.map((skill, sIdx) => {
                    const isSelected = activeTelemetrySkill.name === skill.name;
                    return (
                      <button
                        key={sIdx}
                        onMouseEnter={() => {
                          setActiveTelemetrySkill(skill);
                          playClickSfx('hover');
                        }}
                        onClick={() => setActiveTelemetrySkill(skill)}
                        className={`px-3 py-1.5 sm:px-3.5 rounded-xl font-mono text-[11px] sm:text-xs transition-all flex items-center gap-1.5 sm:gap-2 text-left max-w-full ${isSelected
                          ? 'bg-crimson text-white font-semibold shadow-md shadow-crimson/20 border border-crimson'
                          : 'bg-surfaceAlt hover:bg-surfaceHover border border-borderDark text-silver hover:text-white'
                          }`}
                      >
                        <span className="break-words">{skill.name}</span>
                        <span className="text-[10px] opacity-60 shrink-0">({skill.projects.length})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ========================================================== */}
      {/* PART 04 // ACHIEVEMENTS & CERTIFICATIONS (EXCLUSIVELY IN ABOUT) */}
      {/* ========================================================== */}
      <section className="py-14 sm:py-20 lg:py-24 relative bg-dot-matrix-fallback border-t border-borderDark/60 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <Reveal>
            <div className="text-center mb-12 sm:mb-14">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
                Achievements &amp; Certifications<span className="text-crimson">.</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
                Competitive hackathons, venture ideas, and verified credentials.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Left: 4 Achievements */}
            <Reveal delay={30} className="lg:col-span-7 space-y-6">
              <div className="border-b border-borderDark pb-3">
                <span className="font-mono text-xs text-silver font-semibold uppercase tracking-wider">
                  COMPETITIVE HACKATHONS &amp; VENTURE IDEAS
                </span>
              </div>

              <div className="divide-y divide-borderDark/80 border-b border-borderDark/80">
                {achievementsData.map((item) => (
                  <div
                    key={item.index}
                    className="py-6 first:pt-0 flex items-start gap-4 sm:gap-5 transition-colors hover:bg-surface/25 px-3 -mx-3 rounded-lg group"
                  >
                    <span className="font-mono text-xs sm:text-sm font-bold text-mutedSilver/60 group-hover:text-crimson pt-0.5 w-6 shrink-0 transition-colors">
                      {item.index}
                    </span>

                    <div className="flex-1 min-w-0 space-y-2">
                      <span className="font-mono text-xs font-bold text-crimson block">
                        {item.tag}
                      </span>

                      <h4 className="font-display font-bold text-base sm:text-lg text-iceWhite group-hover:text-white transition-colors">
                        {item.title}
                      </h4>

                      <p className="font-mono text-xs text-mutedSilver">
                        {item.institution}
                      </p>

                      <p className="font-sans text-xs sm:text-sm text-silver/90 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right: 3 Certifications */}
            <Reveal delay={60} className="lg:col-span-5 space-y-6">
              <div className="border-b border-borderDark pb-3">
                <span className="font-mono text-xs text-silver font-semibold uppercase tracking-wider">
                  VERIFIED CREDENTIALS &amp; CERTIFICATIONS
                </span>
              </div>

              <div className="space-y-5">
                {certificationsData.map((cert, idx) => (
                  <div
                    key={idx}
                    className="group p-5 bg-surface/90 border border-borderSubtle rounded-2xl space-y-3 hover:border-crimson/70 hover:bg-crimson/[0.04] hover:shadow-[0_0_24px_rgba(212,21,20,0.16)] transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-crimson uppercase tracking-wider font-semibold">
                        {cert.issuer}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:text-crimson transition-colors" />
                    </div>

                    <h4 className="font-display font-semibold text-sm sm:text-base text-iceWhite group-hover:text-white transition-colors">
                      {cert.title}
                    </h4>

                    <p className="font-mono text-[11px] text-mutedSilver">
                      {cert.credentialId}
                    </p>

                    <div className="pt-2">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-sfx-button="true"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-brightSilver hover:text-white transition-colors"
                      >
                        <span>Verify Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-crimson" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

    </div>
  );
}
