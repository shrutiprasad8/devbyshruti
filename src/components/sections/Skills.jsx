import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import { SkillBadge } from "../ui/SkillBadge";
import { skills } from "../../data/portfolioData";

const categories = [
  { label: "PROGRAMMING LANGUAGES", key: "languages", dot: "bg-[#3498db]" },
  { label: "FRONTEND & UI ARCHITECTURE", key: "frontend", dot: "bg-[#1abc9c]" },
  { label: "BACKEND & RUNTIMES", key: "backend", dot: "bg-[#2ecc71]" },
  { label: "DATA & PERSISTENCE", key: "databases", dot: "bg-[#9b59b6]" },
  { label: "DEVELOPER TOOLS & PIPELINE", key: "tools", dot: "bg-white" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-5 sm:px-8 lg:px-12 border-b border-white/10 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(145deg, #2b3d4f 0%, #34495e 42%, #235b6d 78%, #16857b 100%)",
      }}
    >
      {/* Subtle atmospheric glow orbs */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/4 w-96 h-96 rounded-full bg-[#3498db]/20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 right-16 w-96 h-96 rounded-full bg-[#1abc9c]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeader
          label="CAPABILITIES"
          title="Technical Competencies"
          dark
        />

        <div className="border border-white/15 rounded-2xl divide-y divide-white/12 bg-white/10 backdrop-blur-md shadow-lg">
          {categories.map(({ label, key, dot }, catIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.05 }}
              className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/5 transition-colors"
            >
              {/* Category Title */}
              <div className="md:w-1/3 flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dot}`} />
                <h3 className="font-display font-bold text-base sm:text-lg tracking-tight uppercase text-white">
                  {label}
                </h3>
              </div>

              {/* Technology Logo Boxes (show name on cursor hover) */}
              <div className="md:w-2/3 flex flex-wrap gap-3.5">
                {skills[key].map((skill) => (
                  <SkillBadge key={skill} name={skill} categoryKey={key} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
