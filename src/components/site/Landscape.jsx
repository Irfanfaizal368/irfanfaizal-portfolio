function Palm({ x, flip = false, scale = 1 }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -scale : scale} ${scale})`}>
      <g stroke="#2B2723" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M0 300q-6-60 2-118" />
        <path d="M-3 250q6 2 10 0M-2 226q6 2 10 0M-1 202q6 2 10 0M0 180q6 2 10 0" strokeWidth="1.4" />
        <path d="M2 182q-44-26-70-6 30-6 58 12" />
        <path d="M2 182q-34-42-66-40 30 8 54 44" />
        <path d="M2 182q-4-50-34-62 14 22 22 62" />
        <path d="M2 182q40-30 68-12-30-4-56 16" />
        <path d="M2 182q30-44 64-44-30 10-52 48" />
        <path d="M2 182q8-50 36-60-16 22-24 60" />
      </g>
    </g>
  );
}

export default function Landscape({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <filter id="pencil-scene">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
          </filter>
        </defs>

        <g filter="url(#pencil-scene)">
          {/* distant hills */}
          <path
            d="M0 288q120-70 250-38 130 32 250-26 130-58 250-6 120 52 240 6 130-50 250 18 90 48 200 22"
            fill="none"
            stroke="#2B2723"
            strokeWidth="1.8"
            opacity="0.55"
          />

          {/* palms */}
          <Palm x={150} scale={1.15} />
          <Palm x={1290} flip scale={1.15} />

          {/* bus stop */}
          <g stroke="#2B2723" strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M1104 300V196" />
            <path d="M1216 300V196" />
            <path d="M1090 196h140l-14-20h-112z" fill="#FFFAF2" />
            <path d="M1120 214h80" strokeWidth="1.4" opacity="0.5" />
            <path d="M1132 226h56" strokeWidth="1.4" opacity="0.35" />
          </g>

          {/* ground */}
          <path
            d="M-20 302q120-10 240 0t240 0 240 0 240 0 240 0 240 0"
            fill="none"
            stroke="#2B2723"
            strokeWidth="2"
          />

          {/* grass */}
          {Array.from({ length: 46 }).map((_, i) => (
            <path
              key={i}
              d={`M${i * 32 + 6} 302q2-9 6-12M${i * 32 + 14} 302q-2-7-6-9`}
              stroke="#2B2723"
              strokeWidth="1.3"
              fill="none"
              opacity="0.5"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}