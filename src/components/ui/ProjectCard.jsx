import { motion } from "framer-motion";
import { ArrowUpRight, Circle } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export function ProjectCard({ project, index }) {
  const isInProgress = project.status === "in-progress";

  const cardAccents = [
    { border: "hover:border-[#85A383]", tag: "bg-[#B9D0B5]/40 text-[#233921] border-[#85A383]/40" },
    { border: "hover:border-[#85A383]", tag: "bg-[#F6E3EA] text-[#233921] border-[#85A383]/30" },
    { border: "hover:border-[#85A383]", tag: "bg-[#85A383]/20 text-[#233921] border-[#85A383]/50" },
  ];

  const accent = cardAccents[index % cardAccents.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`group flex flex-col justify-between border border-[#85A383]/25 rounded-2xl p-6 sm:p-7 bg-white hover:shadow-md transition-all duration-200 ${accent.border}`}
    >
      <div>
        {/* Top header meta */}
        <div className="flex items-center justify-between pb-4 border-b border-[#85A383]/15 mb-4 text-xs uppercase">
          <div className="flex items-center gap-2">
            <span className="text-[#5C755A] font-semibold">FEATURED PROJECT</span>
            {isInProgress ? (
              <span className="inline-flex items-center gap-1 text-[#233921] bg-[#F6E3EA] px-2 py-0.5 rounded-full border border-[#85A383]/40 font-bold text-[10px]">
                <Circle size={5} className="fill-[#85A383]" />
                BUILDING
              </span>
            ) : (
              <span className="text-[#233921] bg-[#B9D0B5]/40 px-2 py-0.5 rounded-full border border-[#85A383]/50 font-bold text-[10px]">
                COMPLETED
              </span>
            )}
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="p-1.5 rounded-full border border-[#85A383]/30 hover:border-[#85A383] hover:bg-[#B9D0B5]/30 text-[#233921] transition-colors"
              >
                <GithubIcon size={14} />
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Demo"
                className="p-1.5 rounded-full border border-[#85A383]/30 hover:border-[#85A383] hover:bg-[#B9D0B5]/30 text-[#233921] transition-colors"
              >
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight uppercase text-[#233921] group-hover:text-[#85A383] transition-colors mb-3">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs leading-relaxed text-[#5C755A] mb-5">
          {project.description}
        </p>

        {/* Key Features Bullet List */}
        <div className="space-y-1.5 mb-6 text-xs text-[#233921]/85">
          {project.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#85A383] font-bold select-none">↳</span>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech tags */}
      <div className="pt-4 border-t border-[#85A383]/15 flex flex-wrap gap-1.5 text-[11px] uppercase">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className={`px-2.5 py-1 rounded-full border ${accent.tag} font-medium`}
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
