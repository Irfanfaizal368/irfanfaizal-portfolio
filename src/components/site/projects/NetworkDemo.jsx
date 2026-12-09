import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import ProcessFlow from "./ProcessFlow";

const NODES = [
  { id: "gw", x: 54, y: 150, label: "Gateway", detail: "edge router · nominal" },
  { id: "lap", x: 152, y: 58, label: "Laptop", detail: "workstation · nominal" },
  { id: "srv", x: 208, y: 158, label: "App server", detail: "service host · nominal" },
  { id: "db", x: 332, y: 80, label: "Database", detail: "storage · nominal" },
  { id: "ph", x: 128, y: 242, label: "Phone", detail: "mobile client · nominal" },
  { id: "unk", x: 338, y: 218, label: "Unknown host", detail: "unrecognised flow" },
];

const EDGES = [
  ["gw", "lap"],
  ["gw", "ph"],
  ["gw", "srv"],
  ["srv", "db"],
  ["srv", "unk"],
  ["ph", "srv"],
];

const BARS = [38, 52, 44, 66, 58, 72, 50, 84, 62, 90, 48, 70, 56, 78, 64, 88, 54, 74, 60, 82];

const byId = (id) => NODES.find((n) => n.id === id);

export default function NetworkDemo() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? 3 : 0);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (reduce) {
      setPhase(3);
      return;
    }
    const id = setInterval(() => setPhase((p) => (p + 1) % 4), 2800);
    return () => clearInterval(id);
  }, [reduce]);

  const alerting = phase >= 2;

  return (
    <div className="ink-frame ink-shadow overflow-hidden rounded-3xl bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-foreground/25 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className={`h-2 w-2 rounded-full ${alerting ? "bg-[#FF6B6B]" : "bg-foreground/20"}`} />
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-foreground/50">flow monitor</span>
        </div>
        <span className="hand text-[13px] text-foreground/40">hover a node</span>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative rounded-2xl bg-[var(--paper-bright)] p-2">
          <svg viewBox="0 0 420 290" className="h-auto w-full" role="img" aria-label="Animated network of connected nodes">
            {EDGES.map(([a, b], i) => {
              const from = byId(a);
              const to = byId(b);
              const flip = i % 2 === 1;
              return (
                <g key={`${a}-${b}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="#2B2723"
                    strokeWidth="1.2"
                    opacity="0.28"
                    strokeDasharray="4 5"
                  />
                  {!reduce && (
                    <circle r="2.6" fill="#2B2723">
                      <animateMotion
                        dur={`${3 + (i % 3)}s`}
                        begin={`${i * 0.45}s`}
                        repeatCount="indefinite"
                        path={`M${flip ? to.x : from.x} ${flip ? to.y : from.y} L${flip ? from.x : to.x} ${flip ? from.y : to.y}`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {NODES.map((n) => {
              const threat = n.id === "unk" && alerting;
              return (
                <g
                  key={n.id}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => setPhase((p) => Math.min(3, p + 1))}
                  className="cursor-pointer"
                >
                  <title>{`${n.label} — ${n.detail}`}</title>
                  {threat && (
                    <circle cx={n.x} cy={n.y} r="20" fill="none" stroke="#FF6B6B" strokeWidth="1.6">
                      {!reduce && (
                        <>
                          <animate attributeName="r" values="16;26;16" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.9;0.1;0.9" dur="2s" repeatCount="indefinite" />
                        </>
                      )}
                    </circle>
                  )}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={hover === n.id ? 14 : 12}
                    fill={threat ? "#FFE0E0" : "#FFFAF2"}
                    stroke={threat ? "#FF6B6B" : "#2B2723"}
                    strokeWidth="1.6"
                    className="transition-all duration-200"
                  />
                  <circle cx={n.x} cy={n.y} r="3.4" fill={threat ? "#FF6B6B" : "#2B2723"} />
                  <text
                    x={n.x}
                    y={n.y + 27}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="#2B2723"
                    opacity="0.6"
                    style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}

            {hover && (() => {
              const n = byId(hover);
              const tx = Math.min(Math.max(n.x - 60, 6), 292);
              const ty = n.y > 190 ? n.y - 62 : n.y + 34;
              return (
                <g pointerEvents="none">
                  <rect x={tx} y={ty} width="122" height="38" rx="9" fill="#FFFAF2" stroke="#2B2723" strokeWidth="1.2" />
                  <text x={tx + 10} y={ty + 16} fontSize="9.5" fill="#2B2723">{n.label}</text>
                  <text x={tx + 10} y={ty + 28} fontSize="8" fill="#2B2723" opacity="0.6">{n.detail}</text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-foreground/25 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">system status</span>
              <span
                className={[
                  "flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em]",
                  alerting ? "border-[#FF6B6B] text-[#B23A3A]" : "border-foreground/25 text-foreground/55",
                ].join(" ")}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${alerting ? "bg-[#FF6B6B]" : "bg-foreground/40"}`} />
                {alerting ? "alert" : "monitoring"}
              </span>
            </div>

            <p className="mt-3 text-[9px] uppercase tracking-[0.22em] text-foreground/35">traffic activity</p>
            <div className="mt-1.5 flex h-14 items-end gap-1">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={[
                    "flex-1 rounded-sm transition-colors duration-500",
                    alerting && i >= 17 ? "bg-[#FF6B6B]/70" : "bg-foreground/15",
                  ].join(" ")}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 rounded-2xl border border-foreground/25 p-3">
            <p className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">flagged flows</p>
            <ul className="mt-2 space-y-1.5 text-[11px] text-foreground/70">
              {alerting ? (
                <>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6B]" />
                    unrecognised host · flow flagged
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6B]" />
                    classification: intrusion
                  </li>
                  <li className="flex items-center gap-2 text-foreground/45">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/25" />
                    alert raised to dashboard
                  </li>
                </>
              ) : (
                <li className="text-foreground/40">no flows flagged — watching</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-foreground/25 px-4 py-3">
        <ProcessFlow steps={["Network traffic", "ML analysis", "Threat detection", "Alert"]} active={phase} />
      </div>
    </div>
  );
}