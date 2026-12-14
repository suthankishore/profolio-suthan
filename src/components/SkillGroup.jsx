import React from 'react';
import { bentoSkills } from '../data/skills';
import Reveal from './Reveal';

function TechLogo({ name }) {
  const cls = 'w-[17px] h-[17px] shrink-0 text-silver/85 group-hover:text-brightSilver group-hover/item:text-crimson transition-all duration-300 group-hover/item:scale-110';

  switch (name) {
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className={cls} aria-hidden="true">
          <path d="M3 2l1.64 18.35L12 22.5l7.36-2.15L21 2H3zm14.5 3.6l-.2 2.3H8.9l.2 2.3h8l-.6 6.8-4.5 1.3-4.5-1.3-.3-3.4h2.2l.15 1.7 2.45.7 2.45-.7.25-2.8H7.1L6.5 5.6h11z" />
        </svg>
      );

    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className={cls} aria-hidden="true">
          <path d="M3 2l1.64 18.35L12 22.5l7.36-2.15L21 2H3zm14.5 3.6l-.2 2.3h-5.2l-.1.05 5.1 2.2-.6 6.85-4.5 1.3-4.5-1.3-.3-3.4h2.2l.15 1.7 2.45.7 2.45-.7.25-2.8H7.3l.2-2.2 4.4-1.95H6.7l-.2-2.3h11z" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11 9.5v5.8a1.9 1.9 0 0 1-3.3 1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.6 10.9c-.2-.8-.9-1.3-1.8-1.3-1 0-1.7.5-1.7 1.3 0 .8.7 1.2 1.8 1.5 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.6-2 1.6-1 0-1.8-.4-2-1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M5.5 3.5h13a2 2 0 0 1 2 2v3.1c0 1.2.6 2.1 1.5 2.5v1.8c-.9.4-1.5 1.3-1.5 2.5v3.1a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-3.1c0-1.2-.6-2.1-1.5-2.5v-1.8c.9-.4 1.5-1.3 1.5-2.5V5.5a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.2 7.6h3.3a2.1 2.1 0 0 1 0 4.2H9.2V7.6zm0 4.2h3.7a2.2 2.2 0 0 1 0 4.4H9.2v-4.4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className={cls} aria-hidden="true">
          <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10.1s2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2.1 1.2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z" />
          <path opacity="0.62" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.8-2.2-3.9-2.2-3.9h-1.3v1.9s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.8S8 22 12.1 22zm2.1-1.2a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" />
        </svg>
      );

    case 'Django':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11.2 6.5v9.8m0-4.6c-2.5-.3-4.1.9-4.1 2.6 0 1.7 1.6 2.7 4.1 2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.7" cy="7.2" r="1.1" fill="currentColor" />
          <path d="M15.7 10.2v5.8c0 1.6-.9 2.7-2.6 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Django REST (DRF)':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M12 3v6.8M19.5 16.7l-5.6-3.4M4.5 16.7l5.6-3.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M9 3h6M10 3v5.4L5.1 17.6A2.1 2.1 0 0 0 7 20.5h10a2.1 2.1 0 0 0 1.9-2.9L14 8.4V3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 15.2h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10.5" cy="17.8" r="0.9" fill="currentColor" />
          <circle cx="14" cy="17.4" r="0.7" fill="currentColor" />
        </svg>
      );

    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M8 4.5C6.5 4.5 6 5.4 6 6.8v2.9c0 1.1-.6 1.9-1.5 2.3.9.4 1.5 1.2 1.5 2.3v2.9c0 1.4.5 2.3 2 2.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 4.5c1.5 0 2 .9 2 2.3v2.9c0 1.1.6 1.9 1.5 2.3-.9.4-1.5 1.2-1.5 2.3v2.9c0 1.4-.5 2.3-2 2.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="12" r="1.1" fill="currentColor" />
          <circle cx="12" cy="12" r="1.1" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1.1" fill="currentColor" />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M4.5 17.5C6.6 12.2 10.4 7.7 15.8 6.4c1.9-.4 3.4.3 4.2 1.5-1-.3-2.1-.1-2.9.6 1 .4 1.7 1.2 1.9 2.3-1.2-.6-2.4-.5-3.4.1-2.4 1.4-3.7 4-4.7 6.8-.9 0-1.6-.4-2.2-1.1-.9.5-2.5.7-4.2.9z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15.2" cy="8.9" r="0.8" fill="currentColor" />
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M12 4.2c-3.8 0-6.5 2.3-6.5 5.8 0 2.5 1.3 4.3 3 5.2v2.9c0 1.2.9 2.1 2.1 2.1.9 0 1.6-.6 1.8-1.4l.4-2.1h1.4l.6 2.8c.2.9 1 1.5 1.9 1.5 1.2 0 2.1-.9 2.1-2.1v-4.2c1.1-1.2 1.7-2.8 1.7-4.7 0-3.5-2.7-5.8-8.5-5.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="9.6" cy="9.6" r="0.9" fill="currentColor" />
          <circle cx="14.4" cy="9.6" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'SQLite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 6.2v11.6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M13.6 21.3c-.5.7-1.6.3-1.6-.5v-7.2h7.4c1 0 1.6 1.1 1 1.9l-6.8 5.8z" />
          <path opacity="0.65" d="M10.4 2.7c.5-.7 1.6-.3 1.6.5v7.2H4.6c-1 0-1.6-1.1-1-1.9l6.8-5.8z" />
        </svg>
      );

    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M5.5 17.3L8.1 3.4l4 7.5-6.6 6.4z" fill="currentColor" opacity="0.72" />
          <path d="M12.1 10.9l3.3-5.2 3.1 11.6L12 20.9l-6.5-3.6 6.6-6.4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M17.5 2.5L8.6 11.1 4.8 8.2 3 9.4v5.2l1.8 1.2 3.8-2.9 8.9 8.6 3.5-1.6V4.1l-3.5-1.6zm-.3 4.7v9.6L11.5 12l5.7-4.8z" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="8.2" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.8" r="1.4" fill="currentColor" />
          <circle cx="15.8" cy="12" r="1.4" fill="currentColor" />
          <path d="M12 9.6v4.8M12 9.6l2.8 2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3zM12 3h3a3 3 0 0 1 0 6h-3V3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'Cloudinary':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path d="M6.8 18.2h10.8a3.7 3.7 0 0 0 .5-7.36A5.3 5.3 0 0 0 7.6 9.1a4 4 0 0 0-.8 9.1z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 15.2v-4.4m0 0l-1.8 1.8m1.8-1.8l1.8 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <span className="w-2 h-2 rounded-full bg-neutral-600 group-hover:bg-crimson transition-colors shrink-0" />
      );
  }
}

