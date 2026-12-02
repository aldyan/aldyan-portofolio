import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FolderGit2, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  Check,
  Smartphone,
  Globe,
  Database,
  ArrowRight,
  Layers
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSection({ lang }) {
  const isId = lang === 'id';
  const scrollRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const percent = Math.min(100, Math.max(0, (scrollLeft / maxScroll) * 100));
    setScrollProgress(percent);
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section id="projects" className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 py-8 space-y-6">
      
      {/* Section Header with Animated Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
            {isId ? 'PORTFOLIO & SISTEM TERUJI' : 'ENTERPRISE SYSTEMS IN PRODUCTION'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-1">
            {isId ? 'Studi Kasus Rekayasa Mutu Nyata' : 'Enterprise Systems Tested in Production'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {isId
              ? 'Sistem skala enterprise yang dikawal melalui pengujian manual (SIT & UAT), audit kueri SQL Server, dan otomasi regresi di PT Wisesa Consulting Indonesia.'
              : 'Mission-critical enterprise platforms safeguarded through manual testing (SIT & UAT), SQL Server audits, and regression automation.'}
          </p>
        </div>

        {/* Carousel Scroll Navigation Controls */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="hidden sm:flex items-center text-xs font-mono font-semibold text-slate-400 mr-2">
            <span>{Math.round(scrollProgress)}%</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              canScrollLeft
                ? 'bg-white hover:bg-blue-50 text-slate-800 border-slate-300 shadow-sm'
                : 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
            }`}
            aria-label="Previous Project"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              canScrollRight
                ? 'bg-white hover:bg-blue-50 text-slate-800 border-slate-300 shadow-sm'
                : 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
            }`}
            aria-label="Next Project"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>

      {/* Horizontal Animated Scroll Track */}
      <div 
        ref={scrollRef}
        className="overflow-x-auto flex gap-6 pb-6 pt-2 snap-x snap-mandatory no-scrollbar select-none"
      >
        {projectsData.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="min-w-[320px] sm:min-w-[420px] lg:min-w-[480px] max-w-[520px] snap-start modern-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all space-y-6"
          >
            {/* Card Top: Badges & Platform */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-blue-100/70 text-[#2563EB] font-bold border border-blue-200/70">
                  {project.platform}
                </span>
                <span className="text-slate-500 font-semibold">{project.period}</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                  {project.title}
                </h3>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  {project.role}
                </div>
              </div>

              {/* Scope Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {project.scope[lang]}
              </p>
            </div>

            {/* Factual Testing Contributions */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200/80">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                {isId ? 'Kontribusi & Eksekusi Nyata:' : 'Verified Testing Focus:'}
              </div>
              
              <ul className="space-y-2">
                {project.contributions[lang].map((item, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                    <CheckCircle2 size={15} className="text-[#2563EB] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Footer: Tools & Verified Seal */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-700 font-medium shadow-2xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <Check size={12} className="stroke-[3]" />
                <span>PRODUCTION RELEASE</span>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Animated Scroll Progress Bar Beneath the Track */}
      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-[#2563EB] rounded-full transition-all duration-150"
          style={{ width: `${Math.max(12, scrollProgress)}%` }}
        />
      </div>

    </section>
  );
}
