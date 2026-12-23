import React from 'react';
import v2StudioImage from '../assets/v2-cinematic-studio.jpg';
import thathaPattiKadaiImg from '../assets/thatha-patti-kadai-pos.jpg';
import madhuramHoneyImg from '../assets/madhuram-honey.jpg';
import solevaFootwearImg from '../assets/soleva-footwear.jpg';
import sidxPortfolioImg from '../assets/sidx-portfolio.jpg';
import abcVerifyImg from '../assets/abc-certificate-verification.jpg';

export default function ProjectCard({ project, onOpenCaseStudy, onOpenProject, onShowToast }) {
  const handleOpen = () => {
    if (onOpenCaseStudy) onOpenCaseStudy(project);
    else if (onOpenProject) onOpenProject(project);
  };

  const id = project.id || project.demoType || '';
  const normId = (id === '01' || id === 'pos') ? 'pos'
    : (id === '02' || id === 'studio') ? 'studio'
    : (id === '03' || id === 'honey') ? 'honey'
    : (id === '04' || id === 'abc') ? 'abc'
    : (id === '05' || id === 'sidx') ? 'sidx'
    : (id === '06' || id === 'soleva') ? 'soleva'
    : (id === '08' || id === 'aquapure') ? 'aquapure'
    : id;

  const renderCardThumbnail = () => {
    if (normId === 'pos') {
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#090909]">
          <img
            src={thathaPattiKadaiImg}
            alt="Thatha Patti Kadai POS"
            className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent pointer-events-none" />
        </div>
      );
    }
    if (normId === 'studio') {
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#090909]">
          <img
            src={v2StudioImage}
            alt="V2 Cinematic Studio"
            className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent pointer-events-none" />
        </div>
      );
    }
    if (normId === 'honey') {
      return (
        <div className="w-full h-full bg-[#090909] p-4 flex flex-col justify-between font-mono text-[11px] select-none">
          <div className="flex items-center justify-between text-mutedSilver border-b border-borderDark pb-2">
            <span className="text-crispWhite font-semibold">MADHURAM HONEY</span>
            <span className="text-silver">100% RAW &amp; NATURAL</span>
          </div>
          <div className="flex items-center justify-between my-2 p-2.5 rounded bg-surface border border-borderDark">
            <div>
              <div className="text-crispWhite font-semibold">750ml Glass Container</div>
              <div className="text-[10px] text-mutedSilver mt-0.5">₹650 × 3 Bottles • 5-Step Harvest</div>
            </div>
            <div className="text-right">
              <div className="text-crispWhite font-bold">₹1,950</div>
              <div className="text-[10px] text-crimson">WHATSAPP ORDER</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-borderDark">
            <span className="text-silver">FLOW: <strong className="text-crispWhite">4-STEP CHECKOUT</strong></span>
            <span className="px-2 py-0.5 rounded bg-crispWhite text-obsidian font-semibold text-[10px]">DEMO →</span>
          </div>
        </div>
      );
    }
    if (normId === 'sidx') {
      return (
        <div className="w-full h-full bg-[#090909] p-4 flex flex-col justify-between font-mono text-[11px] select-none">
          <div className="flex items-center justify-between text-mutedSilver border-b border-borderDark pb-2">
            <span className="text-crispWhite font-semibold">SITHARTH.VN // SIDX</span>
            <span className="text-crimson">350+ PROJECTS</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="p-2 rounded bg-surface border border-borderDark">
              <div className="text-[9px] text-mutedSilver">USA • ET (UTC-5)</div>
              <div className="text-xs font-bold text-crispWhite mt-0.5">05:35 AM</div>
            </div>
            <div className="p-2 rounded bg-surface border border-crimson/60">
              <div className="text-[9px] text-silver">UAE • GST (UTC+4)</div>
              <div className="text-xs font-bold text-crispWhite mt-0.5">02:35 PM</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-borderDark">
            <span className="text-silver">REELS • YOUTUBE • WEDDING</span>
            <span className="px-2 py-0.5 rounded bg-crimson text-crispWhite text-[10px]">4-STEP DEMO →</span>
          </div>
        </div>
      );
    }
    if (normId === 'soleva') {
      return (
        <div className="w-full h-full bg-[#090909] p-4 flex flex-col justify-between font-mono text-[11px] select-none">
          <div className="flex items-center justify-between text-mutedSilver border-b border-borderDark pb-2">
            <span className="text-crispWhite font-semibold">SOLEVA // FOOTWEAR D2C</span>
            <span className="text-crimson">LOGIN • WISHLIST • BAG</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="p-2 rounded bg-surface border border-borderDark">
              <div className="text-[9px] text-mutedSilver">SOLEVA ATELIER</div>
              <div className="text-xs font-bold text-crispWhite truncate mt-0.5">Monaco Penny Loafer</div>
              <div className="text-[10px] text-crimson mt-0.5">₹4,499 • UK 8</div>
            </div>
            <div className="p-2 rounded bg-surface border border-crimson/60">
              <div className="text-[9px] text-silver">ORDER #8793</div>
              <div className="text-xs font-bold text-crispWhite mt-0.5">CONFIRMED ✓</div>
              <div className="text-[10px] text-silver mt-0.5">4-STAGE TRACKER</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-borderDark">
            <span className="text-silver">PROMO: <strong className="text-crispWhite">SOLEVA10</strong></span>
            <span className="px-2 py-0.5 rounded bg-crimson text-crispWhite text-[10px]">5-STEP DEMO →</span>
          </div>
        </div>
      );
    }
    // 'abc'
    return (
      <div className="w-full h-full bg-[#090909] p-4 flex flex-col justify-between font-mono text-[11px] select-none">
        <div className="flex items-center justify-between text-mutedSilver border-b border-borderDark pb-2">
          <span className="text-crispWhite font-semibold">ABC CERT VERIFY</span>
          <span className="text-crimson">IPFS + OCR</span>
        </div>
        <div className="my-2 p-2.5 rounded bg-surface border border-borderDark space-y-1.5">
          <div className="flex justify-between text-[10px]">
            <span className="text-mutedSilver">SHA-256 HASH</span>
            <span className="text-crispWhite">0x9F84...E71B</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-mutedSilver">OPENCV TAMPER</span>
            <span className="text-silver">0.00% ANOMALY</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-borderDark">
          <span className="text-crispWhite font-semibold">● VERIFIED AUTHENTIC</span>
          <span className="px-2 py-0.5 rounded border border-borderDark text-silver text-[10px]">AUDIT ↗</span>
        </div>
      </div>
    );
  };

  const isClient = project.type === 'client' || project.isClient;
  const badgeLabel = project.badge || (isClient ? 'CLIENT WORK' : 'FINAL YEAR PROJECT');
  const indexLabel = project.index || project.number || '01';
  const techList = project.tech || project.tags || [];
  const summaryText = project.shortSummary || project.description || project.tagline;

  const hasImage = true;
  const heroImage = normId === 'pos' ? thathaPattiKadaiImg
    : normId === 'studio' ? v2StudioImage
    : normId === 'honey' ? madhuramHoneyImg
    : normId === 'soleva' ? solevaFootwearImg
    : normId === 'sidx' ? sidxPortfolioImg
    : normId === 'abc' ? abcVerifyImg
    : normId === 'aquapure' ? `${import.meta.env.BASE_URL}aquapure-cover.png`
    : null;

  return (
    <article
      onClick={handleOpen}
      className="project-card group bg-gradient-to-b from-[#121418] via-[#0E1013] to-[#0A0B0E] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer"
    >
      {/* Top Preview: Edge-to-edge color image with light hover zoom */}
      {hasImage ? (
        <div className="relative w-full h-44 sm:h-56 bg-[#090909] border-b border-borderDark overflow-hidden">
          <div className="w-full h-full overflow-hidden">
            <img
              src={heroImage}
              alt={project.title}
              className={`w-full h-full object-cover ${
                normId === 'aquapure' ? 'object-center' : 'object-top'
              } group-hover:scale-[1.04] transition-transform duration-500 ease-out`}
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/40 to-transparent pointer-events-none" />
        </div>
      ) : (
        <div className="p-4 sm:p-5 bg-[#0B0B0B] border-b border-borderDark">
          <div className="rounded-xl border border-borderDark overflow-hidden">
            <div className="px-3 py-2 bg-surfaceAlt border-b border-borderDark flex items-center justify-between">
              <span className="font-mono text-[10px] text-mutedSilver truncate max-w-[180px]">
                {project.url || project.displayUrl}
              </span>
              <span className="font-mono text-[9px] text-silver uppercase">PREVIEW</span>
            </div>
            <div className="h-44 sm:h-48 overflow-hidden card-thumb-scale">
              {renderCardThumbnail()}
            </div>
          </div>
        </div>
      )}

      {/* Card Content */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Top Badge Row: Right-aligned Live Status Capsule */}
          <div className="flex items-center justify-end font-mono text-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                isClient
                  ? 'bg-crimson/10 border border-crimson/40 text-crispWhite'
                  : 'bg-obsidian border border-borderDark text-silver'
              }`}
            >
              {isClient && (
                <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse shadow-[0_0_6px_#D41514]" />
              )}
              {badgeLabel}
            </span>
          </div>

          <h3 className="font-sans font-bold text-lg sm:text-xl text-crispWhite group-hover:text-crimson transition-colors leading-snug line-clamp-2 sm:min-h-[3.25rem] flex items-start">
            {project.title}
          </h3>

          <p className="font-sans text-xs sm:text-sm text-silver/80 leading-relaxed line-clamp-2 sm:min-h-[2.5rem]">
            {summaryText}
          </p>
        </div>

        {/* Footer: Tech Stack (Max 4 pills) & Tactile Interactive Trigger */}
        <div className="pt-3.5 border-t border-borderDark flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar">
            {techList.slice(0, 4).map((t, idx) => (
              <span
                key={idx}
                className="font-mono text-[8.5px] sm:text-[11px] text-silver/90 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-white/[0.03] border border-white/[0.07] group-hover:border-white/[0.14] whitespace-nowrap shrink-0 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          <span className="w-full sm:w-auto justify-center px-3 py-2.5 sm:py-1.5 rounded-lg bg-crimson/10 sm:bg-transparent border border-crimson/40 sm:border-transparent group-hover:bg-crimson group-hover:text-crispWhite group-hover:border-crimson text-crimson font-mono text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 group-hover:shadow-[0_0_14px_rgba(212,21,20,0.4)] shrink-0">
            <span>Explore Live UI</span>
            <span className="group-hover:translate-x-0.5 transition-transform font-bold">→</span>
          </span>
        </div>
      </div>
    </article>
  );
}
