import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import HeroMatrixCanvas from '../components/HeroMatrixCanvas';
import SectionHeading from '../components/SectionHeading';
import EducationLedger from '../components/EducationLedger';
import SkillGroup from '../components/SkillGroup';
import ProjectCard from '../components/ProjectCard';
import TimelineItem from '../components/TimelineItem';
import ContactRow from '../components/ContactRow';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';

const morphRoles = [
  { prefix: "Building", highlight: "Scalable Web Applications" },
  { prefix: "Engineering", highlight: "Python & Django Backends" },
  { prefix: "Crafting", highlight: "Interactive React Interfaces" }
];

export default function HomeView({ onNavigateToProjects, onNavigateToAbout, onOpenCaseStudy, onShowToast }) {
  // Smooth role morphing state
  const [roleIndex, setRoleIndex] = useState(0);
  const [exitIndex, setExitIndex] = useState(-1);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => {
        setExitIndex(prev);
        setTimeout(() => {
          setExitIndex(-1);
        }, 700);
        return (prev + 1) % morphRoles.length;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const featuredIds = ['pos', 'studio', 'aquapure', 'abc'];
  const top4Projects = featuredIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-projects-section');
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative">
      {/* ========================================================== */}
      {/* 2. CENTERED BOX-FREE EDITORIAL HERO SECTION */}
      {/* ========================================================== */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 sm:py-24 overflow-hidden">
        {/* Full-bleed interactive 60fps Magnetic Dot-Matrix & Circuit Net Canvas */}
        <HeroMatrixCanvas />

        <div className="relative z-10 max-w-5xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
          <div className="w-full flex flex-col items-center space-y-6 sm:space-y-7">

            {/* Giant Centered Display Headline + Crisp Static Role Title + Morphing Line */}
            <div className="space-y-3 sm:space-y-4 w-full flex flex-col items-center">
              <h1 className="font-display font-bold text-[42px] sm:text-7xl lg:text-[92px] tracking-tight text-crispWhite leading-[0.96]">
                SUTHAN K<span className="text-crimson">.</span>
              </h1>

              {/* Clean Static Role Identity (Replaces 01 // tag) */}
              <div className="inline-flex items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-sm tracking-[0.18em] sm:tracking-[0.26em] text-crispWhite uppercase font-semibold pt-1">
                <span className="w-4 sm:w-7 h-[1px] bg-crimson shrink-0"></span>
                <span>FULL-STACK WEB DEVELOPER</span>
                <span className="w-4 sm:w-7 h-[1px] bg-crimson shrink-0"></span>
              </div>

              <div className="font-display font-semibold text-[21px] sm:text-4xl lg:text-[40px] tracking-tight text-silver leading-tight w-full flex justify-center pt-1">
                <span className="morph-wrapper" id="role-morph-box">
                  {morphRoles.map((role, idx) => {
                    let statusClass = '';
                    if (idx === roleIndex) statusClass = 'active';
                    else if (idx === exitIndex) statusClass = 'exit';
                    return (
                      <span key={idx} className={`morph-role ${statusClass}`}>
                        {role.prefix} <span className="text-crimson">{role.highlight}</span>
                      </span>
                    );
                  })}
                </span>
              </div>
            </div>

            {/* Centered Value Statement */}
            <p className="font-sans text-silver text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed font-normal">
              Specializing in Python, Django, Flask, and React—turning real-world business workflows into fast, production-ready web platforms.
            </p>

            {/* Centered Primary & Secondary CTA Buttons */}
            <div className="pt-2 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-5">
              <button
                onClick={scrollToFeatured}
                className="w-full sm:w-auto px-6 py-3.5 sm:px-7 sm:py-4 rounded-lg bg-crispWhite hover:bg-crimson text-obsidian hover:text-crispWhite font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-lg"
              >
                Explore Selected Work ↓
              </button>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast?.("Downloading Suthan_K_Resume.pdf...");
                  window.open(`${import.meta.env.BASE_URL}resume.pdf`, '_blank');
                }}
                className="w-full sm:w-auto px-6 py-3.5 sm:px-7 sm:py-4 rounded-lg border border-borderDark hover:border-crispWhite bg-obsidian/60 backdrop-blur-sm text-crispWhite font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer"
              >
                Download Resume ↗
              </button>
            </div>

            {/* Centered Clean Social Links Only (Zero Redundant Stack Text) */}
            <div className="pt-1 flex items-center justify-center gap-5 font-mono text-xs sm:text-sm text-silver">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-crispWhite transition-colors underline underline-offset-4 decoration-borderDark hover:decoration-crimson"
              >
                GitHub ↗
              </a>
              <span className="text-borderDark">•</span>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-crispWhite transition-colors underline underline-offset-4 decoration-borderDark hover:decoration-crimson"
              >
                LinkedIn ↗
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 01 // EDUCATION & SPECIALIZED TRAINING */}
      {/* ========================================================== */}
      <section className="py-14 sm:py-20 lg:py-28 relative bg-dot-matrix-fallback overflow-hidden">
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
      {/* 02 // TECHNICAL SKILLS */}
      {/* ========================================================== */}
      <section className="py-14 sm:py-20 lg:py-28 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Technical Skills<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2.5 max-w-xl mx-auto">
              Core engineering stack &amp; production-tested technologies across frontend, backend, databases, and developer tools.
            </p>
          </div>
        </Reveal>
        <SkillGroup />

        {/* Want to know more CTA Card */}
        <Reveal delay={50}>
          <div className="relative overflow-hidden mt-12 sm:mt-16 bg-[#0B0C0E] border border-crimson/35 border-l-[3px] border-l-crimson rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_0_28px_rgba(212,21,20,0.14)] hover:border-crimson/60 hover:shadow-[0_0_38px_rgba(212,21,20,0.24)] transition-all duration-300">
            {/* Subtle Side Crimson Glow */}
            <div className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 w-56 h-48 bg-crimson/15 blur-3xl rounded-full" />
            <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 w-48 h-40 bg-crimson/10 blur-3xl rounded-full" />

            <div className="relative z-10 max-w-2xl">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                Want to know more about my background, hackathons &amp; certifications?
              </h3>
              <p className="font-sans text-xs sm:text-sm text-silver/75 mt-2 leading-relaxed">
                Explore my full profile, Smart India Hackathon &apos;25 milestone, and verified credentials.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <button
                onClick={onNavigateToAbout}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-crimson hover:bg-[#b51211] active:scale-[0.99] text-white font-mono font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl border border-crimson/80 transition-all duration-300 shadow-[0_4px_24px_rgba(212,21,20,0.4)] hover:shadow-[0_6px_32px_rgba(212,21,20,0.6)] group"
              >
                <span>KNOW MORE ABOUT ME</span>
                <span className="text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-sm">↗</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========================================================== */}
      {/* 03 // FEATURED PROJECTS */}
      {/* ========================================================== */}
      <section id="featured-projects-section" className="py-12 sm:py-20 lg:py-28 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center mb-8 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Featured Projects<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
              Production web applications and client systems built end-to-end.
            </p>
          </div>
        </Reveal>

        {/* 2x2 Grid of Top 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {top4Projects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 2) * 45} className="h-full">
              <ProjectCard
                project={project}
                onOpenCaseStudy={onOpenCaseStudy}
                onShowToast={onShowToast}
              />
            </Reveal>
          ))}
        </div>

        {/* Bottom Archive CTA Bar */}
        <Reveal delay={45}>
          <div className="mt-8 sm:mt-12 text-center">
            <button
              onClick={onNavigateToProjects}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-surface hover:bg-crimson text-iceWhite hover:text-crispWhite font-mono font-bold text-xs sm:text-sm uppercase tracking-wider rounded-2xl border border-borderBright hover:border-crimson transition-all duration-300 group shadow-[0_6px_24px_rgba(0,0,0,0.5)] hover:shadow-[0_0_28px_rgba(212,21,20,0.45)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-crimson group-hover:bg-white transition-colors shrink-0" />
              <span>Explore All 08 Projects &amp; Active Builds</span>
              <ArrowRight className="w-4 h-4 text-crimson group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* ========================================================== */}
      {/* 04 // EXPERIENCE TIMELINE */}
      {/* ========================================================== */}
      <section id="experience-section" className="py-14 sm:py-20 lg:py-28 relative bg-dot-matrix-fallback overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <Reveal>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
                Experience<span className="text-crimson">.</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
                Internships and real-world client web engineering delivery.
              </p>
            </div>
          </Reveal>
          <Reveal delay={35}>
            <TimelineItem />
          </Reveal>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 05 // CONTACT SECTION */}
      {/* ========================================================== */}
      <section id="contact-section" className="py-14 sm:py-20 lg:py-28 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 border-t border-borderDark/60">
        {/* Centered Editorial Header */}
        <Reveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Get In Touch<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
              Let&apos;s connect together.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal delay={30} className="lg:col-span-5">
            <ContactRow onShowToast={onShowToast} />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-7">
            <ContactForm onShowToast={onShowToast} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
