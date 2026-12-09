import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProcessFlow from "./ProcessFlow";

function Eye({ id, cx, cy, lid, reduce }) {
  const rx = 17;
  const ry = 11;
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFAF2" stroke="#2B2723" strokeWidth="1.8" />
      <circle cx={cx} cy={cy + 1} r="5.6" fill="#2B2723" />
      <g clipPath={`url(#${id})`}>
        <motion.rect
          x={cx - rx - 1}
          y={cy - ry - 1}
          width={rx * 2 + 2}
          height={ry * 2 + 2}
          fill="#FFE3C9"
          style={{ transformOrigin: `${cx}px ${cy - ry}px` }}
          animate={{ scaleY: lid }}
          transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
        />
        <motion.line
          x1={cx - rx}
          x2={cx + rx}
          y1={cy - ry + (ry * 2) * lid}
          y2={cy - ry + (ry * 2) * lid}
          stroke="#2B2723"
          strokeWidth="1.6"
          animate={{ y1: cy - ry + ry * 2 * lid, y2: cy - ry + ry * 2 * lid }}
          transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
        />
      </g>
    </g>
  );
}

export default function DrowsinessDemo() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState("alert");
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (reduce || mode !== "alert") return;
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3200);
    return () => clearInterval(id);
  }, [mode, reduce]);

  const drowsy = mode === "drowsy";
  const lid = drowsy ? 0.72 : blink ? 1 : 0;

  return (
    <div className="ink-frame ink-shadow overflow-hidden rounded-3xl bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-foreground/25 px-4 py-2.5">
        <span className="text-[10px] uppercase tracking-[0.22em] text-foreground/50">camera 01 · driver</span>
        <span className="hand text-[13px] text-foreground/40">simulated feed</span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-[1.05fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl bg-[var(--paper-bright)] p-2">
          <svg viewBox="0 0 340 300" className="h-auto w-full" role="img" aria-label="Stylised driver face with animated eyes">
            <rect x="8" y="8" width="324" height="284" rx="14" fill="none" stroke="#2B2723" strokeWidth="1.2" strokeDasharray="5 6" opacity="0.35" />
            {[
              [18, 18, 1, 1],
              [322, 18, -1, 1],
              [18, 282, 1, -1],
              [322, 282, -1, -1],
            ].map(([x, y, dx, dy], i) => (
              <path
                key={i}
                d={`M${x} ${y + dy * 16} L${x} ${y} L${x + dx * 16} ${y}`}
                fill="none"
                stroke="#2B2723"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}

            <motion.g
              animate={reduce ? undefined : { rotate: drowsy ? 5 : 0, y: drowsy ? 6 : 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ transformOrigin: "170px 270px" }}
            >
              <ellipse cx="170" cy="168" rx="80" ry="94" fill="#FFE3C9" stroke="#2B2723" strokeWidth="2.4" />
              <path
                d="M92 132q4-58 78-58t78 58q-16-22-38-26-12-14-40-14t-40 14q-22 4-38 26z"
                fill="#2B2723"
                stroke="#2B2723"
                strokeWidth="1.6"
              />
              <path d="M118 116q14-6 28-2M194 114q14-4 28 2" stroke="#2B2723" strokeWidth="2.4" fill="none" strokeLinecap="round" />

              <Eye id="eye-left" cx={140} cy={152} lid={lid} reduce={reduce} />
              <Eye id="eye-right" cx={200} cy={152} lid={lid} reduce={reduce} />

              <path d="M170 166q-6 14 2 18" stroke="#2B2723" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <motion.path
                d={drowsy ? "M152 208q18 4 36 0" : "M150 204q20 14 40 0"}
                fill="none"
                stroke="#2B2723"
                strokeWidth="2.2"
                strokeLinecap="round"
                animate={reduce ? undefined : { opacity: 1 }}
              />
            </motion.g>

            <text x="24" y="270" fontSize="9" fill="#2B2723" opacity="0.45" style={{ letterSpacing: "0.14em" }}>
              SIMULATED
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-foreground/25 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">eye state</span>
              <span className={`text-[10px] uppercase tracking-[0.14em] ${drowsy ? "text-[#B23A3A]" : "text-foreground/55"}`}>
                {drowsy ? "drowsy" : "open"}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-foreground/10">
              <motion.div
                className={`h-full ${drowsy ? "bg-[#FF6B6B]" : "bg-foreground/70"}`}
                animate={{ width: `${Math.round((1 - lid) * 100)}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.4 }}
              />
            </div>
            <p className="mt-1.5 text-[10px] text-foreground/40">eye openness · tracked per frame</p>
          </div>

          <motion.div
            animate={reduce ? undefined : { opacity: 1, scale: drowsy ? [1, 1.015, 1] : 1 }}
            transition={drowsy ? { repeat: Infinity, duration: 2.2 } : { duration: 0.3 }}
            className={[
              "flex-1 rounded-2xl border p-3 transition-colors duration-500",
              drowsy ? "border-[#FF6B6B] bg-[#FFF1F1]" : "border-foreground/25",
            ].join(" ")}
          >
            <p className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">driver alert</p>
            <p className="mt-1.5 text-sm font-medium text-foreground/85">
              {drowsy ? "Drowsiness detected" : "Driver alert"}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-foreground/55">
              {drowsy
                ? "Sustained eye closure — warning raised so the driver can pull over."
                : "Eyes open, face detected. The system stays quiet and keeps watching."}
            </p>
          </motion.div>

          <div className="flex items-center gap-2">
            {["alert", "drowsy"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={[
                  "flex-1 rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors",
                  mode === m
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/30 text-foreground/60 hover:border-foreground/60",
                ].join(" ")}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-foreground/25 px-4 py-3">
        <ProcessFlow
          steps={["Camera input", "Face & eye analysis", "Drowsiness detection", "Alert"]}
          active={drowsy ? 3 : 1}
        />
      </div>
    </div>
  );
}