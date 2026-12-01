export function SectionHeader({ label, title, subtitle, dark = false }) {
  return (
    <div
      className={`mb-8 sm:mb-10 pb-5 border-b ${
        dark ? "border-white/15" : "border-[#34495e]/15"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
        <div>
          {label && (
            <span
              className={`text-xs uppercase font-bold tracking-widest block mb-1.5 ${
                dark ? "text-[#1abc9c]" : "text-[#1abc9c]"
              }`}
            >
              {label}
            </span>
          )}
          <h2
            className={`font-display font-bold text-3xl sm:text-5xl tracking-tight uppercase ${
              dark ? "text-white" : "text-[#34495e]"
            }`}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className={`text-sm max-w-md sm:text-right leading-relaxed ${
              dark ? "text-white/75" : "text-[#546a7e]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
