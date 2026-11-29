import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { personal } from "../../data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`;

  return (
    <footer className="border-t border-[#85A383]/20 bg-[#FEFAF3] font-mono-tech py-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#5C755A] uppercase">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-center sm:text-left">
          <span className="font-display font-black text-[#233921] text-base">
            SHRUTI
          </span>
          <span className="hidden sm:inline text-[#85A383]/40">/</span>
          <span className="text-[#5C755A]/80">© {year} · ALL RIGHTS RESERVED</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#85A383] transition-colors flex items-center gap-1 text-[#233921] font-medium"
          >
            <span>GITHUB</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#85A383] transition-colors flex items-center gap-1 text-[#233921] font-medium"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#85A383] transition-colors flex items-center gap-1 text-[#233921] font-medium"
          >
            <span>EMAIL</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
