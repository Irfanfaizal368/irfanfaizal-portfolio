const DOODLES = [
  { top: "8%", left: "6%", size: 54, rotate: -8, kind: "chip", opacity: 0.3 },
  { top: "16%", left: "82%", size: 62, rotate: 6, kind: "cloud", opacity: 0.32 },
  { top: "34%", left: "14%", size: 48, rotate: 4, kind: "coffee", opacity: 0.28 },
  { top: "28%", left: "68%", size: 44, rotate: -12, kind: "star", opacity: 0.3 },
  { top: "52%", left: "88%", size: 50, rotate: 10, kind: "terminal", opacity: 0.26 },
  { top: "64%", left: "8%", size: 52, rotate: -6, kind: "brain", opacity: 0.28 },
  { top: "74%", left: "76%", size: 46, rotate: 8, kind: "rocket", opacity: 0.26 },
  { top: "44%", left: "40%", size: 40, rotate: -4, kind: "heart", opacity: 0.22 },
  { top: "86%", left: "30%", size: 44, rotate: 12, kind: "spark", opacity: 0.24 },
];

const WASHES = [
  { top: "6%", left: "10%", size: 280, color: "var(--wash-mint)", opacity: 0.5 },
  { top: "18%", left: "70%", size: 320, color: "var(--wash-lilac)", opacity: 0.34 },
  { top: "46%", left: "4%", size: 260, color: "var(--wash-butter)", opacity: 0.4 },
  { top: "58%", left: "62%", size: 300, color: "var(--wash-peach)", opacity: 0.34 },
  { top: "80%", left: "24%", size: 280, color: "var(--wash-sky)", opacity: 0.3 },
];

function Doodle({ kind }) {
  const common = {
    fill: "none",
    stroke: "#2B2723",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (kind) {
    case "chip":
      return (
        <g {...common}>
          <rect x="10" y="10" width="36" height="36" rx="6" />
          <rect x="20" y="20" width="16" height="16" rx="2" />
          <path d="M10 18H4M10 28H4M10 38H4M46 18h6M46 28h6M46 38h6M18 10V4M28 10V4M38 10V4M18 46v6M28 46v6M38 46v6" />
        </g>
      );
    case "cloud":
      return (
        <g {...common}>
          <path d="M14 40h30a9 9 0 0 0 1-18 13 13 0 0 0-24-4 10 10 0 0 0-7 22z" />
          <path d="M22 50l-3 6M32 50l-3 6M42 50l-3 6" />
        </g>
      );
    case "coffee":
      return (
        <g {...common}>
          <path d="M14 24h28v14a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" />
          <path d="M42 28h5a5 5 0 0 1 0 10h-5" />
          <path d="M20 18c0-4 4-4 4-8M30 18c0-4 4-4 4-8" />
        </g>
      );
    case "star":
      return (
        <g {...common}>
          <path d="M28 8l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" />
        </g>
      );
    case "terminal":
      return (
        <g {...common}>
          <rect x="6" y="12" width="44" height="34" rx="5" />
          <path d="M15 24l5 5-5 5M27 34h12" />
        </g>
      );
    case "brain":
      return (
        <g {...common}>
          <path d="M28 12a9 9 0 0 0-9 9 8 8 0 0 0-3 15 8 8 0 0 0 12 7 8 8 0 0 0 12-7 8 8 0 0 0-3-15 9 9 0 0 0-9-9z" />
          <path d="M28 12v30M20 22c4 0 5 3 8 4M36 22c-4 0-5 3-8 4" />
        </g>
      );
    case "rocket":
      return (
        <g {...common}>
          <path d="M28 6c8 6 12 15 12 24l-6 8H22l-6-8c0-9 4-18 12-24z" />
          <circle cx="28" cy="22" r="4" />
          <path d="M18 32l-8 8 10 2M38 32l8 8-10 2M25 42l3 10 3-10" />
        </g>
      );
    case "heart":
      return (
        <g {...common}>
          <path d="M28 44S8 32 8 20a10 10 0 0 1 20-2 10 10 0 0 1 20 2c0 12-20 24-20 24z" />
        </g>
      );
    default:
      return (
        <g {...common}>
          <path d="M28 8v14M28 34v14M8 28h14M34 28h14M14 14l9 9M33 33l9 9M42 14l-9 9M23 33l-9 9" />
        </g>
      );
  }
}

export default function DoodleField({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {WASHES.map((w, i) => (
        <div
          key={`w-${i}`}
          className="absolute rounded-full blur-2xl"
          style={{
            top: w.top,
            left: w.left,
            width: w.size,
            height: w.size * 0.8,
            background: w.color,
            opacity: w.opacity,
          }}
        />
      ))}
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="pencil">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
          </filter>
        </defs>
      </svg>
      {DOODLES.map((d, i) => (
        <svg
          key={`d-${i}`}
          viewBox="0 0 56 56"
          className="absolute"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            opacity: d.opacity,
            transform: `rotate(${d.rotate}deg)`,
          }}
          filter="url(#pencil)"
        >
          <Doodle kind={d.kind} />
        </svg>
      ))}
    </div>
  );
}