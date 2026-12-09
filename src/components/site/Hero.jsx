import Character from "./Character";
import DoodleField from "./DoodleField";
import Landscape from "./Landscape";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <DoodleField />
      <div className="absolute inset-x-0 bottom-0 h-[40vh] min-h-[260px]">
        <Landscape className="h-full" />
      </div>

      <div className="absolute inset-x-0 bottom-[11vh] z-10 flex flex-col items-center px-4">
        <div className="relative mb-3 max-w-[280px] sm:mb-4 sm:max-w-[340px]">
          <div className="ink-frame ink-shadow relative rounded-[18px] bg-card px-5 py-3 sm:px-6 sm:py-4">
            <p className="hand text-center text-lg leading-tight sm:text-xl">
              Hi! Come on in.
              <br />
              There&apos;s a story to tell.
            </p>
          </div>
          <span className="absolute -bottom-[9px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-[1.5px] border-r-[1.5px] border-foreground bg-card" />
        </div>

        <div className="animate-bob">
          <Character className="h-[42vh] max-h-[380px] w-auto" />
        </div>
      </div>

      <div className="absolute bottom-[3vh] left-1/2 z-20 -translate-x-1/2">
        <a
          href="#story"
          className="flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.28em] text-foreground/60 transition-colors hover:text-foreground"
        >
          Scroll
          <span className="animate-bob text-base leading-none">↓</span>
        </a>
      </div>
    </section>
  );
}