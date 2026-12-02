import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  CheckCircle, 
  ExternalLink, 
  ShieldCheck, 
  ZoomIn, 
  X,
  Sparkles,
  Calendar,
  Building2
} from 'lucide-react';
import { certificationData } from '../data/portfolioData';

export default function CertificationSection({ lang }) {
  const isId = lang === 'id';
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="certification" className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 py-10 space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
            {isId ? 'KREDENSIAL RESMI TERVERIFIKASI' : 'OFFICIAL CERTIFICATION'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-1">
            {isId ? 'Sertifikasi Pelatihan Resmi' : 'Official Training Certification'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {isId
              ? 'Sertifikasi Data Analytics resmi dari KOMDIGI RI yang memperkuat kemampuan analisis integritas database SQL Server dalam Quality Assurance.'
              : 'Official Data Analytics certification from KOMDIGI RI reinforcing database query auditing and data validation in Quality Assurance.'}
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-[#0F172A] bg-white border border-slate-200 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-xs">
          <ShieldCheck size={14} className="text-[#2563EB]" />
          <span>KOMDIGI • Digital Talent Scholarship</span>
        </div>
      </div>

      {/* Certificate Bento Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="modern-card bg-blueprint-grid rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Certificate Image Thumbnail with Lightbox */}
          <div 
            className="lg:col-span-5 relative group cursor-pointer" 
            onClick={() => setModalOpen(true)}
          >
            <div className="rounded-2xl overflow-hidden border-2 border-slate-200/90 shadow-md bg-white">
              <img
                src={certificationData.image}
                alt={certificationData.title[lang]}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-[#0F172A]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 text-xs font-bold font-mono rounded-2xl">
                <ZoomIn size={18} className="text-[#60A5FA]" />
                <span>{isId ? 'Klik untuk Memperbesar' : 'Click to Inspect Certificate'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mt-2.5 px-1">
              <span>No: {certificationData.certNumber.split('/')[0]}...</span>
              <span className="text-[#2563EB] flex items-center gap-1 font-bold">
                <ZoomIn size={12} /> {isId ? 'Lihat Dokumen' : 'Expand'}
              </span>
            </div>
          </div>

          {/* Metadata & Technical Relevance */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider">
                {certificationData.program}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                {certificationData.title[lang]}
              </h3>
              <p className="text-xs font-mono text-slate-500">
                {certificationData.issuedBy}
              </p>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-[10px] text-slate-400 uppercase">{isId ? 'Pelaksanaan' : 'Dates'}</div>
                <div className="font-bold text-[#0F172A] mt-0.5">{certificationData.trainingDates}</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-[10px] text-slate-400 uppercase">{isId ? 'Durasi' : 'Duration'}</div>
                <div className="font-bold text-[#0F172A] mt-0.5">{certificationData.duration}</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs col-span-2 sm:col-span-1">
                <div className="text-[10px] text-slate-400 uppercase">{isId ? 'Pengesahan' : 'Certified Date'}</div>
                <div className="font-bold text-[#0F172A] mt-0.5 truncate">{certificationData.certifiedDate}</div>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {certificationData.description[lang]}
            </p>

            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 font-bold">
                <CheckCircle size={14} />
                <span>KOMDIGI RI OFFICIAL CREDENTIAL</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setModalOpen(true)}
                className="btn-royal px-5 py-2.5 text-xs font-bold"
              >
                {isId ? 'Buka Sertifikat Penuh' : 'View Full Certificate'}
              </motion.button>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Certificate Lightbox */}
      {modalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setModalOpen(false)}
        >
          <div 
            className="relative max-w-4xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <h4 className="font-bold text-base text-[#0F172A]">
                  {certificationData.title[lang]}
                </h4>
                <p className="text-xs font-mono text-slate-500">
                  {certificationData.issuedBy} • No: {certificationData.certNumber}
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <img
                src={certificationData.image}
                alt="KOMDIGI Certificate"
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
