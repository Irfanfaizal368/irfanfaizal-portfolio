import { motion } from "framer-motion";

export default function ProcessFlow({ steps, active = -1, compact = false }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      {steps.map((step, i) => {
        const reached = i <= active;
        return (
          <li key={step} className="flex items-center gap-1.5">
            <motion.span
              animate={{ opacity: reached ? 1 : 0.55 }}
              transition={{ duration: 0.4 }}
              className={[
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors duration-500",
                compact ? "text-[9px]" : "",
                reached
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/25 text-foreground/50",
              ].join(" ")}
            >
              <span className="font-mono text-[9px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </motion.span>
            {i < steps.length - 1 && (
              <span className={`text-[11px] ${reached ? "text-foreground/50" : "text-foreground/20"}`}>→</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}