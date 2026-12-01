import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { education, certifications } from "../../data/portfolioData";

export function Education() {
  return (
    <section
      id="education"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-5 sm:px-8 lg:px-12 border-b border-[#34495e]/10 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(140deg, #d6f4e6 0%, #cef0ef 52%, #d9ebfa 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#2ecc71]/18 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 left-16 w-80 h-80 rounded-full bg-[#1abc9c]/18 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeader
          label="ACADEMICS & CREDENTIALS"
          title="Education & Certifications"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT SIDE: Educational Details Box */}
          <div className="lg:col-span-5 flex flex-col">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="flex-1 flex flex-col justify-between border border-[#34495e]/15 rounded-2xl p-6 sm:p-8 bg-white/90 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#1abc9c]/50 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-2 text-xs uppercase text-[#1abc9c] font-bold">
                      <motion.span
                        animate={{ rotate: [0, -6, 6, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 4.5,
                          ease: "easeInOut",
                        }}
                        className="p-2 rounded-xl bg-[#1abc9c]/12 text-[#1abc9c]"
                      >
                        <GraduationCap size={18} />
                      </motion.span>
                      <span>ACADEMIC DEGREE</span>
                    </span>
                    <span className="text-xs font-semibold text-[#546a7e] bg-[#3498db]/10 px-3 py-1 rounded-full border border-[#3498db]/20">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#34495e] leading-snug">
                    {item.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[#546a7e] mt-2">
                    {item.institution}
                  </p>
                  <p className="text-xs text-[#546a7e]/80 uppercase mt-1">
                    {item.location}
                  </p>

                  {item.cgpa && (
                    <span className="inline-block font-bold text-xs text-[#34495e] bg-[#2ecc71]/15 px-3 py-1 rounded-md border border-[#2ecc71]/35 mt-3">
                      CGPA: {item.cgpa}
                    </span>
                  )}
                </div>

                {item.relevantCourses?.length > 0 && (
                  <div className="mt-7 pt-5 border-t border-[#34495e]/10">
                    <span className="text-xs uppercase font-bold text-[#546a7e] block mb-3">
                      KEY CURRICULUM TOPICS:
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {item.relevantCourses.map((c, idx) => {
                        const pills = [
                          "border-[#3498db]/30 bg-[#3498db]/10 text-[#34495e] hover:bg-[#3498db] hover:text-white",
                          "border-[#1abc9c]/30 bg-[#1abc9c]/10 text-[#34495e] hover:bg-[#1abc9c] hover:text-white",
                          "border-[#9b59b6]/30 bg-[#9b59b6]/10 text-[#34495e] hover:bg-[#9b59b6] hover:text-white",
                          "border-[#2ecc71]/35 bg-[#2ecc71]/12 text-[#34495e] hover:bg-[#2ecc71] hover:text-white",
                        ];
                        return (
                          <motion.span
                            key={c}
                            whileHover={{ y: -2, scale: 1.05 }}
                            transition={{ duration: 0.15 }}
                            className={`px-3 py-1 rounded-full border font-medium transition-colors cursor-default ${
                              pills[idx % pills.length]
                            }`}
                          >
                            {c}
                          </motion.span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE: Matching Certifications Box with Animated Flowing Spark Connectivity */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-between border border-[#34495e]/15 rounded-2xl p-6 sm:p-8 bg-white/90 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#9b59b6]/40 transition-all duration-200"
          >
            <div className="flex items-center gap-2 text-xs uppercase font-bold text-[#9b59b6] mb-5">
              <motion.span
                animate={{ scale: [1, 1.12, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  ease: "easeInOut",
                }}
                className="p-2 rounded-xl bg-[#9b59b6]/12 text-[#9b59b6]"
              >
                <Award size={18} />
              </motion.span>
              <span>CERTIFICATIONS</span>
            </div>

            {/* Alternating Spine + Flowing Spark Tree */}
            <div className="relative flex-1 flex flex-col justify-center">
              {/* Continuous Spine Animated Spark sweeping top-to-bottom across the tree */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[12.5%] bottom-[12.5%] w-6 overflow-visible z-10 flex justify-center"
              >
                <motion.div
                  animate={{
                    top: ["0%", "100%"],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.6,
                    ease: "easeInOut",
                  }}
                  className="absolute -translate-y-1/2 w-2.5 h-10 rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, #3498db 40%, #1abc9c 75%, #ffffff 100%)",
                    boxShadow: "0 0 12px 3px rgba(26, 188, 156, 0.75)",
                  }}
                />
              </div>

              {certifications.map((cert, index) => {
                const isRight = index % 2 === 0;
                const isFirst = index === 0;
                const isLast = index === certifications.length - 1;
                const branchDelay = index * 0.75;

                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: isRight ? 16 : -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="grid grid-cols-[1fr_48px_1fr] items-center min-h-[86px]"
                  >
                    {/* Left Card Slot */}
                    <div className="flex justify-end pr-1">
                      {!isRight && (
                        <motion.div
                          whileHover={{ x: -4, scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="w-full max-w-[265px] rounded-xl bg-[#f4f8fb]/90 hover:bg-white border border-[#34495e]/12 hover:border-[#1abc9c] px-4 py-2.5 shadow-2xs hover:shadow-sm transition-all text-right cursor-default"
                        >
                          <p className="text-xs sm:text-sm font-bold text-[#34495e] leading-snug">
                            {cert.title}
                          </p>
                          <span
                            className="inline-block mt-0.5 text-[11px] font-bold uppercase tracking-wider"
                            style={{ color: cert.accent }}
                          >
                            {cert.date}
                          </span>
                        </motion.div>
                      )}
                    </div>

                    {/* Center Spine + Branch + Flowing Horizontal Spark + Node Dot */}
                    <div className="relative h-full w-full flex items-center justify-center">
                      {/* Base Vertical Stem */}
                      <div
                        aria-hidden="true"
                        className="absolute left-1/2 -translate-x-1/2 w-[2.5px] bg-[#34495e]/25"
                        style={{
                          top: isFirst ? "50%" : "0%",
                          bottom: isLast ? "50%" : "0%",
                        }}
                      />

                      {/* Horizontal Branch + Flowing Spark + Node */}
                      {isRight ? (
                        <div className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 flex items-center">
                          <div className="relative flex-1 h-[2.5px] bg-[#34495e]/25 overflow-hidden">
                            {/* Branch Spark traveling Left -> Right */}
                            <motion.div
                              animate={{
                                left: ["-35%", "110%"],
                                opacity: [0, 1, 1, 0],
                              }}
                              transition={{
                                repeat: Infinity,
                                duration: 1.4,
                                repeatDelay: 2.2,
                                delay: branchDelay,
                                ease: "easeOut",
                              }}
                              className="absolute top-1/2 -translate-y-1/2 w-5 h-1 rounded-full"
                              style={{
                                background: `linear-gradient(90deg, transparent, ${cert.accent}, #ffffff)`,
                                boxShadow: `0 0 8px ${cert.accent}`,
                              }}
                            />
                          </div>
                          <motion.span
                            animate={{
                              scale: [1, 1.38, 1],
                              boxShadow: [
                                `0 0 0px ${cert.accent}00`,
                                `0 0 12px ${cert.accent}`,
                                `0 0 0px ${cert.accent}00`,
                              ],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.2,
                              repeatDelay: 2.4,
                              delay: branchDelay + 0.55,
                            }}
                            className="w-3.5 h-3.5 rounded-full shrink-0 border-2 border-white shadow-sm z-20"
                            style={{ backgroundColor: cert.accent }}
                          />
                        </div>
                      ) : (
                        <div className="absolute left-0 right-1/2 top-1/2 -translate-y-1/2 flex items-center">
                          <motion.span
                            animate={{
                              scale: [1, 1.38, 1],
                              boxShadow: [
                                `0 0 0px ${cert.accent}00`,
                                `0 0 12px ${cert.accent}`,
                                `0 0 0px ${cert.accent}00`,
                              ],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.2,
                              repeatDelay: 2.4,
                              delay: branchDelay + 0.55,
                            }}
                            className="w-3.5 h-3.5 rounded-full shrink-0 border-2 border-white shadow-sm z-20"
                            style={{ backgroundColor: cert.accent }}
                          />
                          <div className="relative flex-1 h-[2.5px] bg-[#34495e]/25 overflow-hidden">
                            {/* Branch Spark traveling Right -> Left */}
                            <motion.div
                              animate={{
                                right: ["-35%", "110%"],
                                opacity: [0, 1, 1, 0],
                              }}
                              transition={{
                                repeat: Infinity,
                                duration: 1.4,
                                repeatDelay: 2.2,
                                delay: branchDelay,
                                ease: "easeOut",
                              }}
                              className="absolute top-1/2 -translate-y-1/2 w-5 h-1 rounded-full"
                              style={{
                                background: `linear-gradient(270deg, transparent, ${cert.accent}, #ffffff)`,
                                boxShadow: `0 0 8px ${cert.accent}`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Card Slot */}
                    <div className="flex justify-start pl-1">
                      {isRight && (
                        <motion.div
                          whileHover={{ x: 4, scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="w-full max-w-[265px] rounded-xl bg-[#f4f8fb]/90 hover:bg-white border border-[#34495e]/12 hover:border-[#3498db] px-4 py-2.5 shadow-2xs hover:shadow-sm transition-all text-left cursor-default"
                        >
                          <p className="text-xs sm:text-sm font-bold text-[#34495e] leading-snug">
                            {cert.title}
                          </p>
                          <span
                            className="inline-block mt-0.5 text-[11px] font-bold uppercase tracking-wider"
                            style={{ color: cert.accent }}
                          >
                            {cert.date}
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
