import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function RecruiterQuickBar({ lang, onOpenCvModal }) {
  const isId = lang === 'id';

  return (
    <div className="w-full border-b border-[#E5E0D5] bg-[#FFFFFF]/90 backdrop-blur-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs font-mono">
          
          {/* Left: Quick HRD Signals */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#5C5850]">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
              </span>
              <span className="font-extrabold text-[#141416] tracking-tight uppercase">
                {isId ? 'REKRUTER FAST-TRACK' : 'RECRUITER FAST-TRACK'}
              </span>
            </div>

            <span className="text-[#D5CEC0] hidden sm:inline">•</span>

            <div className="flex items-center gap-1.5">
              <Briefcase size={12} className="text-[#B88E3E]" />
              <span>{isId ? 'Status:' : 'Status:'} <strong className="text-[#141416] font-semibold">{isId ? 'Siap Kerja Penuh Waktu' : 'Open for Full-time Roles'}</strong></span>
            </div>

            <span className="text-[#D5CEC0] hidden sm:inline">•</span>

            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-[#B88E3E]" />
              <span>Jakarta, ID <span className="text-[#7A746B]">({isId ? 'Onsite / Hybrid / Remote' : 'Onsite / Hybrid / Remote'})</span></span>
            </div>
          </div>

          {/* Right: Instant Recruiter CTAs */}
          <div className="flex items-center gap-2 self-start lg:self-auto pt-1 lg:pt-0">
            <button
              onClick={onOpenCvModal}
              className="px-3 py-1.5 rounded-lg bg-[#141416] hover:bg-[#2D2B28] text-[#FFFFFF] text-[11px] font-bold shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <FileText size={12} className="text-[#B88E3E]" />
              <span>{isId ? 'Dokumen CV ATS (ID/EN)' : 'ATS Resume (ID/EN)'}</span>
            </button>

            <a
              href={`${personalInfo.whatsappUrl}?text=${encodeURIComponent(isId ? 'Halo Aldyan, saya melihat portofolio QA Anda dan tertarik untuk mendiskusikan peluang kerja.' : 'Hello Aldyan, I reviewed your QA portfolio and would like to discuss a career opportunity.')}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#EFECE4] text-[#141416] border border-[#E5E0D5] text-[11px] font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageSquare size={12} className="text-[#10B981]" />
              <span>{isId ? 'Hubungi via WA' : 'Chat via WhatsApp'}</span>
              <ExternalLink size={10} className="text-[#7A746B]" />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
