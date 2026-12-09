import { pillars } from "@/data/site";
import Reveal from "./Reveal";

const WASH = {
  mint: "var(--wash-mint)",
  lilac: "var(--wash-lilac)",
  peach: "var(--wash-peach)",
};

export default function WhatIDo() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="hand text-2xl text-foreground/70">so, what do I actually do?</p>
        </Reveal>

        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="relative">
                <span
                  className="absolute -left-1 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full blur-lg sm:h-20 sm:w-20"
                  style={{ background: WASH[p.tint] || WASH.mint, opacity: 0.8 }}
                  aria-hidden="true"
                />
                <h3 className="relative text-[clamp(1.8rem,5.4vw,3rem)] leading-[1.05] tracking-tight">
                  {p.title}
                </h3>
                <p className="relative mt-2 max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">
                  {p.line}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-16 max-w-xl text-center text-lg leading-relaxed text-foreground/85 sm:text-xl">
            Not three jobs. One habit: working where{" "}
            <span className="marker-mint font-medium">models</span>, people and product meet.
          </p>
        </Reveal>
      </div>
    </section>
  );
}