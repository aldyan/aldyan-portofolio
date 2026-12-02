import React, { useState, useEffect } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  ShieldCheck,
  FileText
} from 'lucide-react';
import { atsResumeData } from '../data/portfolioData';

export default function AtsCvModal({ isOpen, onClose, initialLang = 'id' }) {
  const [lang, setLang] = useState(initialLang);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialLang) {
      setLang(initialLang);
    }
  }, [initialLang, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const data = atsResumeData[lang] || atsResumeData.id;
  const isId = lang === 'id';

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    let plainText = `${data.name}\n${data.title}\n${data.contact}\n\n`;
    plainText += `${isId ? 'RINGKASAN PROFESIONAL' : 'PROFESSIONAL SUMMARY'}\n====================\n${data.summary}\n\n`;
    plainText += `${isId ? 'KOMPETENSI TEKNIS UTAMA' : 'CORE TECHNICAL COMPETENCIES'}\n===========================\n`;
    data.coreCompetencies.forEach(comp => {
      plainText += `• ${comp}\n`;
    });
    plainText += `\n${isId ? 'PENGALAMAN KERJA PROFESIONAL' : 'PROFESSIONAL WORK EXPERIENCE'}\n============================\n`;
    data.experience.forEach(exp => {
      plainText += `${exp.role} | ${exp.company} (${exp.period}) - ${exp.location}\n`;
      exp.bullets.forEach(bullet => {
        plainText += `  - ${bullet}\n`;
      });
      plainText += `\n`;
    });
    plainText += `${isId ? 'PROYEK & SISTEM UNGGULAN TERUJI' : 'KEY QUALITY ASSURANCE PROJECTS'}\n==============================\n`;
    data.keyProjects.forEach(proj => {
      plainText += `• ${proj.title}: ${proj.details}\n`;
    });
    plainText += `\n${isId ? 'PENDIDIKAN & SERTIFIKASI PROFESIONAL' : 'EDUCATION & CERTIFICATIONS'}\n==========================\n`;
    data.educationAndCertifications.forEach(cert => {
      plainText += `• ${cert}\n`;
    });

    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl flex flex-col overflow-hidden my-auto animate-in zoom-in-95 duration-200 bg-white border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar: Rigid Non-Wrapping Layout (Fixed Language Toggle Position) */}
        <div className="px-5 py-4 flex items-center justify-between gap-3 bg-slate-50 border-b border-slate-200 no-print">
          
          {/* Title Area (Truncates if tight, NEVER pushes toggle down) */}
          <div className="flex-1 min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shrink-0"></span>
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A] tracking-tight truncate">
                {isId ? 'Pratinjau Dokumen CV ATS (Dwi-Bahasa)' : 'ATS Resume Document Viewer (Dual Language)'}
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-mono truncate mt-0.5">
              {isId 
                ? 'Standar ATS 100% • Single-Column Parser Friendly' 
                : '100% ATS Compliant • Single-Column Parser Friendly'}
            </p>
          </div>

          {/* Controls: Permanently Pinned Right */}
          <div className="shrink-0 flex items-center gap-2.5">
            {/* Language Switcher */}
            <div className="flex items-center p-1 rounded-full text-xs font-mono bg-white border border-slate-200 shadow-xs">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-3 py-1 rounded-full transition-all font-bold flex items-center gap-1.5 ${
                  lang === 'id'
                    ? 'toggle-lang-active'
                    : 'toggle-lang-inactive'
                }`}
              >
                {lang === 'id' && <Check size={12} />}
                <span>ID</span>
              </button>
              
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full transition-all font-bold flex items-center gap-1.5 ${
                  lang === 'en'
                    ? 'toggle-lang-active'
                    : 'toggle-lang-inactive'
                }`}
              >
                {lang === 'en' && <Check size={12} />}
                <span>EN</span>
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              aria-label="Tutup modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="px-5 py-2.5 flex items-center justify-between gap-3 text-xs bg-white border-b border-slate-200 no-print">
          <div className="flex items-center gap-2 text-[#2563EB] font-bold font-mono text-[11px] truncate">
            <ShieldCheck size={15} className="shrink-0" />
            <span className="truncate">{isId ? 'Tervalidasi Parser: Workday • Lever • Greenhouse' : 'Parser Verified: Workday • Lever • Greenhouse'}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="btn-royal px-4 py-1.5 text-xs font-bold shadow-xs flex items-center gap-1.5"
            >
              <Printer size={13} />
              <span>{isId ? 'Simpan PDF / Cetak' : 'Save as PDF / Print'}</span>
            </button>

            <button
              onClick={handleCopyText}
              className="btn-royal-outline px-3.5 py-1.5 text-xs font-semibold"
            >
              {copied ? <Check size={13} className="text-emerald-600 mr-1" /> : <Copy size={13} className="mr-1" />}
              <span>{copied ? (isId ? 'Tersalin!' : 'Copied!') : (isId ? 'Salin Teks' : 'Copy Text')}</span>
            </button>
          </div>
        </div>

        {/* ATS Resume Printable Document Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 select-text">
          <div 
            id="ats-cv-printable"
            className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-slate-200 text-black font-sans leading-relaxed"
          >
            {/* Header */}
            <header className="border-b-2 border-black pb-4 mb-6 text-center">
              <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-black">
                {data.name}
              </h1>
              <p className="text-sm font-bold text-neutral-800 mt-1 uppercase tracking-wider">
                {data.title}
              </p>
              <p className="text-xs text-neutral-700 mt-1 font-mono">
                {data.contact}
              </p>
            </header>

            {/* Professional Summary */}
            <section className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-1 mb-2">
                {isId ? 'RINGKASAN PROFESIONAL' : 'PROFESSIONAL SUMMARY'}
              </h2>
              <p className="text-xs sm:text-[13px] text-neutral-800 text-justify leading-relaxed">
                {data.summary}
              </p>
            </section>

            {/* Core Competencies */}
            <section className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-1 mb-2">
                {isId ? 'KOMPETENSI TEKNIS UTAMA' : 'CORE TECHNICAL COMPETENCIES'}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-neutral-800">
                {data.coreCompetencies.map((comp, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="font-bold">•</span>
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Work Experience */}
            <section className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-1 mb-3">
                {isId ? 'PENGALAMAN KERJA PROFESIONAL' : 'PROFESSIONAL WORK EXPERIENCE'}
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-bold">
                      <span className="text-black">{exp.role}</span>
                      <span className="text-neutral-700 font-mono text-[11px]">{exp.period}</span>
                    </div>
                    <div className="text-xs font-semibold text-neutral-800 flex items-center justify-between">
                      <span>{exp.company}</span>
                      <span className="font-normal text-neutral-600 text-[11px]">{exp.location}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-neutral-800 space-y-1 pt-1 pl-1">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          <span className="-ml-1">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Tested Projects */}
            <section className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-1 mb-2">
                {isId ? 'PROYEK & SISTEM UNGGULAN TERUJI' : 'KEY QUALITY ASSURANCE PROJECTS'}
              </h2>
              <div className="space-y-2">
                {data.keyProjects.map((proj, idx) => (
                  <div key={idx} className="text-xs text-neutral-800">
                    <span className="font-bold text-black">• {proj.title}: </span>
                    <span>{proj.details}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Certifications */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-1 mb-2">
                {isId ? 'PENDIDIKAN & SERTIFIKASI PROFESIONAL' : 'EDUCATION & CERTIFICATIONS'}
              </h2>
              <ul className="list-disc list-inside text-xs text-neutral-800 space-y-1 pl-1">
                {data.educationAndCertifications.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="-ml-1">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 no-print">
          <span className="font-mono text-[11px]">
            {isId ? 'Tekan Simpan PDF untuk menyimpan dokumen resume bersih.' : 'Click Save PDF to export clean official ATS document.'}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition-colors"
          >
            {isId ? 'Tutup' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
}
