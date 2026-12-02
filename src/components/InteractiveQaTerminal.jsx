import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Cpu, 
  Database, 
  Bot, 
  ShieldCheck, 
  Copy, 
  Check, 
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';

export default function InteractiveQaTerminal({ lang }) {
  const isId = lang === 'id';
  const [activeScenario, setActiveScenario] = useState('playwright');
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [executionTime, setExecutionTime] = useState(0);
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef(null);

  const scenarios = {
    playwright: {
      id: 'playwright',
      icon: Cpu,
      title: isId ? 'Playwright E2E: Uji Ketahanan CBT SMKN 1' : 'Playwright E2E: CBT Exam Resilience Test',
      subtitle: isId ? 'Simulasi putus jaringan & autosave jawaban siswa' : 'Simulating network drop & student autosave recovery',
      command: 'npx playwright test tests/e2e/cbt-autosave.spec.ts --project=chromium',
      badge: 'Test Automation',
      steps: [
        { time: '00:00.015', tag: 'SETUP', text: isId ? 'Menginisialisasi konteks browser (Chromium headless v128)...' : 'Initializing browser context (Chromium headless v128)...', status: 'info' },
        { time: '00:00.048', tag: 'AUTH', text: isId ? 'Menginjeksi token sesi siswa: student_id=SMKN1_77492' : 'Injecting student session token: student_id=SMKN1_77492', status: 'info' },
        { time: '00:00.092', tag: 'NAV', text: isId ? 'Memuat antarmuka ujian /exam/session/cbt-2026-math' : 'Loaded exam interface /exam/session/cbt-2026-math', status: 'info' },
        { time: '00:00.125', tag: 'ACTION', text: isId ? 'Soal #12: Opsi jawaban B dipilih (Autosave dipicu)' : 'Question #12: Selected option B (Autosave triggered)', status: 'info' },
        { time: '00:00.160', tag: 'CHAOS', text: isId ? 'Simulasi putus jaringan mendadak (offline mode 3500ms)...' : 'Simulating abrupt network drop (offline mode 3500ms)...', status: 'warn' },
        { time: '00:00.195', tag: 'LOCAL', text: isId ? 'Cache tersimpan di LocalStorage: { q12: "B", synced: false }' : 'Cached in LocalStorage: { q12: "B", synced: false }', status: 'info' },
        { time: '00:00.230', tag: 'RECONN', text: isId ? 'Jaringan pulih -> Mengirim antrean offline ke /api/v1/exam/autosave' : 'Network restored -> Flushing offline queue to /api/v1/exam/autosave', status: 'info' },
        { time: '00:00.265', tag: 'ASSERT', text: isId ? 'Respon server 200 OK: payload terkonfirmasi, ZERO LOSS data jawaban' : 'Server response 200 OK: payload acknowledged, ZERO LOSS verified', status: 'success' },
        { time: '00:00.290', tag: 'PASSED', text: isId ? 'Hasil: 1 skenario lolos (290ms) - 0 kegagalan, 0 flaky' : 'Verdict: 1 test passed (290ms) - 0 failures, 0 flaky', status: 'success' }
      ]
    },
    database: {
      id: 'database',
      icon: Database,
      title: isId ? 'Audit SQL Server: Integritas Stored Procedure DCT' : 'SQL Server Audit: DCT Stored Procedure Integrity',
      subtitle: isId ? 'Verifikasi audit trail ModifiedBy & validasi konsistensi tabel' : 'Verifying audit trail ModifiedBy & inter-table consistency',
      command: 'EXEC dbo.sp_AuditOperationalTransaction @TransactionID = "TRX-2026-98124"',
      badge: 'Database Audit',
      steps: [
        { time: '00:00.010', tag: 'CONNECT', text: isId ? 'Terhubung ke SQL Server (Database: DCT_ENTERPRISE_PROD)' : 'Connected to SQL Server (Catalog: DCT_ENTERPRISE_PROD)', status: 'info' },
        { time: '00:00.038', tag: 'QUERY', text: isId ? 'Mengeksekusi kueri audit pada tabel: tbl_approval_history' : 'Executing audit query on table: tbl_approval_history', status: 'info' },
        { time: '00:00.072', tag: 'COLUMNS', text: isId ? 'Memeriksa kelengkapan kolom audit: ModifiedBy, ModifiedAt, TimeSubmitted' : 'Checking mandatory audit columns: ModifiedBy, ModifiedAt, TimeSubmitted', status: 'info' },
        { time: '00:00.110', tag: 'TIMESTAMP', text: isId ? 'Mencocokkan timestamp frontend vs UTC server (delta: +8ms, aman)' : 'Matching frontend timestamp vs server UTC (delta: +8ms, within SLA)', status: 'info' },
        { time: '00:00.145', tag: 'RBAC', text: isId ? 'Audit alur approval bertingkat: L1 (Supervisor) -> L2 (Manager) -> L3 (Director)' : 'RBAC multi-level approval check: L1 (Supervisor) -> L2 (Manager) -> L3 (Director)', status: 'info' },
        { time: '00:00.180', tag: 'STATUS', text: isId ? 'State Transaksi: COMMITTED (Rowcount: 1, ErrorCode: 0)' : 'Transaction State: COMMITTED (Rowcount: 1, ErrorCode: 0)', status: 'success' },
        { time: '00:00.215', tag: 'VERDICT', text: isId ? 'Audit Berhasil: Integritas relasional & audit trail 100% terverifikasi' : 'Audit Complete: Relational integrity & audit trail 100% verified', status: 'success' }
      ]
    },
    aiAgentic: {
      id: 'aiAgentic',
      icon: Bot,
      title: isId ? 'AI-Agentic: Sintesis RCA Bug & Blueprint FSD' : 'AI-Agentic: Bug RCA Synthesis & FSD Blueprint',
      subtitle: isId ? 'Ekstraksi log JamDev otomatis menjadi laporan bug terstruktur' : 'Extracting JamDev telemetry into structured bug reports',
      command: 'python -m agentic_qa.synthesize --trace=jamdev_psikotest_042.json',
      badge: 'AI-Agentic QA',
      steps: [
        { time: '00:00.012', tag: 'AGENT', text: isId ? 'AI Agent membaca telemetri visual JamDev: DOM bounds, stack trace, network logs' : 'AI Agent reading JamDev visual telemetry: DOM bounds, stack trace, network logs', status: 'info' },
        { time: '00:00.045', tag: 'PARSER', text: isId ? 'Mendeteksi anomali: Ketidaksesuaian pembulatan desimal skor psikotes kandidat' : 'Detected anomaly: Decimal rounding discrepancy in candidate psychometric scoring', status: 'warn' },
        { time: '00:00.082', tag: 'RCA', text: isId ? 'Akar Masalah: Timer API bypass memicu race condition pada sinkronisasi skor' : 'Root Cause: API timer bypass triggered race condition during score calculation', status: 'info' },
        { time: '00:00.120', tag: 'SYNTHESIS', text: isId ? 'AI Agent menyusun laporan bug terstruktur dengan langkah reproduksi presisi' : 'AI Agent generating structured bug report with exact reproduction steps', status: 'info' },
        { time: '00:00.165', tag: 'BLUEPRINT', text: isId ? 'Memperbarui dokumen blueprint sistem (FSD): Bab 4.2 "Validasi Batas Waktu API"' : 'Updating system blueprint (FSD): Section 4.2 "API Timer Enforcement Gate"', status: 'info' },
        { time: '00:00.205', tag: 'SYNC', text: isId ? 'Sinkronisasi panduan manual guide dinamis untuk operator ujian' : 'Synchronizing dynamic living user guide for test administrators', status: 'success' },
        { time: '00:00.240', tag: 'VERDICT', text: isId ? 'Tiket Bug #WSS-QA-42 dibuat otomatis (Prioritas: High, Status: Verified)' : 'Bug Ticket #WSS-QA-42 auto-generated (Priority: High, Status: Verified)', status: 'success' }
      ]
    }
  };

  const currentScenarioData = scenarios[activeScenario];

  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setCurrentStep(0);
    const startTime = Date.now();

    const steps = currentScenarioData.steps;
    steps.forEach((step, index) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        setCurrentStep(index + 1);
        setExecutionTime(Date.now() - startTime);

        if (index === steps.length - 1) {
          setIsRunning(false);
        }
      }, (index + 1) * 320);
    });
  };

  useEffect(() => {
    runSimulation();
  }, [activeScenario]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollTop = terminalEndRef.current.scrollHeight;
    }
  }, [logs]);

  const copyLogText = () => {
    const raw = logs.map(l => `[${l.time}] [${l.tag}] ${l.text}`).join('\n');
    navigator.clipboard.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="qa-terminal" className="py-16 md:py-20 border-b border-[#E5E0D5] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header (Swiss Editorial Chapter Index) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-4">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-[#B88E3E] font-bold uppercase tracking-wider flex items-center gap-2">
              <Terminal size={14} className="text-[#B88E3E]" />
              <span>02 / {isId ? 'KONSOL TELEMETRI & RUNNER PENGUJIAN' : 'INTERACTIVE QA TELEMETRY RUNNER'}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141416] mt-1">
              {isId ? 'Simulasi Eksekusi Pengujian Nyata' : 'Live Test Telemetry & Gate Verification'}
            </h2>
            <p className="mt-1 text-sm text-[#5C5850]">
              {isId
                ? 'Jalankan skenario otomasi Playwright, audit integritas database SQL Server, atau sintesis root-cause analysis berbasis AI Agent.'
                : 'Execute live test simulations: Playwright E2E autosave resilience, SQL Server stored procedure auditing, and AI-Agentic bug triage.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
            <span className="text-[#141416] font-bold">READY TO EXECUTE</span>
          </div>
        </div>

        {/* Swiss Architectural Console Card */}
        <div className="rounded-2xl border border-[#E5E0D5] overflow-hidden bg-[#FFFFFF] shadow-sm">
          
          {/* Top Bar: Scenario Selector Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#E5E0D5] bg-[#EFECE4] p-2 gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {Object.values(scenarios).map((item) => {
                const IconComponent = item.icon;
                const isSelected = item.id === activeScenario;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveScenario(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'bg-[#FFFFFF] text-[#141416] font-bold shadow-xs border border-[#E5E0D5]'
                        : 'text-[#5C5850] hover:text-[#141416] hover:bg-[#E8E4DA]'
                    }`}
                  >
                    <IconComponent size={14} className={isSelected ? 'text-[#B88E3E]' : 'text-[#8C867D]'} />
                    <span>{item.badge}</span>
                  </button>
                );
              })}
            </div>

            {/* Run / Rerun Trigger */}
            <div className="flex items-center gap-2 self-end md:self-auto px-2">
              <button
                onClick={runSimulation}
                disabled={isRunning}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isRunning
                    ? 'bg-[#E5E0D5] text-[#8C867D] cursor-not-allowed'
                    : 'bg-[#141416] hover:bg-[#2D2B28] text-[#FFFFFF] shadow-xs'
                }`}
              >
                <RotateCcw size={12} className={isRunning ? 'animate-spin' : ''} />
                <span>{isRunning ? (isId ? 'Menjalankan...' : 'Running...') : (isId ? 'Jalankan Ulang' : 'Rerun Gate')}</span>
              </button>

              <button
                onClick={copyLogText}
                className="p-1.5 rounded-lg border border-[#E5E0D5] bg-[#FFFFFF] hover:bg-[#F7F4EE] text-[#5C5850] hover:text-[#141416] transition-colors"
                title={isId ? 'Salin Log' : 'Copy Logs'}
              >
                {copied ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Subheader: Active Scenario Details */}
          <div className="p-3 sm:p-4 bg-[#FAF8F5] border-b border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#141416] flex items-center gap-2">
                <span>{currentScenarioData.title}</span>
              </div>
              <div className="text-[11px] text-[#5C5850] font-mono mt-0.5">
                {currentScenarioData.subtitle}
              </div>
            </div>

            <div className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#EFECE4] border border-[#E5E0D5] text-[#141416] self-start sm:self-auto">
              <code>{currentScenarioData.command}</code>
            </div>
          </div>

          {/* Terminal Screen Body (Deep Charcoal with Crystal-Clear Syntax) */}
          <div 
            ref={terminalEndRef}
            className="p-4 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed max-h-[360px] min-h-[260px] overflow-y-auto space-y-2 select-text bg-[#141416] text-[#FFFFFF]"
          >
            {logs.length === 0 && isRunning && (
              <div className="text-[#8C867D] italic">
                {isId ? '> Menginisialisasi runner...' : '> Spawning runner subprocess...'}
              </div>
            )}

            {logs.map((log, index) => {
              let badgeColor = 'text-[#60A5FA] bg-[#1E3A8A]/30 border-blue-500/30';
              if (log.status === 'warn') {
                badgeColor = 'text-[#FBBF24] bg-[#78350F]/40 border-amber-500/30';
              } else if (log.status === 'success') {
                badgeColor = 'text-[#34D399] bg-[#064E3B]/40 border-emerald-500/30';
              }

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.12 }}
                  className="flex items-start gap-2.5 sm:gap-3"
                >
                  <span className="text-[#737373] text-[11px] shrink-0 select-none pt-0.5">
                    [{log.time}]
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${badgeColor}`}>
                    {log.tag}
                  </span>
                  <span className={`flex-1 ${
                    log.status === 'success' 
                      ? 'text-[#34D399] font-medium' 
                      : log.status === 'warn' 
                        ? 'text-[#FBBF24]' 
                        : 'text-[#E5E5E5]'
                  }`}>
                    {log.text}
                  </span>
                </motion.div>
              );
            })}

            {/* Prompt Cursor */}
            <div className="flex items-center gap-2 pt-1 text-[#B88E3E]">
              <span>&gt;</span>
              <span className="w-2 h-3.5 bg-[#B88E3E] animate-pulse"></span>
            </div>
          </div>

          {/* Terminal Telemetry Footer Status */}
          <div className="p-3 border-t border-[#E5E0D5] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-4 text-[11px] text-[#5C5850]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#10B981]" />
                <span>STATUS: <strong className="text-[#141416]">ZERO_DEFECT_GATE</strong></span>
              </span>
              <span>•</span>
              <span>STEPS: <strong className="text-[#B88E3E]">{currentStep}/{currentScenarioData.steps.length}</strong></span>
              <span>•</span>
              <span>LATENCY: <strong className="text-[#141416]">{executionTime > 0 ? `${executionTime}ms` : '28ms'}</strong></span>
            </div>

            <div className="text-[11px] text-[#8C867D]">
              PT Wisesa Consulting Indonesia • Quality Engineering Telemetry
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
