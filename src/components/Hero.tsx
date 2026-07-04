import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, ArrowRight, Volume2, VolumeX, Maximize2, X, Sparkles } from "lucide-react";
import { HERO_IMAGE } from "../data";

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen bg-[#0B0B0C] pt-24 md:pt-0 flex items-center justify-center overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left" id="hero-text-container">
            {/* Tagline */}
            <div className="flex items-center gap-2 mb-6">
              <span className="h-[1px] w-8 bg-[#D4A373]"></span>
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4A373] font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                Limited Collection 2026
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light tracking-tight text-white leading-[1.05] mb-8">
              DISCOVER <br />
              <span className="font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E5BA73] to-[#D4A373]">
                LUXURY
              </span>{" "}
              LIVING
            </h1>

            {/* Subtext */}
            <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed max-w-lg mb-10">
              Venture into a realm of bespoke architectural triumphs, designed specifically for individuals who consider uncompromising elegance, ultimate privacy, and architectural mastery as a standard.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <button
                id="hero-explore-btn"
                onClick={onExploreClick}
                className="group flex items-center justify-center gap-3 bg-[#D4A373] hover:bg-white text-[#0B0B0C] px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                id="hero-video-btn"
                onClick={() => setIsVideoOpen(true)}
                className="group flex items-center justify-center gap-3 border border-gray-700 hover:border-[#D4A373] hover:text-[#D4A373] text-white px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#D4A373]/20 transition-all duration-300">
                  <Play className="w-2.5 h-2.5 fill-current text-white group-hover:text-[#D4A373]" />
                </div>
                Watch Video Tour
              </button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6 relative w-full h-[350px] sm:h-[450px] lg:h-[600px] group overflow-hidden select-none" id="hero-image-container">
            {/* Breathtaking sunset villa container */}
            <div className="relative w-full h-full border border-[#1A1A1C] p-2 bg-[#121214] overflow-hidden">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Ultra Luxury Minimalist Villa Sunset"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Left gradient overlay to blend seamlessly into background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-transparent to-transparent opacity-95 hidden lg:block pointer-events-none" />

                {/* Bottom dark overlay for mobile */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent lg:hidden pointer-events-none" />

                {/* Ambient glow corner decor */}
                <div className="absolute bottom-6 right-6 z-20 bg-[#0B0B0C]/65 backdrop-blur-md px-4 py-3 border border-white/10 hidden sm:block">
                  <p className="text-[10px] tracking-widest text-[#D4A373] uppercase font-semibold mb-0.5">VILLA SERENA</p>
                  <p className="text-xs text-white font-serif italic">8,450 sq ft • Sea View</p>
                </div>
              </div>
            </div>

            {/* Elegant design frames around the image */}
            <div className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-[#D4A373]/30 pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-[#D4A373]/30 pointer-events-none" />
          </div>
        </div>

        {/* Ambient background glow dots */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#D4A373]/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#D4A373]/5 blur-[150px] pointer-events-none"></div>
      </section>

      {/* Cinematic Video Lightbox Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            id="video-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-lg flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-5xl aspect-video bg-[#121214] border border-[#1A1A1C] shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Video Header / Controls */}
              <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between p-6 bg-gradient-to-b from-black/85 to-transparent">
                <div>
                  <span className="text-[10px] tracking-widest text-[#D4A373] uppercase font-semibold">EXCLUSIVE PREVIEW</span>
                  <h3 className="text-lg font-serif italic text-white">The Amalfi Coast Sunset Drone Flight</h3>
                </div>
                <button
                  id="close-lightbox-btn"
                  onClick={() => setIsVideoOpen(false)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors duration-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Simulated cinematic drone play context */}
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Cinematic Preview"
                  className="w-full h-full object-cover filter brightness-75 transition-all duration-1000 ease-in-out scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Drone scan overlays */}
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
                
                {/* Rolling cinematic visual showcase */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <span className="w-16 h-16 rounded-full bg-[#D4A373]/10 border border-[#D4A373]/30 flex items-center justify-center mb-6 animate-pulse">
                    <Play className="w-6 h-6 fill-current text-[#D4A373]" />
                  </span>
                  <p className="font-serif text-3xl md:text-4xl text-white font-light max-w-lg mb-2 leading-snug">
                    Drone footage scanning cliffside terrain...
                  </p>
                  <p className="text-gray-400 text-sm tracking-widest uppercase font-mono">
                    REC [00:42] • 4K UHD 60 FPS
                  </p>
                </div>

                {/* HUD borders */}
                <div className="absolute top-10 left-10 w-6 h-6 border-t-2 border-l-2 border-white/40 pointer-events-none" />
                <div className="absolute top-10 right-10 w-6 h-6 border-t-2 border-r-2 border-white/40 pointer-events-none" />
                <div className="absolute bottom-10 left-10 w-6 h-6 border-b-2 border-l-2 border-white/40 pointer-events-none" />
                <div className="absolute bottom-10 right-10 w-6 h-6 border-b-2 border-r-2 border-white/40 pointer-events-none" />
              </div>

              {/* Player footer */}
              <div className="absolute bottom-0 inset-x-0 z-20 p-6 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent text-xs text-gray-400">
                <div className="flex items-center gap-4">
                  <button
                    id="video-toggle-mute"
                    onClick={() => setIsMuted(!isMuted)}
                    className="flex items-center gap-1.5 hover:text-white transition-colors duration-300"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-[#D4A373]" />
                        <span>UNMUTE AUDIO</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-[#D4A373]" />
                        <span>MUTE CINEMATIC DIRECTORS CUT</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 hover:text-white cursor-pointer" />
                  <span>1085p LUX-STREAM ACTIVE</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
