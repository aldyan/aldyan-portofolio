import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ lang }) {
  const isId = lang === 'id';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="text-xs py-10 bg-white border-t border-slate-200 text-slate-500 mt-16">
      <div className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 space-y-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-100">
          
          {/* Brand */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white font-mono text-[10px] flex items-center justify-center font-bold">
                QA
              </span>
              <span className="font-extrabold text-slate-900 text-sm tracking-tight">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-slate-400 text-[11px] font-mono">
              {personalInfo.role[lang]} • {personalInfo.company}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
            <a href="#home" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Beranda' : 'Home'}
            </a>
            <a href="#about" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Tentang' : 'About'}
            </a>
            <a href="#projects" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Proyek' : 'Projects'}
            </a>
            <a href="#skills" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Keahlian' : 'Skills'}
            </a>
            <a href="#experience" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Pengalaman' : 'Experience'}
            </a>
            <a href="#certification" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Sertifikasi' : 'Certification'}
            </a>
            <a href="#contact" className="text-slate-600 hover:text-[#2563EB] transition-colors">
              {isId ? 'Kontak' : 'Contact'}
            </a>
          </div>

          {/* Top Button */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors flex items-center gap-1.5 font-mono text-xs font-semibold shadow-xs"
          >
            <span>{isId ? 'Ke Atas' : 'Top'}</span>
            <ArrowUp size={12} className="text-[#2563EB]" />
          </button>

        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All verified portfolio data intact.
          </div>

          <div className="flex items-center gap-2 text-emerald-600 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>PT Wisesa Consulting Indonesia • Jakarta</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
