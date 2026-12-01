import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { personal } from "../../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`;

  return (
    <footer className="relative z-10 border-t border-[#34495e]/12 bg-white/60 backdrop-blur-md py-6 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#546a7e] uppercase">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-center sm:text-left">
          <span className="font-display font-black text-[#34495e] text-base">
            SHRUTI
          </span>
          <span className="hidden sm:inline text-[#34495e]/30">/</span>
          <span className="text-[#546a7e]/85">© {CURRENT_YEAR} · ALL RIGHTS RESERVED</span>
        </div>

        {/* Logos instead of text names */}
        <div className="flex items-center gap-3">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-10 h-10 rounded-full bg-white border border-[#34495e]/15 flex items-center justify-center text-[#34495e] hover:bg-[#9b59b6] hover:text-white hover:border-[#9b59b6] shadow-2xs transition-all duration-150"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-10 h-10 rounded-full bg-white border border-[#34495e]/15 flex items-center justify-center text-[#34495e] hover:bg-[#3498db] hover:text-white hover:border-[#3498db] shadow-2xs transition-all duration-150"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Gmail"
            title="Email via Gmail"
            className="w-10 h-10 rounded-full bg-white border border-[#34495e]/15 flex items-center justify-center text-[#34495e] hover:bg-[#1abc9c] hover:text-white hover:border-[#1abc9c] shadow-2xs transition-all duration-150"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
