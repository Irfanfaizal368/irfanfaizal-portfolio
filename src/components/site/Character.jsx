export default function Character({ className = "" }) {
  return (
    <svg
      viewBox="0 0 280 440"
      className={className}
      role="img"
      aria-label="Hand-drawn illustration of Irfan waving hello"
    >
      <g stroke="#2B2723" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <ellipse cx="142" cy="424" rx="70" ry="8" fill="#2B2723" opacity="0.1" stroke="none" />

        {/* legs */}
        <path d="M126 300q-6 46-8 84" stroke="#2B2723" strokeWidth="17" />
        <path d="M158 300q6 46 8 84" stroke="#2B2723" strokeWidth="17" />

        {/* shoes */}
        <path d="M118 386q-14 2-18 12 16 6 32 0 2-8-6-11" fill="#2B2723" stroke="#2B2723" strokeWidth="2.4" />
        <path d="M166 386q14 2 18 12-16 6-32 0-2-8 6-11" fill="#2B2723" stroke="#2B2723" strokeWidth="2.4" />

        {/* neck */}
        <path d="M132 160v20M152 160v20" strokeWidth="2.6" />

        {/* left arm */}
        <path
          d="M110 184q-16 26-16 54 0 9 8 9 8 0 8-9 0-24 14-44z"
          fill="#C9B2FF"
          strokeWidth="2.6"
        />

        {/* torso */}
        <path
          d="M110 182q-8 42-4 76 34 12 68 0 4-34-4-76-30-11-60 0z"
          fill="#C9B2FF"
          strokeWidth="2.6"
        />
        <path d="M128 182q14 14 28 0" strokeWidth="2.2" />

        {/* waving arm */}
        <path
          d="M172 186q26-6 34-34 4-12 13-10 9 3 5 15-9 34-40 48z"
          fill="#C9B2FF"
          strokeWidth="2.6"
        />
        <path
          d="M219 142q10-6 12-14 2-7 8-6 6 1 4 8-3 12-14 18z"
          fill="#FFE3C9"
          strokeWidth="2.4"
        />

        {/* head */}
        <path
          d="M140 60q40 0 42 42 2 34-14 50-12 12-28 12t-28-12q-16-16-14-50 2-42 42-42z"
          fill="#FFE3C9"
          strokeWidth="2.8"
        />

        {/* hair */}
        <path
          d="M98 104q-6-44 42-46 48-2 42 46-6-18-16-20-2-14-16-14-6-10-16-8-10-2-14 8-14 4-18 18-2 8-4 16z"
          fill="#2B2723"
          strokeWidth="2.2"
        />
        <path d="M96 100q-8 4-6 14t12 8" strokeWidth="2.4" fill="#FFE3C9" />
        <path d="M184 100q8 4 6 14t-12 8" strokeWidth="2.4" fill="#FFE3C9" />

        {/* face */}
        <circle cx="124" cy="116" r="3.4" fill="#2B2723" stroke="none" />
        <circle cx="156" cy="116" r="3.4" fill="#2B2723" stroke="none" />
        <path d="M126 134q14 12 28 0" strokeWidth="2.6" />
        <path d="M110 124q6-4 12 0M158 124q6-4 12 0" strokeWidth="1.6" opacity="0.5" />
      </g>
    </svg>
  );
}