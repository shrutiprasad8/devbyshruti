import { useState, useEffect, useRef } from "react";
import {
  User,
  Code2,
  FolderGit2,
  GraduationCap,
  Lightbulb,
  Mail,
  LayoutGrid,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  {
    href: "#about",
    label: "About",
    icon: User,
    accent: "hover:bg-[#3498db] hover:border-[#3498db] hover:text-white",
    activeClass: "bg-[#3498db] border-[#3498db] text-white shadow-[#3498db]/30",
  },
  {
    href: "#skills",
    label: "Skills",
    icon: Code2,
    accent: "hover:bg-[#1abc9c] hover:border-[#1abc9c] hover:text-white",
    activeClass: "bg-[#1abc9c] border-[#1abc9c] text-white shadow-[#1abc9c]/30",
  },
  {
    href: "#projects",
    label: "Projects",
    icon: FolderGit2,
    accent: "hover:bg-[#9b59b6] hover:border-[#9b59b6] hover:text-white",
    activeClass: "bg-[#9b59b6] border-[#9b59b6] text-white shadow-[#9b59b6]/30",
  },
  {
    href: "#education",
    label: "Education",
    icon: GraduationCap,
    accent: "hover:bg-[#2ecc71] hover:border-[#2ecc71] hover:text-white",
    activeClass: "bg-[#2ecc71] border-[#2ecc71] text-white shadow-[#2ecc71]/30",
  },
  {
    href: "#learning",
    label: "Learning",
    icon: Lightbulb,
    accent: "hover:bg-[#34495e] hover:border-[#34495e] hover:text-white",
    activeClass: "bg-[#34495e] border-[#34495e] text-white shadow-[#34495e]/30",
  },
  {
    href: "#contact",
    label: "Contact",
    icon: Mail,
    accent: "hover:bg-[#1abc9c] hover:border-[#1abc9c] hover:text-white",
    activeClass: "bg-[#1abc9c] border-[#1abc9c] text-white shadow-[#1abc9c]/30",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [activeSection, setActiveSection] = useState("hero");
  const navContainerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map(({ href }) => {
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        return { id, el };
      }).filter(({ el }) => el !== null);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, el } = sections[i];
        if (el.offsetTop <= scrollPos) {
          setActiveSection(id);
          return;
        }
      }

      setActiveSection("hero");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    setActiveSection(id);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-[#34495e]/10 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-6 sm:px-8 lg:px-8 flex items-center justify-between">
        {/* Left: Brand name - SHRUTI */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="font-display font-black text-base sm:text-lg tracking-tight text-[#34495e] uppercase hover:text-[#1abc9c] transition-colors"
        >
          SHRUTI
        </a>

        {/* Right side (shifted slightly further toward right edge): Circular Trigger + Dropdown */}
        <div
          ref={navContainerRef}
          onMouseEnter={() => setMenuOpen(true)}
          onMouseLeave={() => {
            setMenuOpen(false);
            setHoveredItem(null);
          }}
          className="relative flex flex-col items-end pr-0 sm:pr-1"
        >
          <motion.button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Navigation menu"
            aria-expanded={menuOpen}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className={`w-11 h-11 rounded-full flex items-center justify-center border shadow-sm transition-colors duration-200 cursor-pointer ${
              menuOpen
                ? "bg-[#34495e] border-[#34495e] text-white shadow-md"
                : "bg-white/90 backdrop-blur-md border-[#34495e]/15 text-[#34495e] hover:border-[#1abc9c] hover:text-[#1abc9c]"
            }`}
          >
            <motion.div
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              {menuOpen ? <X size={18} /> : <LayoutGrid size={18} />}
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                aria-label="Section navigation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute top-11 right-0 pt-3 flex flex-col items-end gap-2.5"
              >
                {NAV_LINKS.map((item, index) => {
                  const Icon = item.icon;
                  const sectionId = item.href.replace("#", "");
                  const isActive = activeSection === sectionId;
                  const isHovered = hoveredItem === sectionId;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: -14, scale: 0.6 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        scale: 0.6,
                        transition: {
                          duration: 0.14,
                          delay: (NAV_LINKS.length - 1 - index) * 0.025,
                        },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                        delay: index * 0.045,
                      }}
                      className="relative flex items-center gap-2.5"
                      onMouseEnter={() => setHoveredItem(sectionId)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <AnimatePresence>
                        {(isHovered || isActive) && (
                          <motion.span
                            initial={{ opacity: 0, x: 8, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 6, scale: 0.9 }}
                            transition={{ duration: 0.15 }}
                            className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#34495e]/15 text-[#34495e] text-xs font-semibold uppercase tracking-wider shadow-sm whitespace-nowrap pointer-events-none"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>

                      <motion.button
                        type="button"
                        onClick={() => handleNavClick(item.href)}
                        aria-label={item.label}
                        title={item.label}
                        whileHover={{ scale: 1.15, rotate: [0, -6, 6, 0] }}
                        whileTap={{ scale: 0.92 }}
                        transition={{ duration: 0.25 }}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shadow-sm transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? `${item.activeClass} shadow-md`
                            : `bg-white/95 backdrop-blur-md border-[#34495e]/15 text-[#34495e] ${item.accent}`
                        }`}
                      >
                        <Icon size={17} />
                      </motion.button>
                    </motion.div>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
