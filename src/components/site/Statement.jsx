import Reveal from "./Reveal";

export default function Statement() {
  return (
    <section id="story" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="hand text-xl text-foreground/70 sm:text-2xl">the short version</p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-3 text-[clamp(2.8rem,9vw,6rem)] leading-[0.9] tracking-tight">
            Irfan Faizal
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-8 max-w-2xl text-[clamp(1.35rem,3.4vw,2rem)] leading-[1.35] text-foreground/90">
            I turn ideas into <span className="marker font-medium">systems</span> people notice, use
            and remember.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <p className="hand mx-auto mt-7 max-w-xl text-xl leading-snug text-foreground/70 sm:text-2xl">
            Some became models. Some became products. Some became tools people open every day.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-14 text-[11px] uppercase tracking-[0.3em] text-foreground/45">
            Scroll to see what happened ↓
          </p>
        </Reveal>
      </div>
    </section>
  );
}