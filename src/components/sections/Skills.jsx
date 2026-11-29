import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import { SkillBadge } from "../ui/SkillBadge";
import { skills } from "../../data/portfolioData";

const categories = [
  { label: "PROGRAMMING LANGUAGES", key: "languages" },
  { label: "FRONTEND & UI ARCHITECTURE", key: "frontend" },
  { label: "BACKEND & RUNTIMES", key: "backend" },
  { label: "DATA & PERSISTENCE", key: "databases" },
  { label: "DEVELOPER TOOLS & PIPELINE", key: "tools" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-5 sm:px-8 lg:px-12 border-b border-[#85A383]/20 bg-[#FEFAF3] sage-grid"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="CAPABILITIES"
          title="Technical Competencies"
          subtitle="Genuine toolsets practiced through projects and coursework. No arbitrary skill bars or percentages."
        />

        <div className="border border-[#85A383]/25 rounded-2xl divide-y divide-[#85A383]/20 bg-white/90 shadow-xs">
          {categories.map(({ label, key }, catIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.06 }}
              className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-[#B9D0B5]/10 transition-colors"
            >
              {/* Category Title without numbering */}
              <div className="md:w-1/3 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#85A383]"></span>
                <h3 className="font-display font-bold text-base sm:text-lg tracking-tight uppercase text-[#233921]">
                  {label}
                </h3>
              </div>

              {/* Skills badges */}
              <div className="md:w-2/3 flex flex-wrap gap-2.5">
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
