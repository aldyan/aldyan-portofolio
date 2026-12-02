import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationSection from './components/CertificationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AtsCvModal from './components/AtsCvModal';

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('aldyan-lang');
    return saved === 'en' ? 'en' : 'id';
  });

  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleLangChange = (newLang) => {
    setLang(newLang);
    localStorage.setItem('aldyan-lang', newLang);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#2563EB] selection:text-white">
      {/* Top Header & Navigation */}
      <Navbar
        lang={lang}
        setLang={handleLangChange}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* Main Portfolio Sections */}
      <main className="pt-20">
        {/* Hero Section & About Card (Opsi 1 Layout: Slanted "I'M ALDYAN", Blueprint Grid, Real Cutout Photo) */}
        <Hero
          lang={lang}
          onOpenCvModal={() => setCvModalOpen(true)}
        />

        {/* Featured Enterprise Projects (Clean Real Case Studies - No Fake Mockups) */}
        <ProjectsSection
          lang={lang}
        />

        {/* Core Testing Capabilities & QA Toolkit */}
        <SkillsSection
          lang={lang}
        />
        
        {/* Career Trajectory at PT Wisesa Consulting Indonesia */}
        <ExperienceSection
          lang={lang}
        />
        
        {/* Official KOMDIGI RI Data Analytics Certification */}
        <CertificationSection
          lang={lang}
        />
        
        {/* Direct Communication Channels */}
        <ContactSection
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* ATS CV Generator / Download Modal (ID / EN) */}
      <AtsCvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        initialLang={lang}
      />
    </div>
  );
}
