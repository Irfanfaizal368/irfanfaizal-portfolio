import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function ProjectShell({ project, align = "left", children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const centered = align === "center";

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-70px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <article
      ref={ref}
      id={project.id}
      className="relative border-t border-dashed border-foreground/20 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className={centered ? "mx-auto max-w-2xl text-center" : ""}>
          <motion.div {...reveal} className={`flex items-baseline gap-3 ${centered ? "justify-center" : ""}`}>
            <motion.span
              style={reduce ? undefined : { y: drift }}
              className="font-heading text-4xl leading-none text-foreground/20 sm:text-5xl"
            >
              {project.index}
            </motion.span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-foreground/45">
              {project.year} · {project.meta}
            </span>
          </motion.div>

          <motion.h3
            {...reveal}
            className="mt-4 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.04] tracking-tight"
          >
            {project.title}
          </motion.h3>

          <motion.p {...reveal} className="hand mt-2 text-xl text-foreground/65 sm:text-2xl">
            {project.subtitle}
          </motion.p>

          <motion.p {...reveal} className="mt-4 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
            {project.kicker}
          </motion.p>
        </div>

        <div className={`mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2 ${centered ? "mx-auto max-w-3xl" : ""}`}>
          {project.body.map((paragraph, i) => (
            <motion.p
              key={i}
              {...reveal}
              className="text-[13.5px] leading-relaxed text-foreground/60 first:text-[14.5px] first:text-foreground/75"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div {...reveal} className="mt-9">
          {children}
        </motion.div>

        <div className={`mt-5 flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}>
          {project.tech.map((t) => (
            <span
              key={t}
              className="ink-frame rounded-full bg-card px-2.5 py-1 text-[11px] text-foreground/70"
            >
              {t}
            </span>
          ))}
          <span className="hand w-full text-[13px] text-foreground/40 sm:w-auto sm:pl-2">
            {project.demoLabel}
          </span>
        </div>
      </div>
    </article>
  );
}