import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Check, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ lang, setLang, onOpenCvModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isId = lang === 'id';

  const navLinks = [
    { name: isId ? 'Beranda' : 'Home', href: '#home' },
    { name: isId ? 'Tentang' : 'About Me', href: '#about' },
    { name: isId ? 'Proyek' : 'Projects', href: '#projects' },
    { name: isId ? 'Keahlian' : 'Skills', href: '#skills' },
    { name: isId ? 'Pengalaman' : 'Experience', href: '#experience' },
    { name: isId ? 'Kontak' : 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Mark (Ethan Miles style) */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs shadow-md shadow-blue-500/20">
              QA
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                Aldyan Saputra
              </span>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#64748B] -mt-0.5">
                QA & AI-Agentic Specialist
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-white/80 border border-slate-200/80 shadow-xs backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#2563EB] rounded-full transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Utilities: Language Switcher + Royal Blue CTA */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Segmented Language Switcher */}
            <div className="flex items-center p-1 rounded-full bg-white border border-slate-200 text-xs font-mono shadow-xs">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-3 py-1 rounded-full transition-all text-xs ${
                  lang === 'id'
                    ? 'toggle-lang-active'
                    : 'toggle-lang-inactive'
                }`}
                title="Bahasa Indonesia"
              >
                <span>ID</span>
              </button>
              
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full transition-all text-xs ${
                  lang === 'en'
                    ? 'toggle-lang-active'
                    : 'toggle-lang-inactive'
                }`}
                title="English"
              >
                <span>EN</span>
              </button>
            </div>

            {/* Primary Action Button (Royal Blue Pill from reference image) */}
            <button
              onClick={onOpenCvModal}
              className="btn-royal px-5 py-2 text-xs font-bold"
            >
              <span>{isId ? 'Unduh CV ATS' : 'Get in Touch'}</span>
              <ArrowRight size={13} className="ml-1.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#2563EB]"
            >
              {lang.toUpperCase()}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-3 pb-6 space-y-3 bg-white border-b border-slate-200 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-blue-50/50 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="btn-royal w-full py-2.5 text-xs font-bold"
            >
              <span>{isId ? 'Buka Dokumen CV ATS (ID/EN)' : 'Download ATS CV (ID/EN)'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
