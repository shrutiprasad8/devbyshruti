import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { SectionHeader } from "../ui/SectionHeader";
import { personal } from "../../data/portfolioData";

export function Contact() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`;

  const contactChannels = [
    {
      title: "ELECTRONIC MAIL",
      value: personal.email,
      href: gmailComposeUrl,
      action: "COMPOSE GMAIL",
      icon: Mail,
      pastel: "bg-[#B9D0B5]/35 text-[#233921] border-[#85A383]/50",
    },
    {
      title: "CODE COMMITS & REPOS",
      value: "github.com/shrutiprasad8",
      href: personal.github,
      action: "VIEW REPOS",
      icon: GithubIcon,
      pastel: "bg-[#F6E3EA] text-[#233921] border-[#85A383]/30",
    },
    {
      title: "PROFESSIONAL NETWORK",
      value: "linkedin.com/in/shruti",
      href: personal.linkedin,
      action: "CONNECT PROFILE",
      icon: LinkedinIcon,
      pastel: "bg-[#85A383]/20 text-[#233921] border-[#85A383]/50",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FEFAF3]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="GET IN TOUCH"
          title="Initiate Contact"
          subtitle="Open for opportunities, graduate developer roles, internships, and collaborative builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel: Sage & Blossom invitation box */}
          <div className="lg:col-span-5 border border-[#85A383]/35 rounded-2xl p-7 bg-gradient-to-br from-[#B9D0B5]/35 via-white to-[#F6E3EA]/50 shadow-xs flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#85A383] bg-[#B9D0B5]/40 text-xs uppercase font-bold text-[#233921] mb-5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#85A383] animate-pulse"></span>
                <span>OPEN FOR NEW CHALLENGES</span>
              </div>

              <h3 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-[#233921] mb-4">
                Let&apos;s Build Something Real.
              </h3>

              <p className="text-sm leading-relaxed text-[#5C755A] mb-6">
                Whether you have an entry-level software engineering opening, a frontend question, or wish to review my codebases — drop me an email anytime.
              </p>
            </div>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm uppercase font-bold px-6 py-4 rounded-full bg-[#85A383] text-[#FEFAF3] hover:bg-[#233921] transition-colors shadow-xs"
            >
              <Mail size={16} />
              <span>WRITE GMAIL MESSAGE</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Right channels list */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {contactChannels.map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={i}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 rounded-2xl border border-[#85A383]/25 bg-white hover:border-[#85A383] hover:shadow-xs transition-all duration-150 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className={`p-3.5 rounded-full border ${c.pastel}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase text-[#5C755A] font-bold">
                        {c.title}
                      </p>
                      <p className="text-base font-semibold text-[#233921] mt-0.5">
                        {c.value}
                      </p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 text-xs uppercase font-bold text-[#5C755A] group-hover:text-[#85A383] transition-colors">
                    <span>{c.action}</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
