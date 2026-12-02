import React from 'react';

export default function TickerMarquee() {
  const items = [
    "MANUAL TESTING (SIT & UAT)",
    "API VALIDATION (POSTMAN)",
    "PLAYWRIGHT E2E AUTOMATION",
    "SQL SERVER DATABASE AUDIT",
    "AI-AGENTIC TEST WORKFLOWS",
    "STORED PROCEDURE INTEGRITY",
    "RELIABLE RELEASES",
    "ZERO ESCAPED CRITICAL BUGS",
    "KATALON STUDIO & APPIUM",
    "UI/UX CONSISTENCY STANDARDS",
    "CURIOSITY IN EVERY TEST"
  ];

  return (
    <div className="w-full overflow-hidden select-none py-2 bg-[#EFECE4] border-b border-[#E5E0D5]">
      {/* Wrapper track with 2 identical copies for 100% seamless infinite loop */}
      <div 
        className="ticker-track flex w-max items-center"
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'continuousTicker 32s linear infinite'
        }}
      >
        {/* Copy 1 */}
        <div className="flex items-center gap-8 px-4 text-[11px] font-mono tracking-wider shrink-0 text-[#7A746B]">
          {items.map((item, idx) => (
            <span key={`t1-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-semibold transition-colors hover:text-[#141416]">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#B88E3E]/70"></span>
            </span>
          ))}
        </div>

        {/* Copy 2 (Exact Duplicate) */}
        <div className="flex items-center gap-8 px-4 text-[11px] font-mono tracking-wider shrink-0 text-[#7A746B]">
          {items.map((item, idx) => (
            <span key={`t2-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-semibold transition-colors hover:text-[#141416]">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#B88E3E]/70"></span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
