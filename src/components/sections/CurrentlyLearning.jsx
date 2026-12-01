import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Database,
  Box,
  GitBranch,
  Cpu,
  BookOpen,
} from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { currentlyLearning } from "../../data/portfolioData";

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  database: Database,
  box: Box,
  "git-branch": GitBranch,
  cpu: Cpu,
  book: BookOpen,
};

const cardPalettes = [
  {
    border: "border-white/60 hover:border-[#3498db]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-[#3498db] text-white",
    chip: "text-[#3498db]",
    shadow: "hover:shadow-[0_18px_36px_rgba(52,152,219,0.28)]",
  },
  {
    border: "border-white/60 hover:border-[#9b59b6]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-[#9b59b6] text-white",
    chip: "text-[#9b59b6]",
    shadow: "hover:shadow-[0_18px_36px_rgba(155,89,182,0.28)]",
  },
  {
    border: "border-white/60 hover:border-[#1abc9c]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-[#1abc9c] text-white",
    chip: "text-[#1abc9c]",
    shadow: "hover:shadow-[0_18px_36px_rgba(26,188,156,0.28)]",
  },
  {
    border: "border-white/60 hover:border-[#2ecc71]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-[#2ecc71] text-white",
    chip: "text-[#2ecc71]",
    shadow: "hover:shadow-[0_18px_36px_rgba(46,204,113,0.28)]",
  },
  {
    border: "border-white/60 hover:border-[#34495e]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-[#34495e] text-white",
    chip: "text-[#34495e]",
    shadow: "hover:shadow-[0_18px_36px_rgba(52,73,94,0.3)]",
  },
  {
    border: "border-white/60 hover:border-[#1abc9c]",
    bg: "bg-white/95 backdrop-blur-md",
    iconBg: "bg-gradient-to-br from-[#3498db] to-[#1abc9c] text-white",
    chip: "text-[#1abc9c]",
    shadow: "hover:shadow-[0_18px_36px_rgba(26,188,156,0.28)]",
  },
];

export function CurrentlyLearning() {
  return (
    <section
      id="learning"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-5 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(145deg, #34495e 0%, #4b477a 46%, #744d91 80%, #2d6f8e 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute top-20 right-20 w-80 h-80 rounded-full bg-[#9b59b6]/25 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-16 left-16 w-80 h-80 rounded-full bg-[#1abc9c]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeader
          label="RESEARCH & DEVELOPMENT"
          title="Currently Learning"
          dark
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentlyLearning.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Code2;
            const theme = cardPalettes[index % cardPalettes.length];

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                  rotate: index % 2 === 0 ? 1.2 : -1.2,
                }}
                whileTap={{ scale: 0.98 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                }}
                className={`group p-6 rounded-2xl border ${theme.border} ${theme.bg} ${theme.shadow} transition-colors duration-200 cursor-default`}
              >
                <div className="flex items-center justify-between mb-4 text-xs uppercase font-bold">
                  <span className={theme.chip}>EXPLORING</span>
                  <span
                    className={`p-2.5 rounded-xl shadow-2xs transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 ${theme.iconBg}`}
                  >
                    <Icon size={16} />
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl uppercase tracking-tight text-[#34495e] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-[#546a7e]">
                  {item.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
