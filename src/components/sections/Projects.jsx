import { SectionHeader } from "../ui/SectionHeader";
import { ProjectCard } from "../ui/ProjectCard";
import { projects } from "../../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-5 sm:px-8 lg:px-12 border-b border-[#85A383]/20 bg-[#FEFAF3]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="PORTFOLIO"
          title="Selected Works"
          subtitle="Real projects built during coursework and personal practice. Clean engineering and functional UI."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* GitHub repository archive notice with sage dominance */}
        <div className="mt-12 p-6 rounded-2xl border border-[#85A383]/25 bg-white shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C755A]">
          <span>FOR MORE EXPERIMENTS &amp; CODEBASES:</span>
          <a
            href="https://github.com/shrutiprasad8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 uppercase font-bold text-[#233921] hover:text-[#85A383] transition-colors"
          >
            <span>GITHUB.COM/SHRUTIPRASAD8</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
