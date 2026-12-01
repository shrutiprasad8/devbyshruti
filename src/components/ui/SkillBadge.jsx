import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TechLogo } from "./TechLogos";

export function SkillBadge({ name, categoryKey }) {
  const [hovered, setHovered] = useState(false);

  const glowColors = {
    languages: "hover:border-[#3498db] hover:shadow-[#3498db]/25",
    frontend: "hover:border-[#1abc9c] hover:shadow-[#1abc9c]/25",
    backend: "hover:border-[#2ecc71] hover:shadow-[#2ecc71]/25",
    databases: "hover:border-[#9b59b6] hover:shadow-[#9b59b6]/25",
    tools: "hover:border-[#34495e] hover:shadow-[#34495e]/25",
  };

  const tooltipColors = {
    languages: "bg-[#3498db] text-white",
    frontend: "bg-[#1abc9c] text-white",
    backend: "bg-[#2ecc71] text-white",
    databases: "bg-[#9b59b6] text-white",
    tools: "bg-[#34495e] text-white",
  };

  return (
    <div
      className="relative inline-flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Floating Technology Name Tooltip on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className={`absolute -top-10 left-1/2 -translate-x-1/2 z-30 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shadow-md pointer-events-none ${
              tooltipColors[categoryKey] || "bg-[#34495e] text-white"
            }`}
          >
            {name}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Square-Rounded Logo Box */}
      <motion.button
        type="button"
        aria-label={name}
        whileHover={{ y: -4, scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-white/60 shadow-sm flex items-center justify-center cursor-pointer transition-all duration-150 ${
          glowColors[categoryKey] || "hover:border-[#3498db]"
        }`}
      >
        <TechLogo name={name} size={32} />
      </motion.button>
    </div>
  );
}
