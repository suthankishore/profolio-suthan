import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Printer, Camera, Check } from 'lucide-react';

export default function HeroShowcase({ onShowToast, onOpenProjectModal }) {
  const [activeTab, setActiveTab] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const tabs = [
    {
      id: 'pos',
      label: '01 // POS APP',
      url: 'https://thathapattikadai.vercel.app',
      displayUrl: 'thathapattikadai.vercel.app/pos/table-04',
      projectId: '01'
    },
    {
      id: 'studio',
      label: '02 // STUDIO',
      url: 'https://v2cinematicstudio.in/portal',
      displayUrl: 'v2cinematicstudio.in/portal/V2-KP26-8841X',
      projectId: '02'
    },
    {
      id: 'verify',
      label: '03 // VERIFY',
      url: 'https://abc-verify.onrender.com',
      displayUrl: 'abc-verify.onrender.com/sha256/0x9f84c2',
      projectId: '04'
    }
  ];

  // Auto-cycle timer (5s interval)
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 50; // update progress every 50ms
    const step = (100 / (5000 / intervalTime));

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveTab((cur) => (cur + 1) % tabs.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, activeTab, tabs.length]);

  const handleTabChange = (index) => {
    setActiveTab(index);
    setProgress(0);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-surface/90 border border-borderSubtle rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md transition-all hover:border-borderBright"
    >
      {/* Browser Window Header */}
      <div className="bg-surfaceAlt/95 px-4 py-3 border-b border-borderDark flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#32363D]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#32363D]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#32363D]" />
        </div>

        {/* Live URL Pill */}
        <div className="flex-1 max-w-[280px] sm:max-w-[340px] px-3 py-1 bg-obsidian/80 border border-borderDark rounded-md flex items-center gap-2 overflow-hidden">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 shrink-0" />
          <span className="font-mono text-[11px] text-mutedSilver truncate select-all">
            {tabs[activeTab].displayUrl}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono text-mutedSilver uppercase hidden sm:inline">LIVE DEMO</span>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="relative bg-surface border-b border-borderDark grid grid-cols-3">
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(idx)}
            className={`py-2.5 px-2 text-center font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-all ${
              activeTab === idx
                ? 'text-white font-semibold bg-surfaceAlt/60'
                : 'text-mutedSilver hover:text-brightSilver hover:bg-surfaceAlt/20'
            }`}
          >
            {tab.label}
          </button>
        ))}

        {/* Auto-cycle progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-crimson transition-all duration-75"
          style={{
            width: `${(100 / tabs.length)}%`,
            transform: `translateX(${activeTab * 100}%)`,
          }}
        >
          <div
            className="h-full bg-white/40"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Preview Content Area */}
      <div className="p-5 sm:p-6 min-h-[310px] flex flex-col justify-between bg-surface/50">
        
        {/* Tab 01: POS APP */}
        {activeTab === 0 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-borderDark pb-3">
              <div>
                <span className="font-mono text-[11px] text-crimson font-medium">TABLE 04 • DINE-IN</span>
                <h4 className="font-display font-semibold text-sm sm:text-base text-iceWhite">
                  Thatha Patti Kadai KOT Order
                </h4>
              </div>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-crimson/10 text-crimson border border-crimson/20">
                ACTIVE
              </span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between py-1.5 border-b border-borderDark/60 text-silver">
                <span>1× Mutton Dum Biryani</span>
                <span className="text-white">₹240</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-borderDark/60 text-silver">
                <span>1× Chicken Chettinad Gravy</span>
                <span className="text-white">₹180</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-borderDark/60 text-silver">
                <span>2× Parotta Set (2 pcs)</span>
                <span className="text-white">₹60</span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-semibold text-brightSilver">
                <span>Total Payable</span>
                <span className="text-crimson font-mono text-base font-bold">₹480</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  onShowToast?.("Thermal Bill generated for Table 04 (₹480)!");
                }}
                className="flex-1 py-2 px-3 bg-surfaceAlt hover:bg-surfaceHover border border-borderSubtle hover:border-brightSilver text-white text-xs font-mono rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <Printer className="w-3.5 h-3.5 text-crimson" />
                <span>Generate Bill ↗</span>
              </button>

              <button
                onClick={() => onOpenProjectModal?.('01')}
                className="py-2 px-3 bg-crimson hover:bg-red-700 text-white text-xs font-mono rounded-lg flex items-center gap-1.5 transition-all"
              >
                <span>Walkthrough</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 02: STUDIO */}
        {activeTab === 1 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-borderDark pb-3">
              <div>
                <span className="font-mono text-[11px] text-crimson font-medium">TOKEN // V2-KP26-8841X</span>
                <h4 className="font-display font-semibold text-sm sm:text-base text-iceWhite">
                  V2 Cinematic Studio Portal
                </h4>
              </div>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                VERIFIED TOKEN
              </span>
            </div>

            {/* 3-Tile Gallery */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-surfaceAlt border border-borderDark rounded-lg p-2.5 text-center">
                <span className="block font-mono text-[10px] text-mutedSilver">01.</span>
                <span className="font-display font-semibold text-xs text-white">WEDDING</span>
              </div>
              <div className="bg-surfaceAlt border border-borderDark rounded-lg p-2.5 text-center">
                <span className="block font-mono text-[10px] text-mutedSilver">02.</span>
                <span className="font-display font-semibold text-xs text-white">CINEMA</span>
              </div>
              <div className="bg-surfaceAlt border border-borderDark rounded-lg p-2.5 text-center">
                <span className="block font-mono text-[10px] text-mutedSilver">03.</span>
                <span className="font-display font-semibold text-xs text-white">EVENTS</span>
              </div>
            </div>

            <div className="bg-surfaceAlt/50 border border-borderDark rounded-lg p-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-crimson" />
                <span className="text-silver font-mono text-[11px]">4K Candid + Drone Coverage</span>
              </div>
              <span className="text-mutedSilver font-mono text-[11px]">Milestone #02</span>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <a
                href="https://wa.me/919384978114?text=Hi%20Suthan,%20I'm%20inquiring%20about%20V2%20Cinematic%20Studio%20booking"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 px-3 bg-surfaceAlt hover:bg-surfaceHover border border-borderSubtle hover:border-brightSilver text-white text-xs font-mono rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <span>Book via WhatsApp ↗</span>
              </a>

              <button
                onClick={() => onOpenProjectModal?.('02')}
                className="py-2 px-3 bg-crimson hover:bg-red-700 text-white text-xs font-mono rounded-lg flex items-center gap-1.5 transition-all"
              >
                <span>Walkthrough</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 03: VERIFY */}
        {activeTab === 2 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-borderDark pb-3">
              <div>
                <span className="font-mono text-[11px] text-crimson font-medium">BLOCKCHAIN // IPFS</span>
                <h4 className="font-display font-semibold text-sm sm:text-base text-iceWhite">
                  ABC Certificate Verification
                </h4>
              </div>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <Check className="w-3 h-3" /> 100% AUTHENTIC
              </span>
            </div>

            <div className="bg-surfaceAlt border border-borderDark rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-mutedSilver">HASH INGESTION</span>
                <span className="font-mono text-[10px] text-emerald-400">SHA-256 MATCH</span>
              </div>
              <div className="font-mono text-xs text-brightSilver break-all bg-obsidian/70 p-2 rounded border border-borderDark">
                0x9f84c2a71d88b430e71b40a9ef90c
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 bg-surfaceAlt/60 border border-borderDark rounded-lg">
                <span className="text-[10px] text-mutedSilver block">OCR TAMPER HEATMAP</span>
                <span className="text-emerald-400 font-semibold">0 TAMPER FLAGS</span>
              </div>
              <div className="p-2.5 bg-surfaceAlt/60 border border-borderDark rounded-lg">
                <span className="text-[10px] text-mutedSilver block">IPFS CID RECORD</span>
                <span className="text-silver font-semibold truncate block">QmZtmG...88bX</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  onShowToast?.("SHA-256 cryptographic proof confirmed on IPFS!");
                }}
                className="flex-1 py-2 px-3 bg-surfaceAlt hover:bg-surfaceHover border border-borderSubtle hover:border-brightSilver text-white text-xs font-mono rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-crimson" />
                <span>Verify Proof ↗</span>
              </button>

              <button
                onClick={() => onOpenProjectModal?.('04')}
                className="py-2 px-3 bg-crimson hover:bg-red-700 text-white text-xs font-mono rounded-lg flex items-center gap-1.5 transition-all"
              >
                <span>Walkthrough</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
