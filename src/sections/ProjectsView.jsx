import React, { useState, useEffect, useRef } from 'react';
import { projectsData } from '../data/projects';
import Reveal from '../components/Reveal';
import v2StudioImage from '../assets/v2-cinematic-studio.jpg';
import thathaPattiKadaiImg from '../assets/thatha-patti-kadai-pos.jpg';
import madhuramHoneyImg from '../assets/madhuram-honey.jpg';
import solevaFootwearImg from '../assets/soleva-footwear.jpg';
import sidxPortfolioImg from '../assets/sidx-portfolio.jpg';
import abcVerifyImg from '../assets/abc-certificate-verification.jpg';

const projectHeroImages = {
  pos: thathaPattiKadaiImg,
  '01': thathaPattiKadaiImg,
  studio: v2StudioImage,
  '02': v2StudioImage,
  honey: madhuramHoneyImg,
  '03': madhuramHoneyImg,
  abc: abcVerifyImg,
  '04': abcVerifyImg,
  sidx: sidxPortfolioImg,
  '05': sidxPortfolioImg,
  soleva: solevaFootwearImg,
  '06': solevaFootwearImg,
  aquapure: `${import.meta.env.BASE_URL}aquapure-cover.png`,
  '08': `${import.meta.env.BASE_URL}aquapure-cover.png`,
};

