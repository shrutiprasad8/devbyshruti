import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import { personal } from "../../data/portfolioData";

export function About() {
  const specs = [
    { label: "DEGREE", value: "B.Tech CSE (Artificial Intelligence)", pastel: "text-[#233921] bg-[#B9D0B5]/40" },
    { label: "COLLEGE", value: "Pranveer Singh Institute of Technology", pastel: "text-[#233921] bg-[#85A383]/20" },
    { label: "LOCATION", value: personal.location, pastel: "text-[#233921] bg-[#F6E3EA]" },
    { label: "ROLE TYPE", value: "Fresher / Entry-Level / Full-Stack", pastel: "text-[#233921] bg-[#B9D0B5]/30" },
  ];

  return (
    <section
      id="about"
      className="py-24 px-5 sm:px-8 lg:px-12 border-b border-[#85A383]/20 bg-[#FEFAF3]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="BACKGROUND"
          title="About The Engineer"
          subtitle="Honest approach, academic foundation in AI, passion for clean full-stack systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Bio */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-block px-3.5 py-1 rounded-full bg-[#B9D0B5]/40 border border-[#85A383]/50 text-xs uppercase font-bold text-[#233921] shadow-2xs">
              OVERVIEW
            </div>

            <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#5C755A]">
              {personal.aboutBio.split("\n\n").map((paragraph, index) => (
                <p key={index} className="border-l-2 border-[#85A383] pl-4 py-1">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Spec Sheet Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 border border-[#85A383]/30 rounded-2xl p-6 bg-gradient-to-br from-[#B9D0B5]/25 via-white to-[#F6E3EA]/35 shadow-xs"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#85A383]/20 mb-4 text-xs uppercase text-[#5C755A] font-bold">
              <span>SPECIFICATION DATA</span>
              <span>PORTFOLIO</span>
            </div>

            <div className="divide-y divide-[#85A383]/15">
              {specs.map((item, i) => (
                <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <span className="text-[#5C755A] text-xs uppercase font-bold tracking-wider">
                    {item.label}
                  </span>
                  <span className={`font-semibold text-right px-2.5 py-0.5 rounded-md ${item.pastel}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#85A383]/20 flex items-center justify-between text-xs uppercase">
              <span className="text-[#5C755A] font-semibold">STATUS: READY TO JOIN</span>
              <span className="text-[#233921] font-bold flex items-center gap-1.5 bg-[#B9D0B5]/50 px-2.5 py-1 rounded-full border border-[#85A383]/40">
                <span className="w-1.5 h-1.5 rounded-full bg-[#85A383]"></span>
                ACTIVE
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
