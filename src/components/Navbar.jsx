import React from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Navbar({ activeView, setActiveView, onNavigate, mobileMenuOpen, setMobileMenuOpen, onCloseModal, onShowToast }) {
  const navLinks = [
    { id: 'home', label: 'Home', isView: true },
    { id: 'about', label: 'About', isView: true },
    { id: 'projects', label: 'Projects', isView: true },
    { id: 'experience', label: 'Experience', isView: false, sectionId: 'experience-section' },
    { id: 'contact', label: 'Contact', isView: false, sectionId: 'contact-section' },
  ];

  const handleLinkClick = (link) => {
    setMobileMenuOpen(false);
    onCloseModal?.();
    if (link.isView) {
      setActiveView(link.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (activeView !== 'home') {
        setActiveView('home');
        setTimeout(() => {
          const el = document.getElementById(link.sectionId);
          if (el) {
            const yOffset = -72;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 120);
      } else {
        setTimeout(() => {
          const el = document.getElementById(link.sectionId);
          if (el) {
            const yOffset = -72;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 60);
      }
    }
  };

  const handleResumeClick = (e) => {
    e.preventDefault();
    onShowToast?.("Resume downloaded / opened in new tab");
    window.open(`${import.meta.env.BASE_URL}resume.pdf`, '_blank');
  };

  return (
    <header className="sticky top-0 w-full h-16 bg-[#08090B]/90 backdrop-blur-md border-b border-borderSubtle z-40 transition-colors">
      <div className="max-w-[1320px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            setMobileMenuOpen(false);
            onCloseModal?.();
            setActiveView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="w-2 h-2 rounded-full bg-crimson animate-pulse-subtle shadow-[0_0_8px_rgba(212,21,20,0.8)]" />
          <span className="font-mono font-bold text-sm tracking-wider text-iceWhite group-hover:text-white transition-colors">
            {profileData.brandLogo}
          </span>
        </button>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {navLinks.map((link) => {
            const isActive = link.isView && activeView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link)}
                className={`relative font-mono text-xs uppercase tracking-wider transition-colors py-1 ${
                  isActive ? 'text-white font-semibold' : 'text-mutedSilver hover:text-brightSilver'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-crimson shadow-[0_0_6px_rgba(212,21,20,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#resume"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-iceWhite bg-surface border border-borderSubtle rounded-lg hover:border-brightSilver hover:text-white transition-all shadow-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-crimson" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 -mr-2 text-mutedSilver hover:text-white focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D0F12] border-b border-borderSubtle px-5 py-5 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-2xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = link.isView && activeView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link)}
                  className={`text-left font-mono text-sm uppercase tracking-wider min-h-[44px] py-2.5 flex items-center justify-between border-b border-borderDark ${
                    isActive ? 'text-white font-semibold' : 'text-silver'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-crimson" />}
                </button>
              );
            })}
          </div>
          <div className="pt-1">
            <a
              href="#resume"
              onClick={handleResumeClick}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 text-xs font-mono uppercase tracking-wider text-white bg-surfaceAlt border border-borderSubtle rounded-lg hover:border-brightSilver"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-crimson" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
