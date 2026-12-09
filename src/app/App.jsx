import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import ProjectModal from '../components/ProjectModal';
import HomeView from '../sections/HomeView';
import AboutView from '../sections/AboutView';
import ProjectsView from '../sections/ProjectsView';

export default function App() {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'about' | 'projects'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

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
  };

  const handleCloseCaseStudy = () => {
    setModalOpen(false);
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
        onShowToast={showToast}
      />

      {/* Main View Router */}
      <main className="flex-1">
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
      </main>

      {/* Minimal Footer */}
      <Footer
        onNavigateHome={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShowToast={showToast}
      />

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={handleCloseCaseStudy}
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
