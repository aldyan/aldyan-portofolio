import React from 'react';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Sparkles,
  Milestone
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSection({ lang }) {
  const isId = lang === 'id';

  return (
    <section id="experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
            {isId ? 'RIWAYAT PROFESIONAL' : 'CAREER PROGRESSION'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-1">
            {isId ? 'Pengalaman Kerja & Rekam Jejak' : 'Professional Work Experience'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {isId
              ? 'Lintasan karir di PT Wisesa Consulting Indonesia: dari IT Application Support (Internship), Junior QA, hingga QA Engineer & AI-Agentic Specialist.'
              : 'Hands-on journey at PT Wisesa Consulting Indonesia: from IT Support (Internship), Junior QA Engineer, to QA Engineer & AI-Agentic Specialist.'}
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-[#0F172A] bg-white border border-slate-200 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
          <span>PT Wisesa Consulting Indonesia</span>
        </div>
      </div>

      {/* Experience Timeline Cards */}
      <div className="space-y-6">
        {experienceData.map((job, idx) => {
          const isCurrent = idx === 0;
          return (
            <div
              key={idx}
              className={`rounded-3xl p-6 sm:p-8 space-y-5 border transition-all ${
                isCurrent
                  ? 'modern-card border-blue-300 shadow-md'
                  : 'modern-card-white border-slate-200 shadow-xs'
              }`}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                      {job.role[lang]}
                    </h3>
                    <span className={`px-3 py-0.5 rounded-full text-xs font-mono font-bold ${
                      isCurrent 
                        ? 'bg-[#2563EB] text-white' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {job.badge[lang]}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-[#0F172A]">
                      <Building2 size={13} className="text-[#2563EB]" /> {job.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-[#2563EB]" /> {job.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#2563EB] bg-white px-3 py-1.5 rounded-xl border border-slate-200 self-start md:self-auto shadow-xs">
                  <Calendar size={13} />
                  <span>{job.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed">
                {job.description[lang]}
              </p>

              {/* Key Contributions */}
              <div className="space-y-2.5 pt-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  {isId ? 'Tanggung Jawab & Pencapaian Utama:' : 'Key Responsibilities & Achievements:'}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {job.contributions[lang].map((bullet, bIdx) => (
                    <div
                      key={bIdx}
                      className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 flex items-start gap-2.5"
                    >
                      <CheckCircle2 size={15} className="text-[#2563EB] mt-0.5 shrink-0" />
                      <p className="text-xs text-slate-700 leading-relaxed font-normal">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
