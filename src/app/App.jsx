import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import ProjectModal from '../components/ProjectModal';
import HomeView from '../sections/HomeView';
import AboutView from '../sections/AboutView';
import ProjectsView from '../sections/ProjectsView';
import { playClickSfx } from '../utils/sound';

export default function App() {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'about' | 'projects'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Selective Nothing OS tactile mechanical click SFX listener
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target.closest('button, a, .project-card');
      if (!target) return;

      // 1. Keep Top Navbar completely silent
      if (target.closest('header') || target.closest('nav')) return;

      // 2. Keep explicitly silent elements (e.g., Footer brand button) silent
      if (target.dataset.sfxSilent === 'true') return;

      // 3. Keep Live UI Preview window completely silent
      if (target.closest('#modal-live-stage')) return;

      // 4. For anchor tags (<a>), play ONLY if marked as a CTA button
      if (target.tagName === 'A' && target.dataset.sfxButton !== 'true') return;

      // 5. Play tactile click sound on buttons, CTA buttons, and project cards
      playClickSfx(target.classList.contains('project-card') ? 'open' : 'tap');
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  const handleOpenCaseStudy = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseCaseStudy = () => {
    setModalOpen(false);
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToProjects = () => {
    setActiveView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToAbout = () => {
    setActiveView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-obsidian text-iceWhite flex flex-col font-sans selection:bg-crimson/30 selection:text-white">
      
      {/* Sticky Glassmorphic Navbar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onCloseModal={handleCloseCaseStudy}
        onShowToast={showToast}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {modalOpen && selectedProject ? (
          <div key={`case-${selectedProject.id}`} className="animate-view-enter">
            <ProjectModal
              project={selectedProject}
              isOpen={modalOpen}
              onClose={handleCloseCaseStudy}
              onSelectProject={handleSelectProject}
              onShowToast={showToast}
            />
          </div>
        ) : (
          <div key={activeView} className="animate-view-enter">
            {activeView === 'home' && (
              <HomeView
                onNavigateToProjects={handleNavigateToProjects}
                onNavigateToAbout={handleNavigateToAbout}
                onOpenCaseStudy={handleOpenCaseStudy}
                onShowToast={showToast}
              />
            )}

            {activeView === 'about' && (
              <AboutView
                onShowToast={showToast}
              />
            )}

            {activeView === 'projects' && (
              <ProjectsView
                onOpenCaseStudy={handleOpenCaseStudy}
                onShowToast={showToast}
              />
            )}
          </div>
        )}
      </main>

      {/* Minimal Footer */}
      <Footer
        onNavigateHome={() => {
          setModalOpen(false);
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShowToast={showToast}
      />

      {/* Bottom-Right Floating Toast Banner */}
      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