function renderCardPreviewSnapshot(id) {
  if (id === 'pos') {
    return (
      <div className="relative w-full h-36 sm:h-40 rounded-lg overflow-hidden border border-borderDark bg-obsidian">
        <img
          src={thathaPattiKadaiImg}
          alt="Thatha Patti Kadai POS"
          className="w-full h-full object-cover object-top md:grayscale md:contrast-110 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }
  if (id === 'studio') {
    return (
      <div className="relative w-full h-36 sm:h-40 rounded-lg overflow-hidden border border-borderDark bg-obsidian">
        <img
          src={v2StudioImage}
          alt="V2 Cinematic Studio"
          className="w-full h-full object-cover object-top md:grayscale md:contrast-110 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }
  if (id === 'honey') {
    return (
      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">SKU</div>
          <div className="text-crispWhite font-bold mt-0.5">750ml Glass</div>
        </div>
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">PRICE</div>
          <div className="text-crimson font-bold mt-0.5">₹650 / Jar</div>
        </div>
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">CHECKOUT</div>
          <div className="text-emerald-400 font-bold mt-0.5">1-Tap WA</div>
        </div>
      </div>
    );
  }
  if (id === 'abc') {
    return (
      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">ON-CHAIN</div>
          <div className="text-emerald-400 font-bold mt-0.5">IPFS + QR</div>
        </div>
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">OCR ENGINE</div>
          <div className="text-crispWhite font-bold mt-0.5">EasyOCR</div>
        </div>
        <div className="p-2 rounded bg-[#161111] border border-crimson/60">
          <div className="text-mutedSilver text-[9px]">FORENSICS</div>
          <div className="text-crimson font-bold mt-0.5">HEATMAP</div>
        </div>
      </div>
    );
  }
  if (id === 'sidx') {
    return (
      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">PROJECTS</div>
          <div className="text-crimson font-bold mt-0.5">350+ Edits</div>
        </div>
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">TIMEZONES</div>
          <div className="text-crispWhite font-bold mt-0.5">USA • UAE</div>
        </div>
        <div className="p-2 rounded bg-obsidian border border-borderDark">
          <div className="text-mutedSilver text-[9px]">SHOWREEL</div>
          <div className="text-crispWhite font-bold mt-0.5">4K Lightbox</div>
        </div>
      </div>
    );
  }
  // soleva
  return (
    <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
      <div className="p-2 rounded bg-obsidian border border-borderDark">
        <div className="text-mutedSilver text-[9px]">CATALOG</div>
        <div className="text-crispWhite font-bold mt-0.5">UK 7–11</div>
      </div>
      <div className="p-2 rounded bg-obsidian border border-borderDark">
        <div className="text-mutedSilver text-[9px]">PROMO</div>
        <div className="text-crimson font-bold mt-0.5">SOLEVA10</div>
      </div>
      <div className="p-2 rounded bg-obsidian border border-borderDark">
        <div className="text-mutedSilver text-[9px]">DELIVERY</div>
        <div className="text-emerald-400 font-bold mt-0.5">4-Stage</div>
      </div>
    </div>
  );
}

export default function ProjectsView({ onOpenCaseStudy, onOpenProject, onShowToast }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [progressKalki, setProgressKalki] = useState(0);
  const [progressFieldora, setProgressFieldora] = useState(0);
  const activeBuildsRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const el = activeBuildsRef.current;
    if (!el) return;

    let rafId = null;

    const startAnimation = () => {
      const duration = 1800; // Smooth 1.8s fill & counter sync matching prototype
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // Ease-out cubic

        setProgressKalki(eased * 65);
        setProgressFieldora(eased * 60);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            startAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpen = (project) => {
    if (onOpenCaseStudy) onOpenCaseStudy(project);
    else if (onOpenProject) onOpenProject(project);
  };

  const clientProjectsCount = projectsData.filter((p) => p.type === 'client').length;
  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.type === 'client');

  return (
    <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-20 space-y-8 sm:space-y-16">
      {/* Header & 2-Tab Clean Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 md:gap-6 border-b border-borderDark md:pb-6">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-iceWhite uppercase">
            Featured Projects<span className="text-crimson">.</span>
          </h1>
        </div>

        {/* 2-Tab Filter Bar */}
        <div className="w-full md:w-auto grid grid-cols-2 md:flex md:items-center gap-3 md:gap-6 font-mono text-xs uppercase tracking-wider">
          <button
            id="filter-all"
            onClick={() => setActiveFilter('all')}
            className={`pb-2 border-b-2 text-center md:text-left transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'border-crimson text-crispWhite font-semibold'
                : 'border-transparent text-mutedSilver hover:text-crispWhite'
            }`}
          >
            ALL ({String(projectsData.length).padStart(2, '0')})
          </button>
          <button
            id="filter-client"
            onClick={() => setActiveFilter('client')}
            className={`pb-2 border-b-2 text-center md:text-left transition-all cursor-pointer ${
              activeFilter === 'client'
                ? 'border-crimson text-crispWhite font-semibold'
                : 'border-transparent text-mutedSilver hover:text-crispWhite'
            }`}
          >
            CLIENT PROJECTS ({String(clientProjectsCount).padStart(2, '0')})
          </button>
        </div>
      </div>

      {/* Primary 2-Column Project Cards Grid */}
      <div id="projects-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
        {filteredProjects.map((project, idx) => (
          <Reveal key={`${activeFilter}-${project.id}`} delay={(idx % 2) * 45} className="h-full">
            <article
              onClick={() => handleOpen(project)}
              className="project-card h-full group rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#121418] via-[#0E1013] to-[#0A0B0E] overflow-hidden flex flex-col justify-between cursor-pointer"
            >
            {/* Top Image Preview Frame */}
            {projectHeroImages[project.id] ? (
              <div className="relative w-full h-44 sm:h-56 bg-[#090909] border-b border-borderDark overflow-hidden">
                {/* Black & White Image with Smooth Color on Hover */}
                <div className="w-full h-full card-thumb-scale overflow-hidden">
                  <img
                    src={projectHeroImages[project.id]}
                    alt={project.title}
                    className={`w-full h-full object-cover ${
                      project.id === 'aquapure' ? 'object-center' : 'object-top'
                    } md:grayscale md:contrast-110 md:brightness-95 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500 ease-out`}
                  />
                </div>
                {/* Subtle dark gradient fade into card body */}
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/40 to-transparent pointer-events-none" />
              </div>
            ) : (
              <div className="p-3.5 sm:p-4 bg-[#0B0B0B] border-b border-borderDark space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-silver font-medium">
                    {project.url}
                  </span>
                  <span className="text-[9px] tracking-widest text-mutedSilver uppercase">LIVE UI</span>
                </div>
                <div className="card-thumb-scale">
                  {renderCardPreviewSnapshot(project.id)}
                </div>
              </div>
            )}

            {/* Card Details */}
            <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                {/* Top Badge Row: Right-aligned Live Status Capsule */}
                <div className="flex items-center justify-end font-mono text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                      project.type === 'client'
                        ? 'bg-crimson/10 border border-crimson/40 text-crispWhite'
                        : 'bg-obsidian border border-borderDark text-silver'
                    }`}
                  >
                    {project.type === 'client' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse shadow-[0_0_6px_#D41514]" />
                    )}
                    {project.badge}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-lg sm:text-xl text-crispWhite group-hover:text-crimson transition-colors leading-snug line-clamp-2 sm:min-h-[3.25rem] flex items-start">
                  {project.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-silver/80 leading-relaxed line-clamp-2 sm:min-h-[2.5rem]">
                  {project.shortSummary}
                </p>
              </div>

              <div className="pt-3.5 border-t border-borderDark flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
                <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar">
                  {project.tech.slice(0, 4).map((t, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[8.5px] sm:text-[11px] text-silver/90 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-white/[0.03] border border-white/[0.07] group-hover:border-white/[0.14] whitespace-nowrap shrink-0 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="w-full sm:w-auto justify-center px-3.5 py-2.5 sm:py-1.5 rounded-lg bg-crimson group-hover:bg-[#e01b1a] text-crispWhite border border-crimson font-mono text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 shadow-[0_2px_12px_rgba(212,21,20,0.28)] group-hover:shadow-[0_0_20px_rgba(212,21,20,0.55)] shrink-0">
                  <span>Explore Live UI</span>
                  <span className="group-hover:translate-x-1 group-hover:scale-110 transition-transform duration-300 font-bold">→</span>
                </span>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>

      {/* =================================================================== */}
      {/* STANDALONE ACTIVE BUILDS SECTION (07 KALKIEDU & 08 FIELDORA)        */}
      {/* =================================================================== */}
      <section id="active-builds-section" ref={activeBuildsRef} className="space-y-6 sm:space-y-8 pt-2 sm:pt-6">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 border-b border-borderDark pb-4 sm:pb-5">
            <div className="text-center sm:text-left">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-iceWhite uppercase">
                Active Builds<span className="text-crimson">.</span>
              </h2>
            </div>

            <div className="inline-flex items-center justify-center sm:justify-end gap-2 font-mono text-xs tracking-[0.18em] text-crimson uppercase font-semibold">
              <span className="w-2 h-2 rounded-full bg-crimson crimson-pulse"></span>
              <span>CURRENTLY IN DEVELOPMENT</span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* 07 // KalkiEdu */}
          <Reveal delay={30} className="h-full">
          <article className="h-full rounded-2xl border border-borderDark hover:border-crimson/70 bg-surface p-4 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-end font-mono text-xs">
                <span className="px-2.5 py-1 rounded-md bg-crimson/15 border border-crimson/40 text-crimson text-[10px] font-bold">
                  <span className="build-counter">{Math.round(progressKalki)}</span>% BUILT
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-sans font-bold text-xl text-crispWhite">
                  KalkiEdu — Tuition Centre ERP &amp; AI Platform
                </h3>
                <p className="font-sans text-sm text-mutedSilver leading-relaxed">
                  All-in-one tuition management platform uniting a public portal, Vector-DB RAG chatbot, 4-role ERP, and an AI Admin Agent.
                </p>
              </div>

              {/* Synchronized Glowing Animated Progress Bar (0% -> 65%) */}
              <div className="w-full h-2 rounded-full bg-obsidian border border-borderDark/80 p-[1px] overflow-visible">
                <div 
                  className="build-progress-fill h-full bg-crimson rounded-full" 
                  style={{ width: `${progressKalki.toFixed(2)}%` }}
                />
              </div>

              {/* Clean 3-Row Scannable Milestone List */}
              <div className="divide-y divide-borderDark/70 border-t border-b border-borderDark/70 text-xs sm:text-sm">
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-crispWhite pt-0.5">✓ DONE</span>
                  <span className="text-silver">Public Portal &amp; <strong className="text-crispWhite font-medium">RAG Chatbot</strong> (Vector DB + FastAPI <code className="text-crimson font-mono">/chat</code> + Gemini)</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-crimson pt-0.5">⚡ NOW</span>
                  <span className="text-silver"><strong className="text-crispWhite font-medium">4-Role ERP</strong> (Admin, Teachers, Students, Parents) for Attendance, Fees &amp; Marks</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-mutedSilver pt-0.5">→ NEXT</span>
                  <span className="text-mutedSilver">Voice &amp; Chat <strong className="text-silver font-medium">AI Admin Agent</strong> + automated fee &amp; attendance alerts</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5">
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">React</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">FastAPI</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">PostgreSQL</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">RAG / Vector DB</span>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] text-mutedSilver uppercase">RBAC ERP</span>
            </div>
          </article>
          </Reveal>

          {/* 08 // Fieldora */}
          <Reveal delay={60} className="h-full">
          <article className="h-full rounded-2xl border border-borderDark hover:border-crimson/70 bg-surface p-4 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-end font-mono text-xs">
                <span className="px-2.5 py-1 rounded-md bg-crimson/15 border border-crimson/40 text-crimson text-[10px] font-bold">
                  <span className="build-counter">{Math.round(progressFieldora)}</span>% BUILT
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-sans font-bold text-xl text-crispWhite">
                  Fieldora — Field Service Management Platform
                </h3>
                <p className="font-sans text-sm text-mutedSilver leading-relaxed">
                  End-to-end field dispatch platform connecting Customers, Admins, and Technicians from service booking (<code className="text-crimson font-mono">FS-1025</code>) to live tracking.
                </p>
              </div>

              {/* Synchronized Glowing Animated Progress Bar (0% -> 60%) */}
              <div className="w-full h-2 rounded-full bg-obsidian border border-borderDark/80 p-[1px] overflow-visible">
                <div 
                  className="build-progress-fill h-full bg-crimson rounded-full" 
                  style={{ width: `${progressFieldora.toFixed(2)}%` }}
                />
              </div>

              {/* Clean 3-Row Scannable Milestone List */}
              <div className="divide-y divide-borderDark/70 border-t border-b border-borderDark/70 text-xs sm:text-sm">
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-crispWhite pt-0.5">✓ DONE</span>
                  <span className="text-silver"><strong className="text-crispWhite font-medium">3-Portal Workflow</strong> (Customer, Admin, Technician) + 7-stage status timeline</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-crimson pt-0.5">⚡ NOW</span>
                  <span className="text-silver">Skill/area technician matching, <strong className="text-crispWhite font-medium">Chart.js</strong> analytics &amp; EmailJS alerts</span>
                </div>
                <div className="py-2.5 flex items-start gap-2.5 sm:gap-3">
                  <span className="shrink-0 w-14 sm:w-16 font-mono text-[10px] font-bold text-mutedSilver pt-0.5">→ NEXT</span>
                  <span className="text-mutedSilver"><strong className="text-silver font-medium">Live GPS Technician Map</strong>, route directions, ETA &amp; service reports</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5">
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">React</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">REST APIs</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">Chart.js</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-silver px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded bg-obsidian border border-borderDark whitespace-nowrap">Maps &amp; GPS</span>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] text-mutedSilver uppercase">3-PORTAL APP</span>
            </div>
          </article>
          </Reveal>

        </div>
      </section>
    </div>
  );
}
