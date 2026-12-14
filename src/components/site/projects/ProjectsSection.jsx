import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";

function ProjectStory({ project, index }) {
  const repo = `https://github.com/Irfanfaizal368/${project.id}`;
  const demo = project.demo ?? `${repo}/blob/main/${project.video}`;

  return (
    <article
      id={project.id}
      className="grid scroll-mt-16 items-center gap-8 border-t border-dashed border-foreground/25 py-14 md:grid-cols-2 md:gap-12 md:py-20"
    >
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.17em] text-foreground/70">
          0{index + 1} &nbsp; / &nbsp; {project.tech.join(" · ")}
        </p>
        <h3 className="mt-4 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-none tracking-tight">
          {project.name}
        </h3>
        <p className="hand mt-3 text-2xl">{project.question}</p>
        <p className="mt-5 text-[15px] leading-relaxed text-foreground/80">{project.description}</p>
        <p className="mt-3 text-[15px] font-medium leading-relaxed">{project.result}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4 text-sm font-medium">
          <a href={demo} className="ink-frame ink-shadow-sm inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-background transition-transform hover:-translate-y-0.5">
            {project.action} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={repo} aria-label={`${project.name} source code`} className="inline-flex items-center gap-1.5 hover:underline">
            <Github size={16} aria-hidden="true" /> Code
          </a>
          <a href={`${repo}/blob/main/${project.evidence}`} className="underline underline-offset-4">
            {project.evidenceLabel ?? "Results"}
          </a>
        </div>
      </div>
      <figure className={index % 2 ? "md:order-first" : ""}>
        <a href={demo} aria-label={`${project.name}: ${project.action}`} className="ink-frame ink-shadow block overflow-hidden rounded-2xl bg-card transition-transform hover:-translate-y-1">
          <img
            src={`/projects/${project.id}.webp`}
            alt={project.alt}
            width={1200}
            height={project.id === "contract-intelligence-engine" ? 717 : 900}
            loading="lazy"
            className="h-auto w-full"
          />
        </a>
        <figcaption className="mt-4 text-center text-xs leading-relaxed text-foreground/75">
          {project.scope}
        </figcaption>
      </figure>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8">
      <h2 id="projects-heading" className="hand text-3xl">Five AI engineering projects</h2>
      <nav aria-label="Jump to project" className="mb-8 mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        {projects.map(({ id, name }) => (
          <a key={id} href={`#${id}`} className="squiggle pb-1">{name}</a>
        ))}
      </nav>
      {projects.map((project, index) => (
        <ProjectStory key={project.id} project={project} index={index} />
      ))}
    </section>
  );
}
