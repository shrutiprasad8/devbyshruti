export function SkillBadge({ name, categoryKey }) {
  const sageStyles = {
    languages: "bg-[#85A383]/20 border-[#85A383]/50 text-[#233921] hover:bg-[#85A383] hover:text-[#FEFAF3]",
    frontend: "bg-[#B9D0B5]/40 border-[#85A383]/40 text-[#233921] hover:bg-[#85A383] hover:text-[#FEFAF3]",
    backend: "bg-[#85A383]/25 border-[#85A383]/50 text-[#233921] hover:bg-[#85A383] hover:text-[#FEFAF3]",
    databases: "bg-[#F6E3EA] border-[#85A383]/30 text-[#233921] hover:bg-[#85A383] hover:text-[#FEFAF3]",
    tools: "bg-[#B9D0B5]/30 border-[#85A383]/40 text-[#233921] hover:bg-[#85A383] hover:text-[#FEFAF3]",
  };

  const currentStyle = sageStyles[categoryKey] || "bg-[#B9D0B5]/20 border-[#85A383]/40 text-[#233921]";

  return (
    <span className={`inline-block text-xs uppercase px-3.5 py-1.5 rounded-full border ${currentStyle} transition-all duration-150 cursor-default shadow-2xs font-medium`}>
      {name}
    </span>
  );
}
