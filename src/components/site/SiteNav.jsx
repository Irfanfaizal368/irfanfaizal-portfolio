import { useEffect, useRef, useState } from "react";
import { Pause, Play, X } from "lucide-react";

export default function SiteNav({ onOpenDetails, onOpenNotes, notesCount }) {
  const [auto, setAuto] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!auto) return;
    let last = performance.now();
    const step = (now) => {
      const delta = now - last;
      last = now;
      window.scrollBy(0, delta * 0.035);
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        setAuto(false);
        return;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    const stop = () => setAuto(false);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [auto]);

  return (
    <header className="fixed right-0 top-0 z-40 flex w-full items-center justify-end gap-2 px-4 py-4 sm:gap-4 sm:px-7 sm:py-6">
      <a
        href="#projects"
        className="ink-frame ink-shadow-sm rounded-full bg-card px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5"
      >
        Projects
      </a>
      <button
        type="button"
        onClick={() => setAuto((v) => !v)}
        className="ink-frame ink-shadow-sm hidden items-center gap-2 rounded-full bg-card px-4 py-2 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 md:flex"
        aria-pressed={auto}
      >
        {auto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {auto ? "Pause" : "Auto-scroll"}
      </button>

      <button
        type="button"
        onClick={onOpenDetails}
        className="squiggle hidden pb-1 text-sm text-foreground/80 transition-colors hover:text-foreground sm:block"
      >
        The details
      </button>

      <a
        href="#contact"
        className="squiggle hidden pb-1 text-sm text-foreground/80 transition-colors hover:text-foreground sm:block"
      >
        Contact
      </a>

      <button
        type="button"
        onClick={onOpenNotes}
        className="ink-frame ink-shadow-sm rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform duration-200 hover:-translate-y-0.5 sm:px-5"
      >
        Say hi
      </button>

      <button
        type="button"
        onClick={onOpenNotes}
        className="group flex items-center gap-2"
        aria-label="Leave a note"
      >
        <span className="hand hidden text-base leading-tight text-foreground/70 transition-colors group-hover:text-foreground lg:block">
          drop me your
          <br />
          thoughts here :)
        </span>
        <span className="relative">
          <span className="ink-frame ink-shadow-sm flex h-10 w-10 items-center justify-center rounded-[14px] rounded-bl-[4px] bg-card transition-transform duration-200 group-hover:-translate-y-0.5">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#2B2723" strokeWidth="1.7" strokeLinecap="round">
              <path d="M4 6h16v10H10l-4 4v-4H4z" />
              <path d="M8 10h8M8 13h5" />
            </svg>
          </span>
          {notesCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border border-foreground bg-[#FF6B6B] px-1 text-[10px] font-semibold text-white">
              {notesCount}
            </span>
          )}
        </span>
      </button>
    </header>
  );
}

export function CloseButton({ onClick, label = "Close" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="ink-frame ink-shadow-sm flex h-9 w-9 items-center justify-center rounded-full bg-card transition-transform hover:-translate-y-0.5"
    >
      <X className="h-4 w-4" />
    </button>
  );
}