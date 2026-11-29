import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Database,
  Box,
  GitBranch,
  Cpu,
  BookOpen,
} from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { currentlyLearning } from "../../data/portfolioData";

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  database: Database,
  box: Box,
  "git-branch": GitBranch,
  cpu: Cpu,
  book: BookOpen,
};

const sageCardPalettes = [
  { border: "border-[#85A383]/30", bg: "bg-[#B9D0B5]/25", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
  { border: "border-[#85A383]/20", bg: "bg-[#F6E3EA]/70", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
  { border: "border-[#85A383]/35", bg: "bg-[#85A383]/20", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
  { border: "border-[#85A383]/30", bg: "bg-[#B9D0B5]/35", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
  { border: "border-[#85A383]/20", bg: "bg-[#F6E3EA]/60", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
  { border: "border-[#85A383]/30", bg: "bg-[#B9D0B5]/20", iconBg: "bg-[#85A383] text-[#FEFAF3]", chip: "text-[#233921]" },
];

export function CurrentlyLearning() {
  return (
    <section
      id="learning"
      className="py-24 px-5 sm:px-8 lg:px-12 border-b border-[#85A383]/20 bg-[#FEFAF3] sage-grid"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="RESEARCH & DEVELOPMENT"
          title="Currently Learning"
          subtitle="Areas of ongoing exploration and technical advancement in software development."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentlyLearning.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Code2;
            const theme = sageCardPalettes[index % sageCardPalettes.length];

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`p-6 rounded-2xl border ${theme.border} ${theme.bg} hover:border-[#85A383] hover:shadow-xs transition-all`}
              >
                <div className="flex items-center justify-between mb-4 text-xs uppercase font-bold">
                  <span className={theme.chip}>EXPLORING</span>
                  <span className={`p-2 rounded-xl ${theme.iconBg}`}>
                    <Icon size={14} />
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl uppercase tracking-tight text-[#233921] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs leading-relaxed text-[#5C755A]">
                  {item.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
