import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import { education } from "../../data/portfolioData";

export function Education() {
  return (
    <section
      id="education"
      className="py-24 px-5 sm:px-8 lg:px-12 border-b border-[#85A383]/20 bg-[#FEFAF3]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="ACADEMICS"
          title="Education History"
          subtitle="Formal foundation in Computer Science & Artificial Intelligence concepts."
        />

        <div className="border border-[#85A383]/25 rounded-2xl divide-y divide-[#85A383]/20 bg-white shadow-xs">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase text-[#85A383] font-semibold mb-1">
                    <span>ACADEMIC DEGREE</span>
                    <span>·</span>
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-[#233921]">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[#5C755A] mt-1">
                    {item.institution}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-[#5C755A] uppercase">
                  <span>{item.location}</span>
                  {item.cgpa && (
                    <span className="font-bold text-[#233921] bg-[#B9D0B5]/40 px-2.5 py-1 rounded-md border border-[#85A383]/40 mt-1">
                      CGPA: {item.cgpa}
                    </span>
                  )}
                </div>
              </div>

              {/* Coursework pill tags */}
              {item.relevantCourses?.length > 0 && (
                <div>
                  <span className="text-xs uppercase font-bold text-[#5C755A] block mb-2.5">
                    KEY CURRICULUM TOPICS:
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {item.relevantCourses.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1 rounded-full border border-[#85A383]/30 bg-[#B9D0B5]/30 text-[#233921] font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
