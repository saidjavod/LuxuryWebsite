import { ShieldAlert, Compass, Mail, Lock, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-[#080809] border-t border-[#121214] py-16 text-xs text-gray-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold tracking-[0.15em] text-white">
              FIXTOFCE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]"></span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-600 font-medium">
            BRUTALIST ARCHITECTURAL PRESTIGE • EST. 2026
          </p>
        </div>

        {/* Center Disclaimers / Seals */}
        <div className="flex flex-wrap justify-center gap-6 items-center text-[10px] text-gray-600 tracking-wider uppercase font-mono">
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-amber-500/60" />
            100% SECURE DOSSIERS
          </span>
          <span className="hidden sm:inline text-[#1A1A1C]">|</span>
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-amber-500/60" />
            GLOBAL REACH
          </span>
          <span className="hidden sm:inline text-[#1A1A1C]">|</span>
          <span className="flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500/60" />
            NON-DISCLOSURE REGISTERED
          </span>
        </div>

        {/* Right Legal */}
        <div className="flex flex-col items-center md:items-end gap-1 font-light text-[11px]">
          <p>© {currentYear} FIXTOFCE Private Office. All rights reserved.</p>
          <p className="text-[9px] text-gray-700 tracking-wider">
            All estate values are subject to private direct verification.
          </p>
        </div>

      </div>
    </footer>
  );
}
