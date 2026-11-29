import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "../../data/portfolioData";

const NAV_LINKS = [
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "SKILLS" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#education", label: "EDUCATION" },
  { href: "#learning", label: "LEARNING" },
  { href: "#contact", label: "CONTACT" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Robust scroll-position-based active section detection
      const sections = NAV_LINKS.map(({ href }) => {
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        return { id, el };
      }).filter(({ el }) => el !== null);

      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, el } = sections[i];
        if (el.offsetTop <= scrollPos) {
          setActiveSection(id);
          return;
        }
      }

      if (window.scrollY < 200) {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial check
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    setActiveSection(id);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-[#FEFAF3]/95 backdrop-blur-md border-[#85A383]/20 py-3.5 shadow-xs"
          : "bg-[#FEFAF3]/80 backdrop-blur-xs border-[#85A383]/15 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Left: Brand name - SHRUTI only */}
        <a
          href="#hero"
          onClick={() => handleNavClick("#hero")}
          className="font-display font-black text-base sm:text-lg tracking-tight text-[#233921] uppercase hover:text-[#85A383] transition-colors flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#85A383] border border-[#B9D0B5]"></span>
          <span>SHRUTI</span>
        </a>

        {/* Center: Open for work badge */}
        <div className="hidden lg:flex items-center gap-3 text-xs uppercase text-[#5C755A]">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B9D0B5]/25 text-[#233921] border border-[#85A383]/40 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#85A383] animate-pulse"></span>
            <span>PORTFOLIO 2026</span>
          </div>
          <span className="text-[#85A383]/40">/</span>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6E3EA]/80 text-[#233921] border border-[#F6E3EA] font-semibold">
            <Sparkles size={12} className="text-[#85A383]" />
            <span>OPEN FOR WORK</span>
          </div>
        </div>

        {/* Right side: Nav links */}
        <div className="flex items-center gap-2">
          {/* Desktop Nav Pills */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map(({ href, label }) => {
              const sectionId = href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={href}
                  onClick={() => handleNavClick(href)}
                  className={`text-[13px] tracking-wide px-4 py-1.5 rounded-full transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#85A383] text-[#FEFAF3] font-bold shadow-xs"
                      : "text-[#5C755A] hover:text-[#233921] hover:bg-[#B9D0B5]/20 border border-transparent hover:border-[#85A383]/30 font-medium"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg border border-[#85A383]/30 text-[#233921] hover:bg-[#B9D0B5]/20 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#FEFAF3] border-b border-[#85A383]/20 px-6 py-5 flex flex-col gap-2"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const sectionId = href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={href}
                  onClick={() => handleNavClick(href)}
                  className={`text-sm tracking-wider text-left py-2.5 px-3 rounded-lg border-b border-[#85A383]/10 flex items-center justify-between ${
                    isActive
                      ? "bg-[#85A383] text-[#FEFAF3] font-bold"
                      : "text-[#233921] hover:text-[#85A383]"
                  }`}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={14} className={isActive ? "text-[#FEFAF3]" : "text-[#85A383]"} />
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
