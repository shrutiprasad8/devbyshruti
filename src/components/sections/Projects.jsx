import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectCard } from "../ui/ProjectCard";
import { projects } from "../../data/portfolioData";

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-5 sm:px-8 lg:px-12 border-b border-[#34495e]/10 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(135deg, #ebe0f5 0%, #deeaf9 54%, #d6f4ec 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#9b59b6]/20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-0 w-80 h-80 rounded-full bg-[#3498db]/18 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeader label="PORTFOLIO" title="Selected Works" />

        {/* Stacked Project Cards */}
        <div className="max-w-2xl mx-auto w-full pt-2">
          <div className="relative h-[420px] sm:h-[395px] w-full flex items-center justify-center">
            {projects.map((project, idx) => {
              const offset = (idx - activeIndex + total) % total;
              const isFront = offset === 0;

              const stackPositions = [
                { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 },
                { x: 24, y: 14, rotate: 3.5, scale: 0.95, zIndex: 20, opacity: 0.92 },
                { x: -22, y: 26, rotate: -3.5, scale: 0.9, zIndex: 10, opacity: 0.84 },
              ];

              const pos = stackPositions[offset] || stackPositions[2];

              return (
                <motion.div
                  key={project.id}
                  style={{
                    zIndex: pos.zIndex,
                    originX: 0.5,
                    originY: 0.5,
                  }}
                  animate={{
                    x: pos.x,
                    y: pos.y,
                    rotate: pos.rotate,
                    scale: pos.scale,
                    opacity: pos.opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 22,
                  }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60 || info.velocity.x < -300) {
                      handleNext();
                    } else if (info.offset.x > 60 || info.velocity.x > 300) {
                      handlePrev();
                    }
                  }}
                  onClick={() => {
                    if (isFront) {
                      handleNext();
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  whileHover={isFront ? { y: -4 } : { scale: pos.scale + 0.02 }}
                  className="absolute inset-0 cursor-pointer"
                >
                  <ProjectCard project={project} index={idx} />
                </motion.div>
              );
            })}
          </div>

          {/* Deck Controls & Project Tabs (without Shuffle button) */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    activeIndex === idx
                      ? "bg-[#34495e] text-white border-[#34495e] shadow-sm"
                      : "bg-white/80 text-[#34495e] border-[#34495e]/15 hover:border-[#9b59b6]"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full bg-white border border-[#34495e]/15 flex items-center justify-center text-[#34495e] hover:bg-[#3498db] hover:text-white hover:border-[#3498db] shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="w-10 h-10 rounded-full bg-white border border-[#34495e]/15 flex items-center justify-center text-[#34495e] hover:bg-[#1abc9c] hover:text-white hover:border-[#1abc9c] shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
