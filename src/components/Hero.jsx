import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  MessageSquare,
  Building2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Check
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ lang, onOpenCvModal }) {
  const isId = lang === 'id';

  return (
    <section id="home" className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 space-y-8 pb-12">
      
      {/* ========================================================
          CARD 1: FULL-WIDTH MASTER HERO BANNER
          ======================================================== */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="modern-card bg-blueprint-grid rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden"
      >
        
        {/* Animated Marquee Watermark Typography in Background */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden pointer-events-none select-none z-0">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 32,
              ease: "linear"
            }}
            className="flex items-center whitespace-nowrap w-max"
          >
            {/* Ticker Segment A */}
            <div className="flex items-center gap-8 pr-8 text-7xl sm:text-9xl lg:text-[11rem] font-black italic tracking-tighter text-blue-900/[0.075] uppercase leading-none select-none">
              <span>QA SPECIALIST</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>DIGITAL QUALITY</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>AI-AGENTIC TESTING</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>AUTOMATION ENGINEER</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
            </div>

            {/* Ticker Segment B (Seamless Duplicate for 100% smooth loop) */}
            <div className="flex items-center gap-8 pr-8 text-7xl sm:text-9xl lg:text-[11rem] font-black italic tracking-tighter text-blue-900/[0.075] uppercase leading-none select-none">
              <span>QA SPECIALIST</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>DIGITAL QUALITY</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>AI-AGENTIC TESTING</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
              <span>AUTOMATION ENGINEER</span>
              <span className="text-4xl lg:text-6xl text-blue-500/25 not-italic font-mono">•</span>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Slanted Bold Headline, Bio & Primary CTA (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="space-y-2"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black italic tracking-tight text-[#0F172A] uppercase leading-[0.92]">
                I'M<br />
                ALDYAN
              </h1>
              <div className="text-lg sm:text-xl xl:text-2xl font-extrabold tracking-tight text-[#2563EB] uppercase">
                {isId ? 'QA Engineer & Spesialis AI-Agentic' : 'QA Engineer & AI-Agentic Specialist'}
              </div>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal"
            >
              {isId ? (
                <>
                  Software QA Engineer di <strong>PT Wisesa Consulting Indonesia</strong> yang memadukan pengujian manual terstruktur (SIT & UAT), validasi integritas database SQL Server, serta percepatan alur kerja pengujian berbasis AI Agent.
                </>
              ) : (
                <>
                  Software QA Engineer at <strong>PT Wisesa Consulting Indonesia</strong> combining structured manual testing (SIT & UAT), SQL Server database auditing, and AI-Agentic testing workflows.
                </>
              )}
            </motion.p>

            {/* CTAs with Hover Micro-Animations */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`${personalInfo.whatsappUrl}?text=${encodeURIComponent(isId ? 'Halo Aldyan, saya melihat portofolio Anda dan ingin berdiskusi peluang kerja QA.' : 'Hello Aldyan, I reviewed your portfolio and would like to discuss a QA opportunity.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-royal px-7 py-3.5 text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25"
              >
                <span>{isId ? 'Hubungi Langsung' : "Let's Talk"}</span>
                <ArrowRight size={15} className="ml-1.5" />
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenCvModal}
                className="btn-royal-outline px-6 py-3.5 text-xs sm:text-sm font-bold"
              >
                <FileText size={15} className="mr-1.5 text-[#2563EB]" />
                <span>{isId ? 'Unduh CV ATS' : 'View ATS CV'}</span>
              </motion.button>
            </motion.div>

          </div>

          {/* Center Column: Natural Cutout Standee (Zero Border Box, Ethan Miles Archetype) */}
          <div className="lg:col-span-4 flex justify-center items-end relative h-[380px] sm:h-[440px] lg:h-[480px]">
            {/* Ambient Radial Backlight Glow */}
            <div className="absolute w-72 h-72 sm:w-84 sm:h-84 rounded-full bg-blue-400/25 blur-3xl bottom-8 pointer-events-none"></div>

            {/* Seamless Natural Cutout Standing Directly on Card Floor */}
            <motion.div 
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full h-full flex justify-center items-end"
            >
              <img
                src="/assets/profile-clean-nobg.png"
                alt={personalInfo.name}
                className="max-h-[105%] lg:max-h-[110%] object-contain drop-shadow-[0_20px_35px_rgba(15,23,42,0.22)] select-none pointer-events-none translate-y-3 lg:translate-y-4"
              />

              {/* Floating Availability Badge */}
              <motion.div 
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute top-4 -right-2 sm:right-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-lg flex items-center gap-1.5 text-xs font-bold text-slate-800 backdrop-blur-xs z-20"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                <span>Open for Roles</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: "Follow Me", Professional Info & Title (3 Cols) */}
          <div className="lg:col-span-3 space-y-6 lg:text-right flex flex-col lg:items-end justify-between self-stretch py-2">
            
            {/* Follow Me Block */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                {isId ? 'Saluran Profesional' : 'Follow Me'}
              </span>
              <div className="flex items-center lg:justify-end gap-2">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-slate-700 hover:text-[#2563EB] border border-slate-200 flex items-center justify-center transition-all shadow-xs"
                  title="LinkedIn"
                >
                  <LinkedinIcon size={17} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-slate-700 hover:text-[#0F172A] border border-slate-200 flex items-center justify-center transition-all shadow-xs"
                  title="GitHub"
                >
                  <GithubIcon size={17} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white hover:bg-blue-50 text-slate-700 hover:text-[#10B981] border border-slate-200 flex items-center justify-center transition-all shadow-xs"
                  title="WhatsApp"
                >
                  <MessageSquare size={17} />
                </motion.a>
              </div>
            </div>

            {/* Location & Company Block */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs">
                <MapPin size={12} className="text-[#2563EB]" />
                <span>{personalInfo.location}</span>
              </div>
              <p className="text-xs text-slate-500 font-mono">
                PT Wisesa Consulting Indonesia
              </p>
            </div>

            {/* Large Prominent Role Label */}
            <div className="pt-2">
              <div className="text-2xl sm:text-3xl font-black text-[#0F172A] uppercase leading-tight tracking-tight">
                DIGITAL QA &<br />
                <span className="text-[#2563EB]">AUTOMATION</span>
              </div>
            </div>

          </div>

        </div>

      </motion.div>

      {/* ========================================================
          CARD 2: FULL-WIDTH CLEAN ABOUT ME CARD
          (Strictly Clean, Zero Redundant Photos, Exact User Philosophy)
          ======================================================== */}
      <motion.div 
        id="about" 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="modern-card-white rounded-3xl p-6 sm:p-10 lg:p-14 border border-slate-200/90 shadow-sm relative overflow-hidden"
      >
        <div className="max-w-5xl space-y-8">
          
          {/* Header & Tagline */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-xs font-mono font-bold tracking-wider uppercase text-[#2563EB]">
              <Sparkles size={13} className="text-[#2563EB]" />
              <span>{isId ? 'TENTANG SAYA • FILOSOFI PENGUJIAN' : 'ABOUT ME • TESTING PHILOSOPHY'}</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] leading-[1.1]">
              Quality First.{' '}
              <span className="text-[#2563EB]">Automation Driven.</span>{' '}
              <span>AI Assisted.</span>
            </h2>
          </div>

          {/* Primary Clean Narrative */}
          <div className="space-y-4">
            <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed font-medium">
              {isId ? (
                <>
                  Software QA Engineer dengan fokus pada <strong>software quality</strong>, <strong>test automation</strong>, dan <strong>penerapan Agentic AI</strong> dalam workflow pengujian. Berorientasi pada proses testing yang terstruktur, efisien, dan terukur.
                </>
              ) : (
                <>
                  Software QA Engineer focused on <strong>software quality</strong>, <strong>test automation</strong>, and the implementation of <strong>Agentic AI</strong> in testing workflows. Driven by structured, efficient, and measurable testing processes.
                </>
              )}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              {isId ? (
                <>
                  Berbasis di <strong>PT Wisesa Consulting Indonesia</strong> dengan pengalaman mengawal siklus pengujian dari pengujian fungsional manual (SIT & UAT), audit kueri database SQL Server untuk integritas audit trail relasional, hingga percepatan pengujian end-to-end multi-platform.
                </>
              ) : (
                <>
                  Based at <strong>PT Wisesa Consulting Indonesia</strong> with hands-on experience safeguarding software lifecycles through functional SIT & UAT, SQL Server database audits for relational audit-trail integrity, and multi-platform end-to-end test acceleration.
                </>
              )}
            </p>
          </div>

          {/* 3 Pillar Value Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-300 transition-all space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  {isId ? 'Pilar 01' : 'Pillar 01'}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">Quality First</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isId 
                  ? 'Pengujian SIT & UAT berbasis FSD ketat untuk menekan defect leakage ke tingkat minimum.' 
                  : 'Rigorous FSD-aligned SIT & UAT to minimize defect leakage in production releases.'}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/50 border border-blue-200/70 hover:border-blue-400 transition-all space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                  {isId ? 'Pilar 02' : 'Pillar 02'}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">Automation Driven</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isId 
                  ? 'Regresi otomatis menggunakan Playwright & Katalon Studio untuk efisiensi rilis berkelanjutan.' 
                  : 'Automated regression test suites via Playwright & Katalon Studio for continuous delivery.'}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-300 transition-all space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  {isId ? 'Pilar 03' : 'Pillar 03'}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">AI Assisted</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isId 
                  ? 'Akselerasi eksplorasi edge-case, test scenario matrix, dan living documentation dengan AI Agent.' 
                  : 'AI-Agentic edge-case exploration, dynamic test matrix synthesis, and living documentation.'}
              </p>
            </div>

          </div>

          {/* Action Navigation */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="btn-royal px-6 py-3 text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20"
            >
              <span>{isId ? 'Lihat Proyek Teruji' : 'Explore Tested Systems'}</span>
              <ArrowRight size={14} className="ml-1.5" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#experience"
              className="btn-royal-outline px-5 py-3 text-xs sm:text-sm font-semibold"
            >
              <span>{isId ? 'Riwayat Pengalaman' : 'Career Progression'}</span>
            </motion.a>
          </div>

        </div>
      </motion.div>

    </section>
  );
}