export default function SkillGroup() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
      {bentoSkills.map((bento, idx) => (
        <Reveal key={idx} delay={idx * 40} className="h-full">
          <div
            className="relative bg-surface/85 border border-borderSubtle/80 rounded-2xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:border-crimson/45 hover:bg-surfaceAlt/70 hover:shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(212,21,20,0.08)] group h-full"
          >
            {/* Category Title & Subtitle */}
            <div className="mb-5 pb-4 border-b border-borderDark/70">
              <h3 className="font-display font-bold text-lg sm:text-xl text-crimson tracking-tight transition-colors">
                {bento.category}
              </h3>
              <p className="font-sans text-xs text-silver/70 mt-1 tracking-wide">
                {bento.subtitle}
              </p>
            </div>

            {/* Skill items list with vector tech logos & premium crimson hover */}
            <ul className="space-y-2 flex-1">
              {bento.skills.map((skill, sIdx) => (
                <li
                  key={sIdx}
                  className="group/item relative font-mono text-xs sm:text-[13px] text-silver/90 flex items-center gap-3 px-2.5 py-2 -mx-2 rounded-xl border border-transparent bg-white/[0.015] hover:bg-crimson/[0.09] hover:border-crimson/40 hover:text-crispWhite hover:shadow-[0_0_18px_rgba(212,21,20,0.22)] hover:translate-x-1 transition-all duration-300 cursor-default"
                >
                  <span className="w-7 h-7 rounded-lg bg-obsidian/90 border border-borderDark/90 group-hover/item:border-crimson/55 group-hover/item:bg-crimson/15 group-hover/item:shadow-[0_0_12px_rgba(212,21,20,0.35)] flex items-center justify-center shrink-0 transition-all duration-300">
                    <TechLogo name={skill} />
                  </span>
                  <span className="truncate font-medium tracking-tight">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
