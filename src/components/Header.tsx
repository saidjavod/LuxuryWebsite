import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, ShieldCheck } from "lucide-react";

interface HeaderProps {
  onContactClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onContactClick, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Properties", id: "properties" },
    { name: "Features", id: "features" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" }
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0B0B0C]/85 backdrop-blur-xl border-b border-[#1A1A1C] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            id="header-logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("home");
            }}
            className="flex items-center gap-2 group"
          >
            <span className="font-serif text-2xl font-bold tracking-[0.15em] text-white group-hover:text-[#D4A373] transition-colors duration-300">
              FIXTOFCE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] mt-2 group-hover:scale-150 transition-transform duration-300"></span>
          </a>

          {/* Center Nav Links - Desktop */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                id={`nav-link-${link.id}`}
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="relative text-sm font-medium tracking-widest uppercase text-gray-400 hover:text-white transition-colors duration-300 py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#D4A373] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Action CTA Button - Desktop */}
          <div id="desktop-action" className="hidden md:flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-xs text-gray-500 tracking-widest uppercase">
              <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
              VIP Partner
            </span>
            <button
              id="cta-contact-button"
              onClick={onContactClick}
              className="relative overflow-hidden px-6 py-2.5 rounded-none border border-[#D4A373] text-xs uppercase tracking-widest text-[#0B0B0C] font-semibold bg-[#D4A373] hover:bg-transparent hover:text-white hover:border-white transition-all duration-300 shadow-[0_0_15px_rgba(212,163,115,0.15)] hover:shadow-none"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:text-[#D4A373] transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[73px] z-40 bg-[#0B0B0C] flex flex-col justify-between p-8 border-t border-[#1A1A1C] md:hidden"
          >
            <div className="flex flex-col gap-6 mt-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  id={`mobile-nav-link-${link.id}`}
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-xl font-serif tracking-wider text-gray-400 hover:text-white flex items-center justify-between group py-2"
                >
                  <span className="group-hover:text-[#D4A373] transition-colors duration-300">
                    {link.name}
                  </span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#D4A373]" />
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-6 border-t border-[#1A1A1C] pt-6"
            >
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>VIP Direct Desk Active</span>
              </div>
              <button
                id="cta-contact-mobile"
                onClick={() => {
                  setIsOpen(false);
                  onContactClick();
                }}
                className="w-full text-center py-4 bg-[#D4A373] text-[#0B0B0C] font-semibold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-white"
              >
                Inquire Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
