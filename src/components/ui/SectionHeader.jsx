import { motion } from "framer-motion";

export function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="mb-12 border-b border-[#85A383]/20 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
        <div>
          {label && (
            <span className="text-[11px] uppercase font-bold tracking-widest text-[#85A383] block mb-2">
              {label}
            </span>
          )}
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight uppercase text-[#233921]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-sm text-[#5C755A] max-w-md sm:text-right leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
