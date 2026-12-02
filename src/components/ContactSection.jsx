import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  ExternalLink, 
  MessageSquare,
  ArrowRight,
  Send
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection({ lang }) {
  const isId = lang === 'id';
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.whatsapp);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="w-full max-w-[98%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-4 lg:px-6 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
            {isId ? 'SALURAN LANGSUNG' : 'GET IN TOUCH'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mt-1">
            {isId ? 'Mari Terhubung & Bahas Rekayasa Mutu' : "Let's Connect & Discuss Quality"}
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            {isId
              ? 'Terbuka untuk peluang kerja penuh waktu di bidang Software QA Engineer, SDET, dan inisiatif otomatisasi pengujian perangkat lunak.'
              : 'Open for high-impact Software QA, SDET, and test automation roles.'}
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-[#0F172A] bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-xs">
          Jakarta, ID • {isId ? 'Siap Kerja' : 'Open for Roles'}
        </div>
      </div>

      {/* Modern Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* WhatsApp Card */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="modern-card-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400/80 transition-all shadow-xs flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Phone size={20} />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">WhatsApp</h3>
            <p className="text-xs text-slate-500 mt-1 font-mono">{personalInfo.whatsapp}</p>
          </div>
          
          <div className="pt-6 flex items-center gap-2">
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-royal flex-1 py-2 px-3 text-xs font-bold"
            >
              <span>{isId ? 'Kirim WA' : 'Chat WA'}</span>
              <ExternalLink size={12} className="ml-1.5" />
            </a>
            <button
              onClick={handleCopyPhone}
              className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
              title={isId ? 'Salin nomor' : 'Copy number'}
            >
              {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
            </button>
          </div>
        </motion.div>

        {/* Email Card */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="modern-card-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400/80 transition-all shadow-xs flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#2563EB] border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Mail size={20} />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Email</h3>
            <p className="text-xs text-slate-500 mt-1 font-mono truncate">{personalInfo.email}</p>
          </div>
          
          <div className="pt-6 flex items-center gap-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-royal-outline flex-1 py-2 px-3 text-xs font-bold"
            >
              <span>{isId ? 'Kirim Email' : 'Email Me'}</span>
              <ArrowRight size={12} className="ml-1.5 text-[#2563EB]" />
            </a>
            <button
              onClick={handleCopyEmail}
              className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
              title={isId ? 'Salin email' : 'Copy email'}
            >
              {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
            </button>
          </div>
        </motion.div>

        {/* LinkedIn Card */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="modern-card-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400/80 transition-all shadow-xs flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#0A66C2] border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <LinkedinIcon size={20} />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">LinkedIn</h3>
            <p className="text-xs text-slate-500 mt-1 font-mono">in/aldyan-saputra</p>
          </div>
          
          <div className="pt-6">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-royal-outline w-full py-2 px-3 text-xs font-bold"
            >
              <span>{isId ? 'Koneksi LinkedIn' : 'Connect'}</span>
              <ExternalLink size={12} className="ml-1.5 text-[#2563EB]" />
            </a>
          </div>
        </motion.div>

        {/* GitHub Card */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="modern-card-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400/80 transition-all shadow-xs flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <GithubIcon size={20} />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">GitHub</h3>
            <p className="text-xs text-slate-500 mt-1 font-mono">github.com/aldyan</p>
          </div>
          
          <div className="pt-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="btn-royal-outline w-full py-2 px-3 text-xs font-bold"
            >
              <span>{isId ? 'Repositori GitHub' : 'Repositories'}</span>
              <ExternalLink size={12} className="ml-1.5 text-slate-600" />
            </a>
          </div>
        </motion.div>

      </div>

    </section>
  );
}
