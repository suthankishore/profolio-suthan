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

  const top4Projects = projectsData.slice(0, 4);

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
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-16 sm:py-24 overflow-hidden">
        {/* Full-bleed interactive 60fps Magnetic Dot-Matrix & Circuit Net Canvas */}
        <HeroMatrixCanvas />

        <div className="relative z-10 max-w-5xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
          <div className="w-full flex flex-col items-center space-y-6 sm:space-y-7">
            
            {/* Giant Centered Display Headline + Crisp Static Role Title + Morphing Line */}
            <div className="space-y-3 sm:space-y-4 w-full flex flex-col items-center">
              <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-[92px] tracking-tight text-crispWhite leading-[0.96]">
                SUTHAN K<span className="text-crimson">.</span>
              </h1>

              {/* Clean Static Role Identity (Replaces 01 // tag) */}
              <div className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.26em] text-crispWhite uppercase font-semibold pt-1">
                <span className="w-5 sm:w-7 h-[1px] bg-crimson"></span>
                <span>FULL-STACK WEB DEVELOPER</span>
                <span className="w-5 sm:w-7 h-[1px] bg-crimson"></span>
              </div>

              <div className="font-display font-semibold text-2xl sm:text-4xl lg:text-[40px] tracking-tight text-silver leading-tight w-full flex justify-center pt-1">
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
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <button
                onClick={scrollToFeatured}
                className="px-7 py-4 rounded-lg bg-crispWhite hover:bg-crimson text-obsidian hover:text-crispWhite font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-lg"
              >
                Explore Selected Work ↓
              </button>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast?.("Downloading Suthan_K_Resume.pdf...");
                  window.open('/resume.pdf', '_blank');
                }}
                className="px-7 py-4 rounded-lg border border-borderDark hover:border-crispWhite bg-obsidian/60 backdrop-blur-sm text-crispWhite font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer"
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
      <section className="py-20 lg:py-28 relative bg-dot-matrix-fallback overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Education<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
              Academic degree and specialized full-stack engineering training.
            </p>
          </div>
          <EducationLedger />
        </div>
      </section>

      {/* ========================================================== */}
      {/* 02 // TECHNICAL SKILLS */}
      {/* ========================================================== */}
      <section className="py-20 lg:py-28 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
            Technical Skills<span className="text-crimson">.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2.5 max-w-xl mx-auto">
            Core engineering stack & production-tested technologies across frontend, backend, databases, and applied AI.
          </p>
        </div>
        <SkillGroup />

        {/* Want to know more CTA Card */}
        <div className="mt-12 sm:mt-16 bg-[#0E0E0E] border border-borderDark/80 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-neutral-700 transition-colors shadow-2xl">
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug">
              Want to know more about my background, hackathons &amp; certifications?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 leading-relaxed">
              Explore my full profile, Smart India Hackathon &apos;25 milestone, and verified credentials.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={onNavigateToAbout}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-black font-mono font-bold text-xs uppercase px-6 py-3.5 rounded-xl hover:bg-neutral-200 transition-all shadow-[0_2px_12px_rgba(255,255,255,0.12)] group"
            >
              <span>KNOW MORE ABOUT ME</span>
              <span className="text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-sm">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 03 // FEATURED PROJECTS */}
      {/* ========================================================== */}
      <section id="featured-projects-section" className="py-20 lg:py-28 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
            Featured Projects<span className="text-crimson">.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
            Production web applications and client systems built end-to-end.
          </p>
        </div>

        {/* 2x2 Grid of Top 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {top4Projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              onShowToast={onShowToast}
            />
          ))}
        </div>

        {/* Bottom Archive CTA Bar */}
        <div className="mt-12 text-center">
          <button
            onClick={onNavigateToProjects}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-b from-[#EDEDED] to-[#CCCCCC] hover:from-white hover:to-[#E5E5E5] text-black font-mono font-bold text-xs sm:text-sm uppercase tracking-wider rounded-2xl transition-all group shadow-[0_4px_20px_rgba(255,255,255,0.12)] border border-white/50"
          >
            <span className="text-black font-bold">Explore All 08 Projects &amp; Active Builds</span>
            <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 04 // EXPERIENCE TIMELINE */}
      {/* ========================================================== */}
      <section id="experience-section" className="py-20 lg:py-28 relative bg-dot-matrix-fallback overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
              Experience<span className="text-crimson">.</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
              Internships and real-world client web engineering delivery.
            </p>
          </div>
          <TimelineItem />
        </div>
      </section>

      {/* ========================================================== */}
      {/* 05 // CONTACT SECTION */}
      {/* ========================================================== */}
      <section id="contact-section" className="py-20 lg:py-28 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 border-t border-borderDark/60">
        {/* Centered Editorial Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-iceWhite tracking-tight uppercase">
            Get In Touch<span className="text-crimson">.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-silver/70 mt-2 max-w-xl mx-auto">
            Let&apos;s connect together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <ContactRow onShowToast={onShowToast} />
          </div>
          <div className="lg:col-span-7">
            <ContactForm onShowToast={onShowToast} />
          </div>
        </div>
      </section>
    </div>
  );
}
