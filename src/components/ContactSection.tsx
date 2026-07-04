import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles, MessageSquare, ShieldCheck } from "lucide-react";

interface ContactSectionProps {
  prefilledProperty?: string;
}

export default function ContactSection({ prefilledProperty = "" }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [property, setProperty] = useState(prefilledProperty || "cliffside-sanctuary");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // VIP Concierge interactive chat state
  const [chatLog, setChatLog] = useState<Array<{ sender: 'user' | 'concierge', text: string }>>([
    { sender: 'concierge', text: "Welcome to FIXTOFCE Private Office. I am your Digital Concierge. Ask me anything regarding helipad clearances, custom smart upgrades, structural warranties, or yacht berths." }
  ]);

  const conciergeReplies: Record<string, string> = {
    helipad: "Yes, both the Cliffside Sanctuary and Glass Pool Haven have certified FAA-compliant heliports that support twin-engine helicopters (e.g., Eurocopter EC135). Direct private airspace clearance coordinates are provided upon vetting.",
    security: "Absolute privacy is secured via biometric encrypted entry locks, automated smart motion drone sensors, triple-reinforced bullet-safe glass, and a dedicated, structurally insulated secure sanctuary vault with a separate backup life-support and satellite uplink.",
    finance: "Our Private Office supports direct wire, offshore trust settlement structures, and certified cryptocurrency escrow wallets. Structured fractional purchases are available upon formal background clearance.",
    concierge: "Our private estate registry offers 24/7 localized white-glove staffing, private personal culinary chefs, fully managed yacht charter configurations, and full-time ground maintenance."
  };

  const askConcierge = (key: string, userText: string) => {
    // Add user message
    const newLog = [...chatLog, { sender: 'user' as const, text: userText }];
    setChatLog(newLog);

    // Add concierge reply with a tiny simulated typing delay
    setTimeout(() => {
      setChatLog(prev => [...prev, {
        sender: 'concierge' as const,
        text: conciergeReplies[key] || "Your inquiry is highly confidential and has been logged on our secured ledger. A representative from our Private Office will provide complete blueprints."
      }]);
    }, 600);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#0B0B0C] overflow-hidden border-t border-[#1A1A1C]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-3 block">
              PRIVATE OFFICE
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white leading-tight">
              Inquire Confidentiality
            </h2>
          </div>
          <p className="text-gray-400 font-light text-sm md:text-base max-w-md leading-relaxed">
            All correspondences are processed with absolute security protocols. Engage directly with our desk or leverage the Digital Concierge.
          </p>
        </div>

        {/* Content Split: Form vs Chatbot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Form (6 cols) */}
          <div className="lg:col-span-6 bg-[#121214] border border-[#1A1A1C] p-8 md:p-10 flex flex-col justify-between" id="contact-form-container">
            <div className="mb-6">
              <span className="text-[10px] tracking-widest text-[#D4A373] uppercase font-semibold">DIRECT INQUIRY CHANNEL</span>
              <h3 className="text-lg font-serif italic text-white mt-1">Request Private Blueprints & Dossier</h3>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  id="direct-inquiry-form"
                  key="inquiry-form"
                  onSubmit={handleFormSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                      Full Client Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Richard Hendricks"
                      className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-4 focus:border-[#D4A373] focus:outline-none transition-colors duration-300"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        Direct Secure Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="client@secured.com"
                        className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-4 focus:border-[#D4A373] focus:outline-none transition-colors duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        Selected Masterpiece
                      </label>
                      <select
                        id="inquiry-property"
                        value={property}
                        onChange={(e) => setProperty(e.target.value)}
                        className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-4 focus:border-[#D4A373] focus:outline-none transition-colors duration-300"
                      >
                        <option value="cliffside-sanctuary">The Cliffside Sanctuary ($18.5M)</option>
                        <option value="glass-pool-haven">The Glass Pool Haven ($24.2M)</option>
                        <option value="unlisted">General Unlisted Airspace Portfolio</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                      Confidential Request Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify yacht berth constraints, custom flight paths, security system requirements or desired showing timelines..."
                      className="w-full bg-[#0E0E10] border border-[#1A1A1C] text-xs text-white p-4 focus:border-[#D4A373] focus:outline-none transition-colors duration-300 resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    id="submit-inquiry-btn"
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-[#D4A373] hover:bg-white text-[#0B0B0C] font-semibold text-xs uppercase tracking-widest py-4.5 px-6 transition-colors duration-300"
                  >
                    Transmit Secure Requisition
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  id="inquiry-success-message"
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 border border-[#D4A373] bg-[#D4A373]/5 text-center flex flex-col items-center justify-center h-full my-auto py-16"
                >
                  <CheckCircle className="w-16 h-16 text-[#D4A373] mb-6 animate-bounce" />
                  <h3 className="font-serif text-2xl text-white font-medium mb-2">
                    REQUISITION TRANSMITTED
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4 font-mono">
                    SECURE-LINK KEY: FIX-{Math.floor(Math.random() * 900000 + 100000)}
                  </p>
                  <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm mb-6">
                    A Managing Partner from our private real estate division has been paged. Complete physical dossiers, structural layouts, and non-disclosure paperwork will be delivered securely within 4 hours.
                  </p>
                  <button
                    id="reset-inquiry"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs text-white hover:text-[#D4A373] underline uppercase tracking-widest"
                  >
                    Submit Another Confidential Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Interactive Concierge Chat console (6 cols) */}
          <div className="lg:col-span-6 bg-[#121214] border border-[#1A1A1C] p-8 md:p-10 flex flex-col justify-between" id="digital-desk-container">
            <div>
              <div className="flex items-center justify-between border-b border-[#1A1A1C] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                      DIGITAL CONCIERGE DESK
                    </h3>
                    <p className="text-[9px] font-mono text-gray-500">
                      SECURED END-TO-END UPLINK
                    </p>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#D4A373]" />
              </div>

              {/* Chat Log Message Screen */}
              <div
                id="concierge-chat-screen"
                className="h-[260px] overflow-y-auto pr-2 space-y-4 mb-6 scrollbar-thin"
              >
                {chatLog.map((chat, idx) => (
                  <div
                    key={idx}
                    className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 text-xs leading-relaxed border ${
                        chat.sender === 'user'
                          ? 'bg-[#D4A373]/10 border-[#D4A373]/30 text-white rounded-none'
                          : 'bg-[#0E0E10] border-[#1A1A1C] text-gray-300 rounded-none'
                      }`}
                    >
                      <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-widest mb-1">
                        {chat.sender === 'user' ? 'CLIENT REQUEST' : 'CONCIERGE OFF_DESK'}
                      </span>
                      {chat.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick-Prompt Interactive Controls (Hover Highlight & Actions Requested) */}
            <div id="quick-concierge-prompts">
              <span className="block text-[9px] uppercase tracking-widest text-gray-500 mb-3 font-semibold">
                Tap Quick Blueprints Questions:
              </span>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  id="prompt-btn-helipad"
                  onClick={() => askConcierge("helipad", "Do these estates have private helipad/airspace clearances?")}
                  className="text-left p-3 border border-[#1A1A1C] hover:border-[#D4A373] hover:bg-[#D4A373]/5 text-[11px] text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-between group"
                >
                  <span>Helipad Airspace Specs</span>
                  <MessageSquare className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4A373] transition-opacity duration-300" />
                </button>
                <button
                  id="prompt-btn-security"
                  onClick={() => askConcierge("security", "What security & biometric features are integrated?")}
                  className="text-left p-3 border border-[#1A1A1C] hover:border-[#D4A373] hover:bg-[#D4A373]/5 text-[11px] text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-between group"
                >
                  <span>Biometric Security Vaults</span>
                  <MessageSquare className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4A373] transition-opacity duration-300" />
                </button>
                <button
                  id="prompt-btn-finance"
                  onClick={() => askConcierge("finance", "What financing, wire, or escrow structures do you accept?")}
                  className="text-left p-3 border border-[#1A1A1C] hover:border-[#D4A373] hover:bg-[#D4A373]/5 text-[11px] text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-between group"
                >
                  <span>Escrow & Financing</span>
                  <MessageSquare className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4A373] transition-opacity duration-300" />
                </button>
                <button
                  id="prompt-btn-concierge"
                  onClick={() => askConcierge("concierge", "Tell me about private staffing and localized white-glove registry.")}
                  className="text-left p-3 border border-[#1A1A1C] hover:border-[#D4A373] hover:bg-[#D4A373]/5 text-[11px] text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-between group"
                >
                  <span>Private Local Staffing</span>
                  <MessageSquare className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4A373] transition-opacity duration-300" />
                </button>
              </div>

              {/* Secure Hotline status line */}
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                <span>GLOBAL PRIVATE OFFICE HOTLINE: +1 (800) FIX-VVIP</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
