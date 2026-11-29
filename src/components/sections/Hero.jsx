import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { personal } from "../../data/portfolioData";

export function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const sagePills = [
    { label: "REACT.JS", bg: "bg-[#B9D0B5]/35", text: "text-[#233921]", border: "border-[#85A383]/50" },
    { label: "FULL-STACK", bg: "bg-[#85A383]/20", text: "text-[#233921]", border: "border-[#85A383]/50" },
    { label: "UI SYSTEMS", bg: "bg-[#F6E3EA]", text: "text-[#233921]", border: "border-[#85A383]/30" },
    { label: "TAILWIND", bg: "bg-[#B9D0B5]/40", text: "text-[#233921]", border: "border-[#85A383]/60" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-5 sm:px-8 lg:px-12 bg-[#FEFAF3] sage-grid overflow-hidden border-b border-[#85A383]/20"
    >
      {/* Soft Ambient Sage & Blossom Glows in Background */}
      <div className="absolute top-12 left-1/4 w-[420px] h-[420px] bg-[#B9D0B5]/35 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-48 right-10 w-96 h-96 bg-[#F6E3EA]/70 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#85A383]/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Top Section */}
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Row 1: Giant Title & Status Tag */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1"
          >
            <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] leading-[0.88] tracking-tighter text-[#233921] uppercase">
              SOFTWARE<br />
              DEVELOPER
            </h1>

            {/* Sage & Blossom Pill Tags under Title */}
            <div className="flex flex-wrap gap-2.5 mt-5">
              {sagePills.map((pill) => (
                <span
                  key={pill.label}
                  className={`text-[11px] uppercase font-semibold px-3.5 py-1 rounded-full border ${pill.bg} ${pill.text} ${pill.border} shadow-2xs`}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right side metadata */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-start lg:items-end text-left lg:text-right shrink-0"
          >
            {/* Open for work status badge with sage dominance */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#85A383] bg-[#B9D0B5]/30 text-[#233921] text-[11px] uppercase font-semibold tracking-wider mb-4 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#85A383] animate-ping"></span>
              <span>OPEN FOR WORK</span>
            </div>

            <div className="text-xs leading-relaxed text-[#5C755A] uppercase space-y-1">
              <p className="font-bold text-[#233921]">ORIGIN</p>
              <p>FROM {personal.location.toUpperCase()}</p>
              <p>WITH PASSION &amp; CARE</p>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Editorial Workbench & Name Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-6">
          {/* Dominant Sage Workbench Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 relative h-56 sm:h-64 rounded-2xl border border-[#85A383]/40 bg-gradient-to-br from-[#B9D0B5]/35 via-[#FEFAF3] to-[#F6E3EA]/60 p-6 shadow-sm overflow-hidden flex flex-col justify-between"
          >
            {/* Micro tag top */}
            <div className="flex items-center justify-between text-[11px] uppercase">
              <span className="px-2.5 py-1 rounded-md bg-white/80 border border-[#85A383]/40 font-semibold text-[#233921]">
                DEV WORKBENCH
              </span>
              <span className="flex items-center gap-1.5 text-[#233921] font-semibold bg-[#B9D0B5]/50 px-2.5 py-0.5 rounded-md border border-[#85A383]/40">
                <span className="w-1.5 h-1.5 rounded-full bg-[#85A383]"></span>
                READY TO SHIP
              </span>
            </div>
            
            {/* Center Content with Sage branding */}
            <div className="text-center space-y-2 py-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#85A383] border-2 border-[#B9D0B5] shadow-xs flex items-center justify-center font-display font-black text-xl text-[#FEFAF3]">
                {personal.initials}
              </div>
              <p className="text-sm uppercase tracking-wide font-bold text-[#233921]">
                CLEAN LOGIC × BOTANICAL MINIMALISM
              </p>
              <p className="text-xs text-[#5C755A] max-w-sm mx-auto leading-relaxed">
                Focused on scalable React architecture, thoughtful component hierarchy, and smooth interactions.
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#5C755A]/70 uppercase">
              <span>STATUS: ALL_TESTS_PASSING</span>
              <span>EST. 2026</span>
            </div>
          </motion.div>

          {/* Right: Name display + Statement */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between h-full py-2"
          >
            <div className="text-xs uppercase leading-relaxed text-[#5C755A] mb-4">
              <p className="text-[#233921] font-bold">BUILDING FAST, ACCESSIBLE APPS</p>
              <p>WITH CLEAN CODE &amp; PURPOSE.</p>
              <p className="mt-2 text-[11px] text-[#85A383] font-bold">AVAILABLE FOR FULL-TIME ROLES</p>
            </div>

            {/* Giant Name in deep forest/sage tone */}
            <div>
              <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter text-[#233921] uppercase">
                {personal.name.split(" ")[0]}<br />
                {personal.name.split(" ").slice(1).join(" ") || "DEVELOPER"}
              </h2>
            </div>

            {/* Action pill in dominant sage */}
            <div className="mt-5 flex items-center justify-between pt-4 border-t border-[#85A383]/20">
              <span className="text-[11px] uppercase text-[#5C755A] font-semibold">
                PORTFOLIO
              </span>
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-1.5 text-xs uppercase font-bold px-4 py-2 rounded-full bg-[#85A383] text-[#FEFAF3] hover:bg-[#233921] transition-all cursor-pointer shadow-xs group"
              >
                <span>SELECTED WORK</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Row 3: Footnote line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#85A383]/20 text-xs uppercase text-[#5C755A]">
          <div className="flex items-center gap-2">
            <span className="text-[#85A383] font-bold">→</span>
            <p>
              BASED IN {personal.location.toUpperCase()} · PASSIONATE IN MODERN UI &amp; FULL-STACK
            </p>
          </div>
          <div className="text-[#5C755A]/70">
            DESIGN &amp; CODE BY {personal.name.toUpperCase()}
          </div>
        </div>

      </div>

      {/* Editorial Giant Banner: "Web Dev & AI", "UI & Systems" with Sage & Blossom Accents */}
      <div className="max-w-7xl mx-auto w-full pt-14 pb-2">
        <div className="border-t border-[#85A383]/20 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#233921] uppercase leading-none">
            <span>Web Dev</span>
            <span className="font-serif-italic font-normal lowercase text-4xl sm:text-6xl md:text-7xl text-[#85A383]">
              &amp;
            </span>
            <span className="text-[#B9D0B5]">AI</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#233921] uppercase leading-none mt-2">
            <span>UI</span>
            <span className="font-serif-italic font-normal lowercase text-4xl sm:text-6xl md:text-7xl text-[#F6E3EA] drop-shadow-xs">
              &amp;
            </span>
            <span>Systems</span>
          </div>
        </div>

        {/* Bar at bottom */}
        <div className="flex items-center justify-between text-xs uppercase text-[#5C755A] pt-8">
          <button
            onClick={() => scrollTo("about")}
            className="flex items-center gap-1.5 hover:text-[#85A383] transition-colors cursor-pointer font-medium"
          >
            <ArrowDown size={14} />
            <span>SCROLL DOWN</span>
          </button>
          <span>FRESHER · PORTFOLIO</span>
        </div>
      </div>
    </section>
  );
}
