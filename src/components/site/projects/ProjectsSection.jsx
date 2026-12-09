import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectShell from "./ProjectShell";
import NetworkDemo from "./NetworkDemo";
import DrowsinessDemo from "./DrowsinessDemo";
import RagDemo from "./RagDemo";

const DEMOS = {
  "intrusion-detection": NetworkDemo,
  "driver-drowsiness": DrowsinessDemo,
  "rag-document-assistant": RagDemo,
};

const ALIGN = ["left", "center", "left"];

export default function ProjectsSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hand text-2xl text-foreground/60">the stories</p>
          <p className="mt-1 max-w-md text-[13px] leading-relaxed text-foreground/45">
            Three systems, and a small working version of each so you can see how they think.
          </p>
        </motion.div>
      </div>

      {projects.map((project, i) => {
        const Demo = DEMOS[project.id];
        return (
          <ProjectShell key={project.id} project={project} align={ALIGN[i] ?? "left"}>
            <Demo />
          </ProjectShell>
        );
      })}
    </section>
  );
}