import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer({ onNavigateHome, onShowToast }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeClick = (e) => {
    e.preventDefault();
    onShowToast?.('Resume downloaded / opened in new tab');
    window.open(`${import.meta.env.BASE_URL}resume.pdf`, '_blank');
  };

  return (
    <footer className="relative w-full bg-deepObsidian border-t border-borderDark/90 text-mutedSilver">
      {/* Subtle Top Crimson Highlight Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-crimson/45 to-transparent" />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-6 grid grid-cols-1 md:grid-cols-3 items-center gap-6 font-mono text-xs">
        {/* Left: SUTHAN.DEV + © 2026 SUTHAN KISHORE */}
        <div className="flex flex-col items-center md:items-start gap-3 md:justify-self-start">
          <button
            onClick={onNavigateHome || scrollToTop}
            data-sfx-silent="true"
            className="inline-flex items-center gap-2 text-iceWhite hover:text-white font-bold tracking-wider transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-crimson crimson-pulse" />
            <span>{profileData.brandLogo}</span>
          </button>
          <span className="text-[11px] text-mutedSilver tracking-wider">
            © 2026 {profileData.name.toUpperCase()}
          </span>
        </div>

        {/* Center: 3 Links */}
        <div className="flex items-center justify-center gap-6 sm:gap-7 whitespace-nowrap md:justify-self-center">
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-silver/85 hover:text-white transition-colors group"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-silver/85 hover:text-white transition-colors group"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#resume"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-1 text-silver/85 hover:text-white transition-colors group"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Right: Top Arrow + All Rights Reserved */}
        <div className="flex flex-col items-center md:items-end gap-2.5 md:justify-self-end">
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="p-2 rounded-lg bg-surface border border-borderSubtle hover:border-crimson/60 hover:bg-crimson/10 text-silver hover:text-white transition-all cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] text-mutedSilver tracking-wider uppercase">
            ALL RIGHTS RESERVED
          </span>
        </div>
      </div>
    </footer>
  );
}
