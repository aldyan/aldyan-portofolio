import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Cpu, 
  Database, 
  FileCheck, 
  Layers
} from 'lucide-react';
import { corePillars } from '../data/portfolioData';

export default function SkillsSection({ lang }) {
  const isId = lang === 'id';

  const getPillarIcon = (idx) => {
    switch(idx) {
      case 0: return <Bot size={24} className="text-[#2563EB]" />;
      case 1: return <Cpu size={24} className="text-[#2563EB]" />;
      case 2: return <Database size={24} className="text-[#2563EB]" />;
      case 3: return <FileCheck size={24} className="text-[#2563EB]" />;
      default: return <Layers size={24} className="text-[#2563EB]" />;
    }
  };

  return (
    <section id="skills" className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 py-10 space-y-8">
      
      {/* Section Header */}
      <div className="pb-4 border-b border-slate-200">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
          {isId ? 'KEAHLIAN & METODOLOGI' : 'CORE COMPETENCIES & METHODOLOGIES'}
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-1">
          {isId ? 'Pilar Mutu & Pendekatan Pengujian' : 'Testing Frameworks & Methodologies'}
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">
          {isId
            ? 'Kombinasi pengujian manual presisi, audit database SQL Server relasional, otomasi lintas platform, dan alur kerja berbasis AI Agent.'
            : 'Combining precision manual validation, SQL Server database auditing, cross-platform automation, and AI-assisted QA workflows.'}
        </p>
      </div>

      {/* 4 Core Pillars Bento Grid (Full-Width Responsive Bento) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {corePillars.map((pillar, idx) => (
          <motion.div
            key={pillar.number}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="modern-card-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200 hover:border-blue-400/80 transition-all shadow-xs space-y-5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getPillarIcon(idx)}
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-mono font-bold text-slate-600">
                  {pillar.category[lang]}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                {pillar.title[lang]}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {pillar.desc[lang]}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-blue-50/50 border border-blue-100/60 text-[11px] font-mono text-[#2563EB] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
