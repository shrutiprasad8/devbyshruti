import { ArrowUpRight, Circle } from "lucide-react";

export function ProjectCard({ project, index }) {
  const isInProgress = project.status === "in-progress";

  const cardAccents = [
    {
      border: "border-[#3498db]/30",
      topBar: "from-[#3498db] to-[#1abc9c]",
      tag: "bg-[#3498db]/12 text-[#34495e] border-[#3498db]/30",
      title: "text-[#34495e]",
      arrow: "text-[#3498db]",
    },
    {
      border: "border-[#9b59b6]/30",
      topBar: "from-[#9b59b6] to-[#3498db]",
      tag: "bg-[#9b59b6]/12 text-[#34495e] border-[#9b59b6]/30",
      title: "text-[#34495e]",
      arrow: "text-[#9b59b6]",
    },
    {
      border: "border-[#1abc9c]/30",
      topBar: "from-[#1abc9c] to-[#2ecc71]",
      tag: "bg-[#1abc9c]/12 text-[#34495e] border-[#1abc9c]/30",
      title: "text-[#34495e]",
      arrow: "text-[#1abc9c]",
    },
  ];

  const accent = cardAccents[index % cardAccents.length];

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between border ${accent.border} rounded-3xl p-7 sm:p-9 bg-white shadow-[0_20px_50px_rgba(52,73,94,0.14)] h-full select-none`}
    >
      {/* Top gradient bar */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accent.topBar}`}
      />

      <div>
        {/* Header meta */}
        <div className="flex items-center justify-between pb-4 border-b border-[#34495e]/10 mb-5 text-xs uppercase">
          <div className="flex items-center gap-2.5">
            <span className="text-[#546a7e] font-bold tracking-wider">
              FEATURED PROJECT
            </span>
            {isInProgress ? (
              <span className="inline-flex items-center gap-1 text-[#6b3680] bg-[#9b59b6]/15 px-2.5 py-0.5 rounded-full border border-[#9b59b6]/35 font-bold text-[10px]">
                <Circle size={5} className="fill-[#9b59b6]" />
                BUILDING
              </span>
            ) : (
              <span className="text-[#1f6f43] bg-[#2ecc71]/20 px-2.5 py-0.5 rounded-full border border-[#2ecc71]/40 font-bold text-[10px]">
                COMPLETED
              </span>
            )}
          </div>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="p-1.5 rounded-full border border-[#34495e]/20 hover:border-[#1abc9c] hover:bg-[#1abc9c]/15 text-[#34495e] transition-colors"
            >
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-display font-bold text-3xl sm:text-4xl tracking-tight uppercase ${accent.title} mb-3`}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base leading-relaxed text-[#546a7e] mb-6">
          {project.description}
        </p>

        {/* Key Features Bullet List */}
        <div className="space-y-2 mb-6 text-xs sm:text-sm text-[#34495e]/90">
          {project.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className={`${accent.arrow} font-bold select-none`}>↳</span>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech tags */}
      <div className="pt-4 border-t border-[#34495e]/10 flex flex-wrap gap-2 text-xs uppercase">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className={`px-3 py-1 rounded-full border ${accent.tag} font-semibold`}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
