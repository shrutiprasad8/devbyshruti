import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { SectionHeader } from "../ui/SectionHeader";
import { Footer } from "../layout/Footer";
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
      pastel: "bg-[#1abc9c]/15 text-[#34495e] border-[#1abc9c]/40",
      hoverArrow: "group-hover:text-[#1abc9c]",
    },
    {
      title: "CODE COMMITS & REPOS",
      value: "github.com/shrutiprasad8",
      href: personal.github,
      action: "VIEW REPOS",
      icon: GithubIcon,
      pastel: "bg-[#9b59b6]/15 text-[#34495e] border-[#9b59b6]/40",
      hoverArrow: "group-hover:text-[#9b59b6]",
    },
    {
      title: "PROFESSIONAL NETWORK",
      value: "linkedin.com/in/shruti",
      href: personal.linkedin,
      action: "CONNECT PROFILE",
      icon: LinkedinIcon,
      pastel: "bg-[#3498db]/15 text-[#34495e] border-[#3498db]/40",
      hoverArrow: "group-hover:text-[#3498db]",
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 overflow-hidden lg:snap-start"
      style={{
        background:
          "linear-gradient(135deg, #dceefb 0%, #e4e1f6 52%, #d4f4ea 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/4 w-96 h-96 rounded-full bg-[#3498db]/18 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#9b59b6]/16 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center pb-12">
        <SectionHeader
          label="GET IN TOUCH"
          title="Initiate Contact"
          subtitle="Open for opportunities, graduate developer roles, internships, and collaborative builds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel: Deep Slate & Amethyst atmospheric card */}
          <div
            className="lg:col-span-5 rounded-2xl p-7 text-white shadow-md flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(145deg, #34495e 0%, #34495e 45%, #5b4b8a 82%, #9b59b6 100%)",
            }}
          >
            <div>
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#1abc9c]/50 bg-[#1abc9c]/20 text-xs uppercase font-bold text-[#d8fceb] mb-5">
                <span>OPEN FOR NEW CHALLENGES</span>
              </div>

              <h3 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-white mb-4">
                Let&apos;s Build Something Real.
              </h3>

              <p className="text-sm leading-relaxed text-white/85 mb-6">
                Whether you have an entry-level software engineering opening, a
                frontend question, or wish to review my codebases — drop me an
                email anytime.
              </p>
            </div>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm uppercase font-bold px-6 py-4 rounded-full bg-[#1abc9c] text-white hover:bg-[#2ecc71] transition-colors shadow-sm"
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
                  className="group p-6 rounded-2xl border border-[#34495e]/15 bg-white/90 backdrop-blur-sm hover:bg-white hover:border-[#3498db]/50 hover:shadow-sm transition-all duration-150 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className={`p-3.5 rounded-full border ${c.pastel}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase text-[#546a7e] font-bold">
                        {c.title}
                      </p>
                      <p className="text-base font-semibold text-[#34495e] mt-0.5">
                        {c.value}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`hidden sm:inline-flex items-center gap-1 text-xs uppercase font-bold text-[#546a7e] ${c.hoverArrow} transition-colors`}
                  >
                    <span>{c.action}</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
