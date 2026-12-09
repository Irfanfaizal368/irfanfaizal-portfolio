import { useState } from "react";
import { toolkit } from "@/data/site";
import Reveal from "./Reveal";

const STATUS_STYLE = {
  daily: "bg-[var(--wash-mint)] text-foreground",
  "in use": "bg-[var(--wash-lilac)] text-foreground",
  learning: "bg-[var(--wash-butter)] text-foreground",
};

export default function ToolkitBoard() {
  const [openRow, setOpenRow] = useState(null);

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="hand text-2xl text-foreground/70">what I work with</p>
          <h2 className="mt-2 text-[clamp(1.9rem,5vw,3rem)] leading-tight tracking-tight">
            The toolkit
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="ink-frame ink-shadow overflow-hidden rounded-[20px] bg-foreground text-background">
            <div className="grid grid-cols-[1.2fr_1fr_auto] items-center gap-3 border-b border-dashed border-background/30 px-4 py-3 text-[10px] uppercase tracking-[0.24em] text-background/55 sm:grid-cols-[1.1fr_1.4fr_auto] sm:px-6">
              <span>Area</span>
              <span>Tools</span>
              <span className="text-right">Status</span>
            </div>

            {toolkit.map((row, i) => {
              const open = openRow === row.area;
              return (
                <div key={row.area} className={i > 0 ? "border-t border-dashed border-background/25" : ""}>
                  <button
                    type="button"
                    onClick={() => setOpenRow(open ? null : row.area)}
                    aria-expanded={open}
                    className="grid w-full grid-cols-[1.2fr_1fr_auto] items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-background/10 sm:grid-cols-[1.1fr_1.4fr_auto] sm:px-6"
                  >
                    <span className="text-sm font-medium uppercase tracking-[0.1em] sm:text-base">
                      {row.area}
                    </span>
                    <span className="text-xs leading-snug text-background/65 sm:text-sm">{row.tools}</span>
                    <span
                      className={`justify-self-end rounded-full border border-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        STATUS_STYLE[row.status] || "bg-background text-foreground"
                      }`}
                    >
                      {row.status}
                    </span>
                  </button>

                  <div
                    className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-400 ease-out"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
                  >
                    <div className="min-h-0">
                      <p className="px-4 pb-4 text-sm leading-relaxed text-background/70 sm:px-6">
                        {row.note}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}