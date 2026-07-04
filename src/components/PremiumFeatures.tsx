import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Compass, Sparkles, MapPin, Calendar, Users, Eye, ArrowRight, ShieldCheck, Heart } from "lucide-react";
import { FEATURE_IMAGE, EXCLUSIVE_BENEFITS } from "../data";

interface PremiumFeaturesProps {
  onInquireClick: () => void;
}

export default function PremiumFeatures({ onInquireClick }: PremiumFeaturesProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [flyInRequested, setFlyInRequested] = useState(false);
  const [helicopterDate, setHelicopterDate] = useState("2026-07-15");
  const [passengerCount, setPassengerCount] = useState("2");

  const handleBookFlyIn = (e: FormEvent) => {
    e.preventDefault();
    setFlyInRequested(true);
  };

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 bg-[#0B0B0C] overflow-hidden border-t border-[#1A1A1C]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Structured Premium Text */}
          <div className="lg:col-span-5 flex flex-col" id="premium-text-column">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-3">
              TAILORED EXCLUSIVITY
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white leading-tight mb-8">
              Exclusive homes for premium buyers
            </h2>

            {/* Interactive Benefits Tabs/Selector */}
            <div className="flex flex-col gap-6 mb-10" id="benefits-interactive-list">
              {EXCLUSIVE_BENEFITS.map((benefit, idx) => {
                const isActive = activeTab === idx;
                return (
                  <div
                    id={`benefit-item-${idx}`}
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`p-5 cursor-pointer border-l-2 transition-all duration-300 relative select-none ${
                      isActive 
                        ? "border-[#D4A373] bg-[#121214] pl-6" 
                        : "border-[#1A1A1C] hover:border-gray-600 pl-5"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-[10px] font-mono border px-1.5 py-0.5 tracking-wider ${
                        isActive ? "border-[#D4A373] text-[#D4A373]" : "border-gray-700 text-gray-500"
                      }`}>
                        REGIST_0{idx + 1}
                      </span>
                      <h3 className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                        isActive ? "text-white" : "text-gray-400"
                      }`}>
                        {benefit.title}
                      </h3>
                    </div>

                    <p className={`text-xs md:text-sm font-light leading-relaxed transition-all duration-300 ${
                      isActive ? "text-gray-300 h-auto opacity-100" : "text-gray-500 h-0 overflow-hidden opacity-0"
                    }`}>
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Accent Gold Action Button */}
            <div className="flex items-center gap-4">
              <button
                id="features-inquire-btn"
                onClick={onInquireClick}
                className="group flex items-center gap-3 bg-[#D4A373] hover:bg-white text-[#0B0B0C] px-8 py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                Inquire VVIP Registry
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Wide stunning architectural showcase image */}
          <div className="lg:col-span-7 flex flex-col gap-8" id="premium-visual-column">
            
            {/* Wide Architectural Sunset Deck Frame */}
            <div className="relative aspect-[16/9] w-full border border-[#1A1A1C] p-2 bg-[#121214] overflow-hidden group">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={FEATURE_IMAGE}
                  alt="Luxury Villa Pool Deck Sunset View"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-transparent to-transparent opacity-85" />
                
                {/* Floating Architectural Badge */}
                <div className="absolute top-6 left-6 z-10 bg-[#0B0B0C]/80 backdrop-blur-md px-4 py-2.5 border border-[#1A1A1C]">
                  <span className="flex items-center gap-1.5 text-[10px] text-[#D4A373] tracking-widest uppercase font-semibold">
                    <ShieldCheck className="w-3 h-3 text-[#D4A373]" />
                    CERTIFIED LANDMARK
                  </span>
                </div>
              </div>
            </div>

            {/* High-Fidelity Addition: VIP Helicopter Fly-In Scheduler Box */}
            <div className="bg-[#121214] border border-[#1A1A1C] p-8 relative overflow-hidden" id="helicopter-scheduler">
              <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-[#D4A373]/5 blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-[#D4A373]/10 border border-[#D4A373]/20 rounded-none text-[#D4A373]">
                  <Compass className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                    VIP PRIVATE FLY-IN PREVIEW
                  </h3>
                  <p className="text-[10px] font-light text-gray-500 uppercase tracking-wider">
                    Exclusive Helicopter Heliport Landing & Concierge Reception
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!flyInRequested ? (
                  <motion.form
                    id="helicopter-form"
                    key="helicopter-form"
                    onSubmit={handleBookFlyIn}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
                  >
                    <div className="md:col-span-5">
                      <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        Preferred Landing Date
                      </label>
                      <div className="relative">
                        <input
                          id="fly-in-date"
                          type="date"
                          value={helicopterDate}
                          onChange={(e) => setHelicopterDate(e.target.value)}
                          className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-3.5 focus:border-[#D4A373] focus:outline-none transition-colors duration-300 font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        VIP Attendants Count
                      </label>
                      <select
                        id="fly-in-attendants"
                        value={passengerCount}
                        onChange={(e) => setPassengerCount(e.target.value)}
                        className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-3.5 focus:border-[#D4A373] focus:outline-none transition-colors duration-300"
                      >
                        <option value="1">1 Attendant</option>
                        <option value="2">2 Attendants</option>
                        <option value="3">3 Attendants</option>
                        <option value="4">4 Max Capacity</option>
                      </select>
                    </div>

                    <div className="md:col-span-3">
                      <button
                        id="book-fly-in-submit"
                        type="submit"
                        className="w-full bg-[#D4A373] hover:bg-white text-[#0B0B0C] text-xs uppercase tracking-widest font-semibold py-4 px-4 transition-colors duration-300"
                      >
                        Request Fly-In
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    id="helicopter-success"
                    key="helicopter-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-[#D4A373]/10 border border-[#D4A373]/20 flex flex-col md:flex-row items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-1 flex items-center gap-2">
                        <Heart className="w-4 h-4 text-[#D4A373] fill-current" />
                        PREVIEW REQUISITION SUBMITTED
                      </h4>
                      <p className="text-xs text-gray-400 font-light">
                        Our Flight Coordinator will contact your Private Office for airspace clearance on <strong className="text-[#D4A373] font-mono">{helicopterDate}</strong> for <strong className="text-white">{passengerCount} guests</strong>.
                      </p>
                    </div>
                    <button
                      id="reset-fly-in"
                      onClick={() => setFlyInRequested(false)}
                      className="text-[10px] text-gray-400 hover:text-white underline uppercase tracking-widest whitespace-nowrap"
                    >
                      Reschedule
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>

      {/* Decorative background grid */}
      <div className="absolute top-10 right-10 w-[200px] h-[200px] rounded-full bg-[#D4A373]/5 blur-[100px] pointer-events-none"></div>
    </section>
  );
}
