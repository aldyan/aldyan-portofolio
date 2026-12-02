import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function SplashLoader() {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Check if splash already played in this session to prevent spamming
    const hasLoaded = sessionStorage.getItem('aldyan_splash_loaded');
    if (hasLoaded) {
      setIsRemoved(true);
      return;
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          sessionStorage.setItem('aldyan_splash_loaded', 'true');
          setTimeout(() => setIsFinished(true), 150);
          return 100;
        }
        const step = Math.floor(Math.random() * 20) + 14;
        return Math.min(prev + step, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  if (isRemoved) return null;

  return (
    <AnimatePresence onExitComplete={() => setIsRemoved(true)}>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 select-none bg-[#F7F4EE]"
        >
          <div className="relative z-10 w-full max-w-xs flex flex-col items-center space-y-4 text-center">
            
            {/* Emblem Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#FFFFFF] border border-[#E5E0D5] shadow-sm"
            >
              <ShieldCheck size={28} className="text-[#B88E3E]" />
            </motion.div>

            {/* Title & Telemetry Status */}
            <div className="space-y-0.5">
              <h2 className="text-base font-bold tracking-tight font-mono text-[#141416]">
                ALDYAN SAPUTRA
              </h2>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#7A746B] flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B88E3E]"></span>
                <span>QA Telemetry Gate</span>
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full space-y-1.5 pt-1">
              <div className="w-full h-1.5 rounded-full overflow-hidden bg-[#EFECE4] border border-[#E5E0D5]">
                <div
                  className="h-full rounded-full transition-all duration-100 ease-out bg-[#B88E3E]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#7A746B]">
                <span>{progress < 100 ? 'VERIFYING SYSTEM GATES...' : 'ALL GATES: PASS'}</span>
                <span className="font-bold text-[#141416]">{progress}%</span>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
